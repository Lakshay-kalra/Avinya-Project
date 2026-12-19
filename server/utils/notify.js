import { db } from '../config/db.js';

export function createNotification({ userId, actorId = null, type, category = 'social', message, referenceId = null, referenceType = null }) {
  if (!userId || userId === actorId) return;
  const prefs = db.prepare('SELECT * FROM notification_preferences WHERE user_id = ?').get(userId);
  if (prefs) {
    if (category === 'social' && prefs.social === 0) return;
    if (category === 'academic' && prefs.academic === 0) return;
    if (category === 'events' && prefs.events === 0) return;
    if (category === 'clubs' && prefs.clubs === 0) return;
  }
  db.prepare(
    'INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(userId, actorId, type, message, referenceId, referenceType);
}
