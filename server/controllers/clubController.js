import { db } from '../config/db.js';

export function getClubs(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { category, search, featured } = req.query;

    let query = `
      SELECT c.*,
             (SELECT COUNT(*) FROM club_members cm WHERE cm.club_id = c.id) as actual_member_count,
             (SELECT role FROM club_members cm WHERE cm.club_id = c.id AND cm.user_id = ${currentUserId}) as user_membership,
             (SELECT COUNT(*) FROM events e WHERE (e.club_id = c.id OR LOWER(e.organizer_name) LIKE '%' || LOWER(c.name) || '%') AND (e.is_past = 0 OR e.is_past IS NULL)) as upcoming_events_count
      FROM clubs c
      WHERE 1=1
    `;

    const params = [];
    if (category && category !== 'all') {
      query += ` AND LOWER(c.category) = LOWER(?)`;
      params.push(category);
    }

    if (featured === 'true' || featured === '1') {
      query += ` AND c.is_featured = 1`;
    }

    if (search) {
      const searchTrimmed = search.trim();
      const terms = searchTrimmed.split(/\s+/).filter(Boolean);
      
      // Also match root words e.g. "coding" -> "code"
      const expandedTerms = new Set(terms);
      terms.forEach(t => {
        if (t.toLowerCase().endsWith('ing') && t.length > 5) {
          expandedTerms.add(t.slice(0, -3));
        }
      });

      query += ` AND (`;
      const termClauses = [];
      Array.from(expandedTerms).forEach(term => {
        termClauses.push(`(LOWER(c.name) LIKE LOWER(?) OR LOWER(c.description) LIKE LOWER(?) OR LOWER(c.category) LIKE LOWER(?) OR LOWER(COALESCE(c.tagline, '')) LIKE LOWER(?))`);
        const s = `%${term}%`;
        params.push(s, s, s, s);
      });
      query += termClauses.join(' OR ') + `)`;
    }

    query += ` ORDER BY c.is_featured DESC, c.member_count DESC`;

    const clubs = db.prepare(query).all(...params).map(c => ({
      ...c,
      is_member: !!c.user_membership
    }));

    res.json({ success: true, data: clubs });
  } catch (error) {
    console.error('getClubs error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch clubs.' });
  }
}

export function getFeaturedClubs(req, res) {
  try {
    const currentUserId = req.user?.id || 0;

    const query = `
      SELECT c.*,
             (SELECT COUNT(*) FROM club_members cm WHERE cm.club_id = c.id) as actual_member_count,
             (SELECT role FROM club_members cm WHERE cm.club_id = c.id AND cm.user_id = ${currentUserId}) as user_membership,
             (SELECT COUNT(*) FROM events e WHERE (e.club_id = c.id OR LOWER(e.organizer_name) LIKE '%' || LOWER(c.name) || '%')) as upcoming_events_count
      FROM clubs c
      ORDER BY c.is_featured DESC, c.member_count DESC
      LIMIT 16
    `;

    const clubs = db.prepare(query).all().map(c => ({
      ...c,
      is_member: !!c.user_membership
    }));

    res.json({ success: true, data: clubs });
  } catch (error) {
    console.error('getFeaturedClubs error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch featured clubs.' });
  }
}

export function getClubById(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const clubId = Number(id);
    const club = db.prepare(`
      SELECT c.*,
             (SELECT role FROM club_members cm WHERE cm.club_id = c.id AND cm.user_id = ${currentUserId}) as user_membership
      FROM clubs c
      WHERE c.id = ?
    `).get(clubId);

    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found.' });
    }

    club.is_member = !!club.user_membership;

    // Get club members
    const members = db.prepare(`
      SELECT u.id, u.name, u.avatar, u.branch, u.year, cm.role, cm.joined_at
      FROM club_members cm
      JOIN users u ON cm.user_id = u.id
      WHERE cm.club_id = ?
      ORDER BY CASE WHEN cm.role IN ('lead', 'president') THEN 1 WHEN cm.role IN ('admin', 'vice-president') THEN 2 ELSE 3 END
    `).all(clubId);

    const leadership = members.filter(m => ['lead', 'president', 'admin', 'vice-president', 'coordinator'].includes(m.role?.toLowerCase()));

    // Get upcoming events
    const upcomingEvents = db.prepare(`
      SELECT e.*,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      WHERE (e.club_id = ? OR LOWER(e.organizer_name) LIKE LOWER(?))
        AND (e.is_past = 0 OR e.is_past IS NULL)
      ORDER BY e.event_date ASC
    `).all(clubId, `%${club.name}%`);

    // Get past events
    const pastEvents = db.prepare(`
      SELECT e.*,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count
      FROM events e
      WHERE (e.club_id = ? OR LOWER(e.organizer_name) LIKE LOWER(?))
        AND e.is_past = 1
      ORDER BY e.id DESC
    `).all(clubId, `%${club.name}%`);

    // Get recent posts by club leaders/members or with club tags
    const posts = db.prepare(`
      SELECT p.*, u.name as author_name, u.avatar as author_avatar, u.branch as author_branch,
             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) as likes_count,
             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) as comments_count,
             (SELECT 1 FROM likes l WHERE l.post_id = p.id AND l.user_id = ${currentUserId}) as is_liked
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id IN (SELECT user_id FROM club_members WHERE club_id = ?)
         OR LOWER(p.content) LIKE LOWER(?)
      ORDER BY p.created_at DESC
      LIMIT 10
    `).all(clubId, `%${club.name}%`);

    res.json({
      success: true,
      data: {
        ...club,
        members,
        leadership,
        upcoming_events: upcomingEvents,
        past_events: pastEvents,
        events: [...upcomingEvents, ...pastEvents],
        posts
      }
    });
  } catch (error) {
    console.error('getClubById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch club details.' });
  }
}

