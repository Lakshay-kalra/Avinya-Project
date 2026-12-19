import { db } from '../config/db.js';

export function getNotifications(req, res) {
  try {
    const userId = req.user.id;

    const notifications = db.prepare(`
      SELECT n.*,
             u.name as actor_name, u.avatar as actor_avatar
      FROM notifications n
      LEFT JOIN users u ON n.actor_id = u.id
      WHERE n.user_id = ?
      ORDER BY n.created_at DESC
      LIMIT 30
    `).all(userId);

    const unreadCount = db.prepare('SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0').get(userId)?.count || 0;

    res.json({
      success: true,
      data: {
        notifications,
        unread_count: unreadCount
      }
    });
  } catch (error) {
    console.error('getNotifications error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch notifications.' });
  }
}

export function markAllAsRead(req, res) {
  try {
    const userId = req.user.id;
    db.prepare('UPDATE notifications SET is_read = 1 WHERE user_id = ?').run(userId);

    res.json({ success: true, message: 'All notifications marked as read.' });
  } catch (error) {
    console.error('markAllAsRead error:', error);
    res.status(500).json({ success: false, message: 'Failed to update notifications.' });
  }
}

export function getNotificationPreferences(req, res) {
  try {
    let prefs = db.prepare('SELECT * FROM notification_preferences WHERE user_id = ?').get(req.user.id);
    if (!prefs) {
      db.prepare('INSERT INTO notification_preferences (user_id) VALUES (?)').run(req.user.id);
      prefs = db.prepare('SELECT * FROM notification_preferences WHERE user_id = ?').get(req.user.id);
    }
    res.json({
      success: true,
      data: {
        social: Boolean(prefs.social),
        academic: Boolean(prefs.academic),
        events: Boolean(prefs.events),
        clubs: Boolean(prefs.clubs),
      },
    });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to load preferences.' });
  }
}

export function updateNotificationPreferences(req, res) {
  try {
    const { social = true, academic = true, events = true, clubs = true } = req.body;
    db.prepare(`
      INSERT INTO notification_preferences (user_id, social, academic, events, clubs, updated_at)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(user_id) DO UPDATE SET
        social = excluded.social,
        academic = excluded.academic,
        events = excluded.events,
        clubs = excluded.clubs,
        updated_at = CURRENT_TIMESTAMP
    `).run(req.user.id, social ? 1 : 0, academic ? 1 : 0, events ? 1 : 0, clubs ? 1 : 0);
    res.json({ success: true, data: { social: Boolean(social), academic: Boolean(academic), events: Boolean(events), clubs: Boolean(clubs) } });
  } catch {
    res.status(500).json({ success: false, message: 'Failed to update preferences.' });
  }
}
