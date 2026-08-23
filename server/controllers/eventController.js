import { db } from '../config/db.js';

export function getEvents(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { category, search, featured } = req.query;

    let query = `
      SELECT e.*,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'interested') as interested_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      WHERE 1=1
    `;

    const params = [];
    if (category && category !== 'all') {
      query += ` AND LOWER(e.category) = LOWER(?)`;
      params.push(category);
    }

    if (featured === 'true' || featured === '1') {
      query += ` AND e.is_featured = 1`;
    }

    if (search) {
      query += ` AND (LOWER(e.title) LIKE LOWER(?) OR LOWER(e.description) LIKE LOWER(?) OR LOWER(e.location) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    query += ` ORDER BY e.id ASC`;

    const events = db.prepare(query).all(...params);

    res.json({ success: true, data: events });
  } catch (error) {
    console.error('getEvents error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch events.' });
  }
}

export function getEventById(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const event = db.prepare(`
      SELECT e.*,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'interested') as interested_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      WHERE e.id = ?
    `).get(id);

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    // Attendees list
    const attendees = db.prepare(`
      SELECT u.id, u.name, u.avatar, u.branch, u.year, ea.status
      FROM event_attendees ea
      JOIN users u ON ea.user_id = u.id
      WHERE ea.event_id = ?
    `).all(id);

    res.json({
      success: true,
      data: {
        ...event,
        attendees
      }
    });
  } catch (error) {
    console.error('getEventById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch event details.' });
  }
}

export function toggleRsvp(req, res) {
  try {
    const userId = req.user.id;
    const { id: eventId } = req.params;
    const { status = 'attending' } = req.body;

    const event = db.prepare('SELECT id, title FROM events WHERE id = ?').get(eventId);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    const existing = db.prepare('SELECT status FROM event_attendees WHERE event_id = ? AND user_id = ?').get([eventId, userId]);

    let newStatus = null;
    if (existing && existing.status === status) {
      // Toggle off
      db.prepare('DELETE FROM event_attendees WHERE event_id = ? AND user_id = ?').run([eventId, userId]);
      newStatus = null;
    } else if (existing) {
      // Switch status
      db.prepare('UPDATE event_attendees SET status = ? WHERE event_id = ? AND user_id = ?').run([status, eventId, userId]);
      newStatus = status;
    } else {
      // Insert new RSVP
      db.prepare('INSERT INTO event_attendees (event_id, user_id, status) VALUES (?, ?, ?)').run([eventId, userId, status]);
      newStatus = status;
    }

    const counts = db.prepare(`
      SELECT (SELECT COUNT(*) FROM event_attendees WHERE event_id = ? AND status = 'attending') as attendees_count,
             (SELECT COUNT(*) FROM event_attendees WHERE event_id = ? AND status = 'interested') as interested_count
    `).get([eventId, eventId]);

    res.json({
      success: true,
      data: {
        user_rsvp: newStatus,
        attendees_count: counts.attendees_count,
        interested_count: counts.interested_count
      }
    });
  } catch (error) {
    console.error('toggleRsvp error:', error);
    res.status(500).json({ success: false, message: 'Failed to update RSVP.' });
  }
}
