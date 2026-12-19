import { db } from '../config/db.js';
import { ensureKnowledgeSeeded } from '../db/knowledgeSeed.js';
import { computeIsSenior, enrichUserAcademic } from '../utils/academic.js';
import { createNotification } from '../utils/notify.js';

const ALLOWED_RESOURCE_TYPES = new Set([
  'youtube_channel', 'youtube_playlist', 'website', 'tool',
  'pdf_notes', 'study_material', 'pyq', 'book'
]);

const ALLOWED_FILE_EXTENSIONS = ['.pdf', '.txt', '.md', '.png', '.jpg', '.jpeg'];
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

function validateUrl(url) {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/* ==================== 1. SUBJECT LIBRARY ==================== */
export function getSubjects(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { branch, semester, search } = req.query;
    const userId = req.user?.id || 0;

    let sql = `
      SELECT s.*,
             (SELECT COUNT(*) FROM subject_units su WHERE su.subject_id = s.id) as units_count,
             (SELECT COUNT(*) FROM resources r WHERE r.subject_id = s.id) as resources_count,
             (SELECT COUNT(*) FROM academic_discussions ad WHERE ad.subject_id = s.id) as discussions_count,
             (SELECT COUNT(*) FROM subject_follows sf WHERE sf.subject_id = s.id AND sf.user_id = ?) as is_followed
      FROM subjects s
      WHERE 1=1
    `;
    const params = [userId];

    if (branch && branch !== 'all') {
      sql += ` AND LOWER(s.branch) LIKE LOWER(?)`;
      params.push(`%${branch.trim()}%`);
    }
    if (semester && semester !== 'all') {
      sql += ` AND LOWER(s.semester) LIKE LOWER(?)`;
      params.push(`%${semester.trim()}%`);
    }
    if (search && search.trim()) {
      sql += ` AND (LOWER(s.name) LIKE LOWER(?) OR LOWER(s.code) LIKE LOWER(?) OR LOWER(s.description) LIKE LOWER(?))`;
      const q = `%${search.trim()}%`;
      params.push(q, q, q);
    }
    sql += ` ORDER BY s.semester ASC, s.code ASC`;

    const rows = db.prepare(sql).all(...params).map((s) => ({
      ...s,
      prerequisites: JSON.parse(s.prerequisites || '[]'),
      is_followed: s.is_followed > 0,
    }));
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getSubjects error:', err);
    res.status(500).json({ success: false, message: 'Failed to load subjects.' });
  }
}

export function getSubjectById(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { id } = req.params;
    const userId = req.user?.id || 0;

    const subject = db.prepare(`
      SELECT s.*,
             (SELECT COUNT(*) FROM subject_follows sf WHERE sf.subject_id = s.id AND sf.user_id = ?) as is_followed
      FROM subjects s WHERE s.id = ?
    `).get(userId, id);

    if (!subject) {
      return res.status(404).json({ success: false, message: 'Subject not found.' });
    }

    const units = db.prepare('SELECT * FROM subject_units WHERE subject_id = ? ORDER BY unit_number ASC').all(id).map((u) => ({
      ...u,
      topics: JSON.parse(u.topics || '[]'),
    }));

    const resources = db.prepare(`
      SELECT r.*, u.name as contributor_name, u.avatar as contributor_avatar, u.semester as contributor_semester,
             (SELECT COUNT(*) FROM resource_bookmarks rb WHERE rb.resource_id = r.id AND rb.user_id = ?) as is_bookmarked
      FROM resources r
      JOIN users u ON r.user_id = u.id
      WHERE r.subject_id = ?
      ORDER BY r.is_senior_recommended DESC, r.rating_avg DESC, r.created_at DESC
    `).all(userId, id).map((r) => ({ ...r, is_bookmarked: r.is_bookmarked > 0 }));

    const discussions = db.prepare(`
      SELECT d.*, u.name as author_name, u.avatar as author_avatar, u.semester as author_semester,
             (SELECT COUNT(*) FROM discussion_votes dv WHERE dv.discussion_id = d.id AND dv.user_id = ?) as is_upvoted
      FROM academic_discussions d
      JOIN users u ON d.user_id = u.id
      WHERE d.subject_id = ?
      ORDER BY d.upvotes_count DESC, d.created_at DESC
    `).all(userId, id).map((d) => ({ ...d, is_upvoted: d.is_upvoted > 0 }));

    res.json({
      success: true,
      data: {
        ...subject,
        prerequisites: JSON.parse(subject.prerequisites || '[]'),
        is_followed: subject.is_followed > 0,
        units,
        resources,
        discussions,
      },
    });
  } catch (err) {
    console.error('getSubjectById error:', err);
    res.status(500).json({ success: false, message: 'Failed to load subject details.' });
  }
}