export function getClubEvents(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const club = db.prepare('SELECT id, name FROM clubs WHERE id = ?').get(id);
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found.' });
    }

    const events = db.prepare(`
      SELECT e.*,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      WHERE e.club_id = ? OR LOWER(e.organizer_name) LIKE LOWER(?)
      ORDER BY e.event_date DESC
    `).all(id, `%${club.name}%`);

    res.json({ success: true, data: events });
  } catch (error) {
    console.error('getClubEvents error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch club events.' });
  }
}

export function toggleClubJoin(req, res) {
  try {
    const userId = req.user.id;
    const { id: clubId } = req.params;

    const club = db.prepare('SELECT id, name, member_count FROM clubs WHERE id = ?').get(clubId);
    if (!club) {
      return res.status(404).json({ success: false, message: 'Club not found.' });
    }

    const existingMember = db.prepare('SELECT id FROM club_members WHERE club_id = ? AND user_id = ?').get([clubId, userId]);

    let isMember = false;
    if (existingMember) {
      db.prepare('DELETE FROM club_members WHERE club_id = ? AND user_id = ?').run([clubId, userId]);
      db.prepare('UPDATE clubs SET member_count = MAX(1, member_count - 1) WHERE id = ?').run(clubId);
      isMember = false;
    } else {
      db.prepare('INSERT INTO club_members (club_id, user_id, role) VALUES (?, ?, "member")').run([clubId, userId]);
      db.prepare('UPDATE clubs SET member_count = member_count + 1 WHERE id = ?').run(clubId);
      isMember = true;
    }

    const updatedClub = db.prepare('SELECT member_count FROM clubs WHERE id = ?').get(clubId);

    res.json({
      success: true,
      message: isMember ? `Joined ${club.name}!` : `Left ${club.name}.`,
      data: {
        is_member: isMember,
        member_count: updatedClub.member_count
      }
    });
  } catch (error) {
    console.error('toggleClubJoin error:', error);
    res.status(500).json({ success: false, message: 'Failed to update club membership.' });
  }
}


export function getClubCommunity(req, res) {
  try {
    const clubId = Number(req.params.id);
    const announcements = db.prepare(`
      SELECT ca.*, u.name as author_name, u.avatar as author_avatar
      FROM club_announcements ca JOIN users u ON ca.user_id = u.id
      WHERE ca.club_id = ? ORDER BY ca.created_at DESC
    `).all(clubId);
    const discussions = db.prepare(`
      SELECT cd.*, u.name as author_name, u.avatar as author_avatar
      FROM club_discussions cd JOIN users u ON cd.user_id = u.id
      WHERE cd.club_id = ? ORDER BY cd.created_at DESC
    `).all(clubId);
    res.json({ success: true, data: { announcements, discussions } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load club community.' });
  }
}

export function postClubAnnouncement(req, res) {
  try {
    const clubId = Number(req.params.id);
    const { title, content } = req.body;
    if (!title?.trim() || !content?.trim()) return res.status(400).json({ success: false, message: 'Title and content required.' });
    const r = db.prepare('INSERT INTO club_announcements (club_id, user_id, title, content) VALUES (?, ?, ?, ?)')
      .run(clubId, req.user.id, title.trim(), content.trim());
    const members = db.prepare('SELECT user_id FROM club_members WHERE club_id = ?').all(clubId);
    const club = db.prepare('SELECT name FROM clubs WHERE id = ?').get(clubId);
    members.forEach((m) => {
      if (m.user_id !== req.user.id) {
        db.prepare('INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type) VALUES (?, ?, ?, ?, ?, ?)')
          .run(m.user_id, req.user.id, 'club_announcement', `${club?.name || 'Club'}: ${title.trim()}`, clubId, 'club');
      }
    });
    const created = db.prepare('SELECT ca.*, u.name as author_name FROM club_announcements ca JOIN users u ON ca.user_id = u.id WHERE ca.id = ?').get(r.lastInsertRowid);
    res.status(201).json({ success: true, data: created });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to post announcement.' });
  }
}

export function postClubDiscussion(req, res) {
  try {
    const clubId = Number(req.params.id);
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ success: false, message: 'Message cannot be empty.' });
    const r = db.prepare('INSERT INTO club_discussions (club_id, user_id, content) VALUES (?, ?, ?)').run(clubId, req.user.id, content.trim());
    const created = db.prepare('SELECT cd.*, u.name as author_name, u.avatar as author_avatar FROM club_discussions cd JOIN users u ON cd.user_id = u.id WHERE cd.id = ?').get(r.lastInsertRowid);
    res.status(201).json({ success: true, data: created });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to post discussion.' });
  }
}
