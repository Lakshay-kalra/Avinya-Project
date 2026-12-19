import { db } from '../config/db.js';
import { enrichUserAcademic } from '../utils/academic.js';

export function getUsers(req, res) {
  try {
    const { branch, year, semester, seniors_only, search, limit = 50 } = req.query;
    const currentUserId = req.user?.id || 0;

    let query = `
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.semester, u.bio, u.avatar, u.cover_image,
             u.skills, u.interests, u.academic_interests, u.completed_subjects, u.expertise_subjects,
             u.email_verified, u.is_verified_student, u.role, u.created_at,
             (SELECT COUNT(*) FROM friendships f WHERE (f.sender_id = u.id OR f.receiver_id = u.id) AND f.status = 'accepted') as connections_count,
             (SELECT status FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_status,
             (SELECT sender_id FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_sender_id
      FROM users u
      WHERE 1=1
        AND u.id NOT IN (SELECT blocked_id FROM user_blocks WHERE blocker_id = ${currentUserId})
        AND u.id NOT IN (SELECT blocker_id FROM user_blocks WHERE blocked_id = ${currentUserId})
    `;

    const params = [];
    if (branch && branch !== 'all' && branch !== 'undefined' && branch !== 'null') {
      query += ` AND LOWER(u.branch) LIKE LOWER(?)`;
      params.push(`%${branch.trim()}%`);
    }
    if (year && year !== 'all' && year !== 'undefined' && year !== 'null') {
      query += ` AND LOWER(u.year) LIKE LOWER(?)`;
      params.push(`%${year.trim()}%`);
    }
    if (semester && semester !== 'all' && semester !== 'undefined' && semester !== 'null') {
      query += ` AND LOWER(u.semester) LIKE LOWER(?)`;
      params.push(`%${semester.trim()}%`);
    }
    if (search && search !== 'undefined' && search !== 'null' && search.trim() !== '') {
      query += ` AND (LOWER(u.name) LIKE LOWER(?) OR LOWER(u.student_id) LIKE LOWER(?) OR LOWER(u.skills) LIKE LOWER(?) OR LOWER(u.expertise_subjects) LIKE LOWER(?) OR LOWER(u.bio) LIKE LOWER(?))`;
      const s = `%${search.trim()}%`;
      params.push(s, s, s, s, s);
    }

    query += ` ORDER BY u.id ASC LIMIT ?`;
    params.push(parseInt(limit) || 100);

    let users = db.prepare(query).all(...params).map((u) => ({
      ...enrichUserAcademic(u),
      is_self: u.id === currentUserId,
    }));

    if (seniors_only === 'true') {
      users = users.filter((u) => u.is_senior);
    }

    res.json({ success: true, data: users });
  } catch (error) {
    console.error('getUsers error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch students.' });
  }
}

export function getUserById(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const blocked = db
      .prepare('SELECT id FROM user_blocks WHERE (blocker_id = ? AND blocked_id = ?) OR (blocker_id = ? AND blocked_id = ?)')
      .get(currentUserId, id, id, currentUserId);
    if (blocked) {
      return res.status(403).json({ success: false, message: 'Profile unavailable due to block settings.' });
    }

    const rawUser = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.semester, u.bio, u.avatar, u.cover_image,
             u.skills, u.interests, u.academic_interests, u.completed_subjects, u.expertise_subjects,
             u.email_verified, u.is_verified_student, u.role, u.created_at,
             (SELECT COUNT(*) FROM friendships f WHERE (f.sender_id = u.id OR f.receiver_id = u.id) AND f.status = 'accepted') as connections_count,
             (SELECT COUNT(*) FROM posts p WHERE p.user_id = u.id) as posts_count,
             (SELECT COUNT(*) FROM club_members cm WHERE cm.user_id = u.id) as clubs_count,
             (SELECT status FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_status,
             (SELECT sender_id FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_sender_id
      FROM users u
      WHERE u.id = ?
    `).get(id);

    if (!rawUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const user = { ...enrichUserAcademic(rawUser), is_self: rawUser.id === currentUserId };
    const clubs = db.prepare(`
      SELECT c.*, cm.role as member_role FROM clubs c
      JOIN club_members cm ON c.id = cm.club_id
      WHERE cm.user_id = ?
    `).all(id);

    const posts = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.year as author_year,
             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) as likes_count,
             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) as comments_count,
             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id AND l.user_id = ${currentUserId}) as is_liked,
             (SELECT COUNT(*) FROM saved_posts sp WHERE sp.post_id = p.id AND sp.user_id = ${currentUserId}) as is_saved
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id = ?
      ORDER BY p.created_at DESC
    `).all(id).map((p) => ({
      ...p,
      tags: JSON.parse(p.tags || '[]'),
      is_liked: p.is_liked > 0,
      is_saved: p.is_saved > 0,
    }));

    const resourcesContributed = db.prepare(`
      SELECT r.*, s.name as subject_name, s.code as subject_code
      FROM resources r
      JOIN subjects s ON r.subject_id = s.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
    `).all(id);

    res.json({
      success: true,
      data: { ...user, clubs, posts, resources_contributed: resourcesContributed },
    });
  } catch (error) {
    console.error('getUserById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch user profile.' });
  }
}

