import { db } from '../config/db.js';

export function getClubs(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { category, search } = req.query;

    let query = `
      SELECT c.*,
             (SELECT COUNT(*) FROM club_members cm WHERE cm.club_id = c.id) as actual_member_count,
             (SELECT role FROM club_members cm WHERE cm.club_id = c.id AND cm.user_id = ${currentUserId}) as user_membership
      FROM clubs c
      WHERE 1=1
    `;

    const params = [];
    if (category && category !== 'all') {
      query += ` AND LOWER(c.category) = LOWER(?)`;
      params.push(category);
    }

    if (search) {
      query += ` AND (LOWER(c.name) LIKE LOWER(?) OR LOWER(c.description) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s);
    }

    query += ` ORDER BY c.member_count DESC`;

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

export function getClubById(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const club = db.prepare(`
      SELECT c.*,
             (SELECT role FROM club_members cm WHERE cm.club_id = c.id AND cm.user_id = ${currentUserId}) as user_membership
      FROM clubs c
      WHERE c.id = ?
    `).get(id);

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
      ORDER BY CASE WHEN cm.role = 'lead' THEN 1 WHEN cm.role = 'admin' THEN 2 ELSE 3 END
    `).all(id);

    // Get upcoming events by club
    const events = db.prepare(`
      SELECT * FROM events
      WHERE LOWER(organizer_name) LIKE LOWER(?) OR organizer_id IN (SELECT user_id FROM club_members WHERE club_id = ? AND role IN ('lead', 'admin'))
      ORDER BY event_date ASC
    `).all([`%${club.name}%`, id]);

    res.json({
      success: true,
      data: {
        ...club,
        members,
        events
      }
    });
  } catch (error) {
    console.error('getClubById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch club details.' });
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