export function toggleFollowSubject(req, res) {
  try {
    const userId = req.user.id;
    const subjectId = Number(req.params.id);
    const existing = db.prepare('SELECT id FROM subject_follows WHERE subject_id = ? AND user_id = ?').get(subjectId, userId);

    if (existing) {
      db.prepare('DELETE FROM subject_follows WHERE id = ?').run(existing.id);
      return res.json({ success: true, data: { is_followed: false } });
    }
    db.prepare('INSERT INTO subject_follows (subject_id, user_id) VALUES (?, ?)').run(subjectId, userId);
    res.json({ success: true, data: { is_followed: true } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to update subject follow.' });
  }
}

/* ==================== 2. RESOURCE HUB ==================== */
export function getResources(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { subject_id, type, topic, search, sort = 'top' } = req.query;
    const userId = req.user?.id || 0;

    let sql = `
      SELECT r.*, s.name as subject_name, s.code as subject_code, s.branch, s.semester,
             u.name as contributor_name, u.avatar as contributor_avatar, u.semester as contributor_semester,
             (SELECT COUNT(*) FROM resource_bookmarks rb WHERE rb.resource_id = r.id AND rb.user_id = ?) as is_bookmarked
      FROM resources r
      JOIN subjects s ON r.subject_id = s.id
      JOIN users u ON r.user_id = u.id
      WHERE 1=1
    `;
    const params = [userId];

    if (subject_id && subject_id !== 'all') {
      sql += ` AND r.subject_id = ?`;
      params.push(Number(subject_id));
    }
    if (type && type !== 'all') {
      sql += ` AND r.resource_type = ?`;
      params.push(type);
    }
    if (topic && topic.trim()) {
      sql += ` AND LOWER(r.topic) LIKE LOWER(?)`;
      params.push(`%${topic.trim()}%`);
    }
    if (search && search.trim()) {
      sql += ` AND (LOWER(r.title) LIKE LOWER(?) OR LOWER(r.description) LIKE LOWER(?) OR LOWER(r.topic) LIKE LOWER(?) OR LOWER(s.name) LIKE LOWER(?))`;
      const q = `%${search.trim()}%`;
      params.push(q, q, q, q);
    }

    sql += sort === 'recent' ? ` ORDER BY r.created_at DESC` : ` ORDER BY r.rating_avg DESC, r.rating_count DESC, r.created_at DESC`;

    const rows = db.prepare(sql).all(...params).map((r) => ({
      ...r,
      file_data: undefined,
      has_file: Boolean(r.file_name),
      is_bookmarked: r.is_bookmarked > 0,
    }));
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getResources error:', err);
    res.status(500).json({ success: false, message: 'Failed to load resources.' });
  }
}

export function createResource(req, res) {
  try {
    const userId = req.user.id;
    const { subject_id, title, resource_type, topic = '', description, url = '', file_name = '', file_data = '', file_size = 0 } = req.body;

    if (!subject_id || !title?.trim() || !description?.trim()) {
      return res.status(400).json({ success: false, message: 'Subject, title, and description are required.' });
    }
    if (!ALLOWED_RESOURCE_TYPES.has(resource_type)) {
      return res.status(400).json({ success: false, message: 'Invalid resource type.' });
    }
    if (url && !validateUrl(url)) {
      return res.status(400).json({ success: false, message: 'External URL must start with http:// or https://.' });
    }
    if (!url && !file_name) {
      return res.status(400).json({ success: false, message: 'Provide either an external link or an uploaded file.' });
    }
    if (file_name) {
      const lower = file_name.toLowerCase();
      if (!ALLOWED_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
        return res.status(400).json({ success: false, message: 'Unsupported file type. Allowed: PDF, TXT, MD, PNG, JPG.' });
      }
      if (Number(file_size) > MAX_FILE_BYTES) {
        return res.status(400).json({ success: false, message: 'File exceeds 5 MB limit.' });
      }
    }

    const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    const isSenior = computeIsSenior(userRow) ? 1 : 0;

    const result = db.prepare(`
      INSERT INTO resources (subject_id, user_id, title, resource_type, topic, description, url, file_name, file_data, file_size, is_senior_recommended)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(Number(subject_id), userId, title.trim(), resource_type, topic.trim(), description.trim(), url.trim(), file_name, file_data, Number(file_size) || 0, isSenior);

    const followers = db.prepare('SELECT user_id FROM subject_follows WHERE subject_id = ?').all(Number(subject_id));
    const subject = db.prepare('SELECT name FROM subjects WHERE id = ?').get(Number(subject_id));
    followers.forEach((f) => {
      createNotification({
        userId: f.user_id,
        actorId: userId,
        type: 'academic_resource',
        category: 'academic',
        message: `${req.user.name} shared "${title.trim()}" in ${subject?.name || 'Subject Library'}`,
        referenceId: result.lastInsertRowid,
        referenceType: 'resource',
      });
    });

    const created = db.prepare(`
      SELECT r.*, s.name as subject_name, s.code as subject_code, u.name as contributor_name, u.avatar as contributor_avatar
      FROM resources r
      JOIN subjects s ON r.subject_id = s.id
      JOIN users u ON r.user_id = u.id
      WHERE r.id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({ success: true, message: 'Resource published!', data: created });
  } catch (err) {
    console.error('createResource error:', err);
    res.status(500).json({ success: false, message: 'Failed to add resource.' });
  }
}

export function reviewResource(req, res) {
  try {
    const userId = req.user.id;
    const resourceId = Number(req.params.id);
    const rating = Number(req.body.rating);
    const reviewText = (req.body.review_text || '').trim();

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5.' });
    }
    const resource = db.prepare('SELECT * FROM resources WHERE id = ?').get(resourceId);
    if (!resource) return res.status(404).json({ success: false, message: 'Resource not found.' });

    const existing = db.prepare('SELECT id FROM resource_reviews WHERE resource_id = ? AND user_id = ?').get(resourceId, userId);
    if (existing) {
      db.prepare('UPDATE resource_reviews SET rating = ?, review_text = ? WHERE id = ?').run(rating, reviewText, existing.id);
    } else {
      db.prepare('INSERT INTO resource_reviews (resource_id, user_id, rating, review_text) VALUES (?, ?, ?, ?)').run(resourceId, userId, rating, reviewText);
    }

    const stats = db.prepare('SELECT AVG(rating) as avg_rating, COUNT(*) as count FROM resource_reviews WHERE resource_id = ?').get(resourceId);
    const avg = Math.round((stats.avg_rating || 0) * 10) / 10;
    db.prepare('UPDATE resources SET rating_avg = ?, rating_count = ? WHERE id = ?').run(avg, stats.count, resourceId);

    createNotification({
      userId: resource.user_id,
      actorId: userId,
      type: 'resource_review',
      category: 'academic',
      message: `${req.user.name} rated your resource "${resource.title}" ${rating}/5`,
      referenceId: resourceId,
      referenceType: 'resource',
    });

    res.json({ success: true, data: { rating_avg: avg, rating_count: stats.count } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to submit review.' });
  }
}

export function getResourceReviews(req, res) {
  try {
    const reviews = db.prepare(`
      SELECT rr.*, u.name as reviewer_name, u.avatar as reviewer_avatar, u.semester as reviewer_semester
      FROM resource_reviews rr
      JOIN users u ON rr.user_id = u.id
      WHERE rr.resource_id = ?
      ORDER BY rr.created_at DESC
    `).all(req.params.id);
    res.json({ success: true, data: reviews });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to fetch reviews.' });
  }
}

export function toggleResourceBookmark(req, res) {
  try {
    const userId = req.user.id;
    const resourceId = Number(req.params.id);
    const existing = db.prepare('SELECT id FROM resource_bookmarks WHERE resource_id = ? AND user_id = ?').get(resourceId, userId);
    if (existing) {
      db.prepare('DELETE FROM resource_bookmarks WHERE id = ?').run(existing.id);
      return res.json({ success: true, data: { is_bookmarked: false } });
    }
    db.prepare('INSERT INTO resource_bookmarks (resource_id, user_id) VALUES (?, ?)').run(resourceId, userId);
    res.json({ success: true, data: { is_bookmarked: true } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to toggle bookmark.' });
  }
}

/* ==================== 3. SENIOR GUIDANCE ==================== */
export function getSeniors(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { branch, subject, search } = req.query;
    const currentUserId = req.user?.id || 0;

    const users = db.prepare(`
      SELECT u.*,
             (SELECT COUNT(*) FROM resources r WHERE r.user_id = u.id) as resources_count,
             (SELECT COUNT(*) FROM academic_discussions d WHERE d.user_id = u.id) as discussions_count
      FROM users u
      WHERE u.id != ?
        AND u.id NOT IN (SELECT blocked_id FROM user_blocks WHERE blocker_id = ?)
    `).all(currentUserId, currentUserId);

    let seniors = users.map(enrichUserAcademic).filter((u) => u.is_senior);

    if (branch && branch !== 'all') {
      seniors = seniors.filter((s) => s.branch?.toLowerCase().includes(branch.toLowerCase()));
    }
    if (subject && subject.trim()) {
      const q = subject.toLowerCase();
      seniors = seniors.filter(
        (s) =>
          s.expertise_subjects.some((x) => x.toLowerCase().includes(q)) ||
          s.completed_subjects.some((x) => x.toLowerCase().includes(q)) ||
          s.skills.some((x) => x.toLowerCase().includes(q))
      );
    }
    if (search && search.trim()) {
      const q = search.toLowerCase();
      seniors = seniors.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          (s.bio || '').toLowerCase().includes(q) ||
          (s.branch || '').toLowerCase().includes(q)
      );
    }

    res.json({ success: true, data: seniors });
  } catch (err) {
    console.error('getSeniors error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch seniors.' });
  }
}

export function createGuidanceRequest(req, res) {
  try {
    const studentId = req.user.id;
    const { senior_id, subject_id = null, topic = 'Academic Guidance', message } = req.body;
    if (!senior_id || !message?.trim()) {
      return res.status(400).json({ success: false, message: 'Senior and message are required.' });
    }

    const r = db.prepare(
      'INSERT INTO guidance_requests (student_id, senior_id, subject_id, topic, message) VALUES (?, ?, ?, ?, ?)'
    ).run(studentId, Number(senior_id), subject_id ? Number(subject_id) : null, topic.trim(), message.trim());

    // Reuse existing direct messaging system
    db.prepare('INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)').run(
      studentId,
      Number(senior_id),
      `[Guidance Request: ${topic.trim()}] ${message.trim()}`
    );

    createNotification({
      userId: Number(senior_id),
      actorId: studentId,
      type: 'guidance_request',
      category: 'academic',
      message: `${req.user.name} requested academic guidance on ${topic.trim()}`,
      referenceId: r.lastInsertRowid,
      referenceType: 'guidance',
    });

    res.status(201).json({ success: true, message: 'Guidance request sent via Direct Messages!' });
  } catch (err) {
    console.error('createGuidanceRequest error:', err);
    res.status(500).json({ success: false, message: 'Failed to send guidance request.' });
  }
}

/* ==================== 4. ACADEMIC COMMUNITY ==================== */
export function getDiscussions(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { branch, semester, subject_id, senior_only, search, sort = 'latest' } = req.query;
    const userId = req.user?.id || 0;

    let sql = `
      SELECT d.*, u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.semester as author_semester,
             s.name as subject_name, s.code as subject_code,
             (SELECT COUNT(*) FROM discussion_votes dv WHERE dv.discussion_id = d.id AND dv.user_id = ?) as is_upvoted,
             (SELECT COUNT(*) FROM discussion_bookmarks dbm WHERE dbm.discussion_id = d.id AND dbm.user_id = ?) as is_bookmarked
      FROM academic_discussions d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN subjects s ON d.subject_id = s.id
      WHERE d.user_id NOT IN (SELECT blocked_id FROM user_blocks WHERE blocker_id = ?)
    `;
    const params = [userId, userId, userId];

    if (branch && branch !== 'all') {
      sql += ` AND LOWER(d.branch) LIKE LOWER(?)`;
      params.push(`%${branch.trim()}%`);
    }
    if (semester && semester !== 'all') {
      sql += ` AND LOWER(d.semester) LIKE LOWER(?)`;
      params.push(`%${semester.trim()}%`);
    }
    if (subject_id && subject_id !== 'all') {
      sql += ` AND d.subject_id = ?`;
      params.push(Number(subject_id));
    }
    if (senior_only === 'true') {
      sql += ` AND d.is_senior_recommended = 1`;
    }
    if (search && search.trim()) {
      sql += ` AND (LOWER(d.title) LIKE LOWER(?) OR LOWER(d.body) LIKE LOWER(?) OR LOWER(d.topic) LIKE LOWER(?))`;
      const q = `%${search.trim()}%`;
      params.push(q, q, q);
    }

    sql += sort === 'helpful' ? ` ORDER BY d.upvotes_count DESC, d.created_at DESC` : ` ORDER BY d.created_at DESC`;

    const rows = db.prepare(sql).all(...params).map((d) => ({
      ...d,
      is_upvoted: d.is_upvoted > 0,
      is_bookmarked: d.is_bookmarked > 0,
    }));
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error('getDiscussions error:', err);
    res.status(500).json({ success: false, message: 'Failed to load discussions.' });
  }
}

export function createDiscussion(req, res) {
  try {
    const userId = req.user.id;
    const { title, body, subject_id = null, topic = '', branch = '', semester = '', attachment_url = '' } = req.body;
    if (!title?.trim() || !body?.trim()) {
      return res.status(400).json({ success: false, message: 'Title and description are required.' });
    }
    if (attachment_url && !validateUrl(attachment_url)) {
      return res.status(400).json({ success: false, message: 'Attachment URL must be valid http/https.' });
    }

    const userRow = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    const isSenior = computeIsSenior(userRow) ? 1 : 0;

    const r = db.prepare(`
      INSERT INTO academic_discussions (user_id, subject_id, title, body, topic, branch, semester, attachment_url, is_senior_recommended)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      userId,
      subject_id ? Number(subject_id) : null,
      title.trim(),
      body.trim(),
      topic.trim(),
      branch || userRow?.branch || '',
      semester || userRow?.semester || '',
      attachment_url.trim(),
      isSenior
    );

    if (subject_id) {
      const followers = db.prepare('SELECT user_id FROM subject_follows WHERE subject_id = ?').all(Number(subject_id));
      followers.forEach((f) => {
        createNotification({
          userId: f.user_id,
          actorId: userId,
          type: 'academic_discussion',
          category: 'academic',
          message: `${req.user.name} started a discussion: "${title.trim()}"`,
          referenceId: r.lastInsertRowid,
          referenceType: 'discussion',
        });
      });
    }

    const created = db.prepare(`
      SELECT d.*, u.name as author_name, u.avatar as author_avatar, s.name as subject_name
      FROM academic_discussions d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN subjects s ON d.subject_id = s.id
      WHERE d.id = ?
    `).get(r.lastInsertRowid);

    res.status(201).json({ success: true, data: { ...created, is_upvoted: false, is_bookmarked: false } });
  } catch (err) {
    console.error('createDiscussion error:', err);
    res.status(500).json({ success: false, message: 'Failed to create discussion.' });
  }
}

export function toggleDiscussionUpvote(req, res) {
  try {
    const userId = req.user.id;
    const discussionId = Number(req.params.id);
    const disc = db.prepare('SELECT * FROM academic_discussions WHERE id = ?').get(discussionId);
    if (!disc) return res.status(404).json({ success: false, message: 'Discussion not found.' });

    const existing = db.prepare('SELECT id FROM discussion_votes WHERE discussion_id = ? AND user_id = ?').get(discussionId, userId);
    let isUpvoted = false;
    if (existing) {
      db.prepare('DELETE FROM discussion_votes WHERE id = ?').run(existing.id);
      db.prepare('UPDATE academic_discussions SET upvotes_count = MAX(0, upvotes_count - 1) WHERE id = ?').run(discussionId);
    } else {
      db.prepare('INSERT INTO discussion_votes (discussion_id, user_id) VALUES (?, ?)').run(discussionId, userId);
      db.prepare('UPDATE academic_discussions SET upvotes_count = upvotes_count + 1 WHERE id = ?').run(discussionId);
      isUpvoted = true;
    }

    const updated = db.prepare('SELECT upvotes_count FROM academic_discussions WHERE id = ?').get(discussionId);
    res.json({ success: true, data: { is_upvoted: isUpvoted, upvotes_count: updated.upvotes_count } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to toggle upvote.' });
  }
}

export function toggleDiscussionBookmark(req, res) {
  try {
    const userId = req.user.id;
    const discussionId = Number(req.params.id);
    const existing = db.prepare('SELECT id FROM discussion_bookmarks WHERE discussion_id = ? AND user_id = ?').get(discussionId, userId);
    if (existing) {
      db.prepare('DELETE FROM discussion_bookmarks WHERE id = ?').run(existing.id);
      return res.json({ success: true, data: { is_bookmarked: false } });
    }
    db.prepare('INSERT INTO discussion_bookmarks (discussion_id, user_id) VALUES (?, ?)').run(discussionId, userId);
    res.json({ success: true, data: { is_bookmarked: true } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to toggle bookmark.' });
  }
}

export function getDiscussionComments(req, res) {
  try {
    const rows = db.prepare(`
      SELECT dc.*, u.name as author_name, u.avatar as author_avatar, u.semester as author_semester
      FROM discussion_comments dc
      JOIN users u ON dc.user_id = u.id
      WHERE dc.discussion_id = ?
      ORDER BY dc.created_at ASC
    `).all(req.params.id);
    res.json({ success: true, data: rows });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load comments.' });
  }
}

export function addDiscussionComment(req, res) {
  try {
    const userId = req.user.id;
    const discussionId = Number(req.params.id);
    const { content, parent_id = null } = req.body;
    if (!content?.trim()) return res.status(400).json({ success: false, message: 'Comment cannot be empty.' });

    const disc = db.prepare('SELECT * FROM academic_discussions WHERE id = ?').get(discussionId);
    if (!disc) return res.status(404).json({ success: false, message: 'Discussion not found.' });

    const r = db.prepare(
      'INSERT INTO discussion_comments (discussion_id, user_id, parent_id, content) VALUES (?, ?, ?, ?)'
    ).run(discussionId, userId, parent_id ? Number(parent_id) : null, content.trim());

    db.prepare('UPDATE academic_discussions SET comments_count = comments_count + 1 WHERE id = ?').run(discussionId);

    createNotification({
      userId: disc.user_id,
      actorId: userId,
      type: 'discussion_reply',
      category: 'academic',
      message: `${req.user.name} replied to "${disc.title}"`,
      referenceId: discussionId,
      referenceType: 'discussion',
    });

    const created = db.prepare(`
      SELECT dc.*, u.name as author_name, u.avatar as author_avatar, u.semester as author_semester
      FROM discussion_comments dc JOIN users u ON dc.user_id = u.id
      WHERE dc.id = ?
    `).get(r.lastInsertRowid);

    res.status(201).json({ success: true, data: created });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to post reply.' });
  }
}

/* ==================== 5. ACADEMIC DISCOVERY ==================== */
export function discoverAcademic(req, res) {
  try {
    ensureKnowledgeSeeded();
    const { q = '', branch = 'all', semester = 'all' } = req.query;
    const like = `%${q.trim()}%`;

    const subjects = db.prepare(`
      SELECT * FROM subjects
      WHERE (LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(syllabus) LIKE LOWER(?))
        AND (? = 'all' OR LOWER(branch) LIKE LOWER(?))
        AND (? = 'all' OR LOWER(semester) LIKE LOWER(?))
      LIMIT 12
    `).all(like, like, like, branch, `%${branch}%`, semester, `%${semester}%`).map((s) => ({
      ...s,
      prerequisites: JSON.parse(s.prerequisites || '[]'),
    }));

    const resources = db.prepare(`
      SELECT r.*, s.name as subject_name, s.code as subject_code, u.name as contributor_name
      FROM resources r
      JOIN subjects s ON r.subject_id = s.id
      JOIN users u ON r.user_id = u.id
      WHERE (LOWER(r.title) LIKE LOWER(?) OR LOWER(r.description) LIKE LOWER(?) OR LOWER(r.topic) LIKE LOWER(?))
      ORDER BY r.rating_avg DESC, r.created_at DESC
      LIMIT 12
    `).all(like, like, like);

    const discussions = db.prepare(`
      SELECT d.*, u.name as author_name, s.name as subject_name
      FROM academic_discussions d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN subjects s ON d.subject_id = s.id
      WHERE (LOWER(d.title) LIKE LOWER(?) OR LOWER(d.body) LIKE LOWER(?) OR LOWER(d.topic) LIKE LOWER(?))
      ORDER BY d.upvotes_count DESC, d.created_at DESC
      LIMIT 12
    `).all(like, like, like);

    const trendingResources = db.prepare(`
      SELECT r.*, s.name as subject_name, u.name as contributor_name
      FROM resources r JOIN subjects s ON r.subject_id = s.id JOIN users u ON r.user_id = u.id
      ORDER BY r.rating_avg DESC, r.rating_count DESC LIMIT 5
    `).all();

    res.json({
      success: true,
      data: { subjects, resources, discussions, trending_resources: trendingResources },
    });
  } catch (err) {
    console.error('discoverAcademic error:', err);
    res.status(500).json({ success: false, message: 'Failed to run academic discovery.' });
  }
}

/* ==================== 6. UNIFIED SAVED & MODERATION ==================== */
export function getSavedItems(req, res) {
  try {
    const userId = req.user.id;
    const posts = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar, u.branch as author_branch
      FROM saved_posts sp
      JOIN posts p ON sp.post_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE sp.user_id = ?
      ORDER BY sp.created_at DESC
    `).all(userId).map((p) => ({ ...p, tags: JSON.parse(p.tags || '[]'), is_saved: true }));

    const resources = db.prepare(`
      SELECT r.*, s.name as subject_name, s.code as subject_code, u.name as contributor_name
      FROM resource_bookmarks rb
      JOIN resources r ON rb.resource_id = r.id
      JOIN subjects s ON r.subject_id = s.id
      JOIN users u ON r.user_id = u.id
      WHERE rb.user_id = ?
      ORDER BY rb.created_at DESC
    `).all(userId);

    const discussions = db.prepare(`
      SELECT d.*, u.name as author_name, s.name as subject_name
      FROM discussion_bookmarks dbm
      JOIN academic_discussions d ON dbm.discussion_id = d.id
      JOIN users u ON d.user_id = u.id
      LEFT JOIN subjects s ON d.subject_id = s.id
      WHERE dbm.user_id = ?
      ORDER BY dbm.created_at DESC
    `).all(userId);

    res.json({ success: true, data: { posts, resources, discussions } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load saved items.' });
  }
}

export function createContentReport(req, res) {
  try {
    const { target_type, target_id, reason } = req.body;
    if (!target_type || !target_id || !reason?.trim()) {
      return res.status(400).json({ success: false, message: 'Target type, ID, and reason are required.' });
    }
    db.prepare('INSERT INTO content_reports (reporter_id, target_type, target_id, reason) VALUES (?, ?, ?, ?)')
      .run(req.user.id, target_type, Number(target_id), reason.trim());
    res.status(201).json({ success: true, message: 'Report submitted for moderation review.' });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to submit report.' });
  }
}