export function updateProfile(req, res) {
  try {
    const userId = req.user.id;
    const {
      name, bio, branch, year, semester, avatar, cover_image,
      skills, interests, academic_interests, completed_subjects, expertise_subjects
    } = req.body;

    const currentUser = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!currentUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const updated = {
      name: name !== undefined ? name.trim() : currentUser.name,
      bio: bio !== undefined ? bio.trim() : currentUser.bio,
      branch: branch !== undefined ? branch.trim() : currentUser.branch,
      year: year !== undefined ? year.trim() : currentUser.year,
      semester: semester !== undefined ? semester.trim() : currentUser.semester,
      avatar: avatar !== undefined ? avatar.trim() : currentUser.avatar,
      cover_image: cover_image !== undefined ? cover_image.trim() : currentUser.cover_image,
      skills: skills !== undefined ? JSON.stringify(skills) : currentUser.skills,
      interests: interests !== undefined ? JSON.stringify(interests) : currentUser.interests,
      academic_interests: academic_interests !== undefined ? JSON.stringify(academic_interests) : (currentUser.academic_interests || '[]'),
      completed_subjects: completed_subjects !== undefined ? JSON.stringify(completed_subjects) : (currentUser.completed_subjects || '[]'),
      expertise_subjects: expertise_subjects !== undefined ? JSON.stringify(expertise_subjects) : (currentUser.expertise_subjects || '[]'),
    };
    const isCompleted = updated.branch && updated.semester && updated.bio ? 1 : 0;

    db.prepare(`
      UPDATE users
      SET name = ?, bio = ?, branch = ?, year = ?, semester = ?, avatar = ?, cover_image = ?,
          skills = ?, interests = ?, academic_interests = ?, completed_subjects = ?, expertise_subjects = ?,
          profile_completed = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      updated.name, updated.bio, updated.branch, updated.year, updated.semester,
      updated.avatar, updated.cover_image, updated.skills, updated.interests,
      updated.academic_interests, updated.completed_subjects, updated.expertise_subjects,
      isCompleted, userId
    );

    const updatedUser = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    const enriched = enrichUserAcademic(updatedUser);
    delete enriched.password_hash;

    res.json({ success: true, message: 'Profile updated successfully!', data: enriched });
  } catch (error) {
    console.error('updateProfile error:', error);
    res.status(500).json({ success: false, message: 'Failed to update profile.' });
  }
}

export function blockUser(req, res) {
  try {
    const blockerId = req.user.id;
    const targetId = Number(req.params.id);
    if (!targetId || targetId === blockerId) {
      return res.status(400).json({ success: false, message: 'Invalid user to block.' });
    }
    db.prepare('INSERT OR IGNORE INTO user_blocks (blocker_id, blocked_id) VALUES (?, ?)').run(blockerId, targetId);
    db.prepare('DELETE FROM friendships WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)').run(blockerId, targetId, targetId, blockerId);
    res.json({ success: true, message: 'User blocked.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to block user.' });
  }
}

export function unblockUser(req, res) {
  try {
    const blockerId = req.user.id;
    const targetId = Number(req.params.id);
    db.prepare('DELETE FROM user_blocks WHERE blocker_id = ? AND blocked_id = ?').run(blockerId, targetId);
    res.json({ success: true, message: 'User unblocked.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to unblock user.' });
  }
}

export function getBlockedUsers(req, res) {
  try {
    const rows = db.prepare(`
      SELECT u.id, u.name, u.avatar, u.branch, u.semester
      FROM user_blocks ub
      JOIN users u ON ub.blocked_id = u.id
      WHERE ub.blocker_id = ?
      ORDER BY ub.created_at DESC
    `).all(req.user.id);
    res.json({ success: true, data: rows });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to fetch blocked users.' });
  }
}


export function getFavouriteLocations(req, res) {
  try {
    const rows = db.prepare('SELECT building_id FROM favourite_locations WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json({ success: true, data: rows.map((r) => r.building_id) });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to fetch favourite locations.' });
  }
}

export function toggleFavouriteLocation(req, res) {
  try {
    const { building_id } = req.body;
    if (!building_id) return res.status(400).json({ success: false, message: 'building_id required.' });
    const existing = db.prepare('SELECT id FROM favourite_locations WHERE user_id = ? AND building_id = ?').get(req.user.id, building_id);
    if (existing) {
      db.prepare('DELETE FROM favourite_locations WHERE id = ?').run(existing.id);
      return res.json({ success: true, data: { is_favourite: false } });
    }
    db.prepare('INSERT INTO favourite_locations (user_id, building_id) VALUES (?, ?)').run(req.user.id, building_id);
    res.json({ success: true, data: { is_favourite: true } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to toggle favourite location.' });
  }
}
