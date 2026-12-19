import { db } from '../config/db.js';

export function getEvents(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { category, search, featured, past } = req.query;

    let query = `
      SELECT e.*,
             c.name as club_name, c.logo as club_logo,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'interested') as interested_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      LEFT JOIN clubs c ON e.club_id = c.id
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

    if (past === 'true' || past === '1') {
      query += ` AND e.is_past = 1`;
    } else if (past === 'false' || past === '0') {
      query += ` AND (e.is_past = 0 OR e.is_past IS NULL)`;
    }

    if (search) {
      query += ` AND (LOWER(e.title) LIKE LOWER(?) OR LOWER(e.description) LIKE LOWER(?) OR LOWER(e.location) LIKE LOWER(?) OR LOWER(e.organizer_name) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s, s, s);
    }

    query += ` ORDER BY e.id ASC`;

    const events = db.prepare(query).all(...params);

    res.json({ success: true, data: events });
  } catch (error) {
    console.error('getEvents error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch events.' });
  }
}

export function getPastEvents(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { search, limit = 30 } = req.query;

    let query = `
      SELECT e.*,
             c.name as club_name, c.logo as club_logo, c.category as club_category,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      LEFT JOIN clubs c ON e.club_id = c.id
      WHERE e.is_past = 1
    `;

    const params = [];
    if (search) {
      query += ` AND (LOWER(e.title) LIKE LOWER(?) OR LOWER(e.description) LIKE LOWER(?) OR LOWER(COALESCE(c.name, '')) LIKE LOWER(?) OR LOWER(e.organizer_name) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s, s, s);
    }

    query += ` ORDER BY e.id DESC LIMIT ?`;
    params.push(Number(limit));

    const events = db.prepare(query).all(...params);

    res.json({ success: true, data: events });
  } catch (error) {
    console.error('getPastEvents error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch past events.' });
  }
}

export function getEventById(req, res) {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || 0;

    const event = db.prepare(`
      SELECT e.*,
             c.name as club_name, c.logo as club_logo, c.cover_image as club_cover, c.category as club_category,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'attending') as attendees_count,
             (SELECT COUNT(*) FROM event_attendees ea WHERE ea.event_id = e.id AND ea.status = 'interested') as interested_count,
             (SELECT status FROM event_attendees ea WHERE ea.event_id = e.id AND ea.user_id = ${currentUserId}) as user_rsvp
      FROM events e
      LEFT JOIN clubs c ON e.club_id = c.id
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


export function toggleEventReminder(req, res) {
  try {
    const eventId = Number(req.params.id);
    const userId = req.user.id;
    const ev = db.prepare('SELECT * FROM events WHERE id = ?').get(eventId);
    if (!ev) return res.status(404).json({ success: false, message: 'Event not found.' });

    const existing = db.prepare('SELECT id FROM event_reminders WHERE event_id = ? AND user_id = ?').get(eventId, userId);
    if (existing) {
      db.prepare('DELETE FROM event_reminders WHERE id = ?').run(existing.id);
      return res.json({ success: true, data: { reminder_set: false } });
    }
    db.prepare('INSERT INTO event_reminders (event_id, user_id, remind_at) VALUES (?, ?, ?)').run(eventId, userId, ev.event_date);
    db.prepare('INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type) VALUES (?, ?, ?, ?, ?, ?)')
      .run(userId, userId, 'event_reminder', `Reminder set for ${ev.title} (${ev.event_date})`, eventId, 'event');
    res.json({ success: true, data: { reminder_set: true } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to toggle event reminder.' });
  }
}
