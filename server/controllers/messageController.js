import { db } from '../config/db.js';

export function getConversations(req, res) {
  try {
    const userId = req.user.id;

    // Get all distinct connected users who have chatted or are connected
    const contacts = db.prepare(`
      SELECT DISTINCT u.id, u.name, u.avatar, u.branch, u.year,
             (SELECT content FROM messages m WHERE (m.sender_id = u.id AND m.receiver_id = ${userId}) OR (m.sender_id = ${userId} AND m.receiver_id = u.id) ORDER BY m.created_at DESC LIMIT 1) as last_message,
             (SELECT created_at FROM messages m WHERE (m.sender_id = u.id AND m.receiver_id = ${userId}) OR (m.sender_id = ${userId} AND m.receiver_id = u.id) ORDER BY m.created_at DESC LIMIT 1) as last_message_time,
             (SELECT COUNT(*) FROM messages m WHERE m.sender_id = u.id AND m.receiver_id = ${userId} AND m.is_read = 0) as unread_count
      FROM users u
      WHERE u.id IN (
        SELECT receiver_id FROM friendships WHERE sender_id = ${userId} AND status = 'accepted'
        UNION
        SELECT sender_id FROM friendships WHERE receiver_id = ${userId} AND status = 'accepted'
        UNION
        SELECT sender_id FROM messages WHERE receiver_id = ${userId}
        UNION
        SELECT receiver_id FROM messages WHERE sender_id = ${userId}
      ) AND u.id != ${userId}
      ORDER BY last_message_time DESC NULLS LAST
    `).all();

    res.json({ success: true, data: contacts });
  } catch (error) {
    console.error('getConversations error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch conversations.' });
  }
}

export function getMessages(req, res) {
  try {
    const userId = req.user.id;
    const { contactId } = req.params;

    // Mark as read
    db.prepare(`
      UPDATE messages
      SET is_read = 1
      WHERE sender_id = ? AND receiver_id = ?
    `).run([contactId, userId]);

    const messages = db.prepare(`
      SELECT m.*,
             u.name as sender_name, u.avatar as sender_avatar
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE (m.sender_id = ? AND m.receiver_id = ?)
         OR (m.sender_id = ? AND m.receiver_id = ?)
      ORDER BY m.created_at ASC
    `).all([userId, contactId, contactId, userId]);

    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('getMessages error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch messages.' });
  }
}

export function sendMessage(req, res) {
  try {
    const senderId = req.user.id;
    const { receiverId, content } = req.body;

    if (!receiverId || !content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Message content is required.' });
    }

    const result = db.prepare(`
      INSERT INTO messages (sender_id, receiver_id, content)
      VALUES (?, ?, ?)
    `).run([senderId, receiverId, content.trim()]);

    const newMsg = db.prepare(`
      SELECT m.*, u.name as sender_name, u.avatar as sender_avatar
      FROM messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.id = ?
    `).get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: 'Message sent.',
      data: newMsg
    });
  } catch (error) {
    console.error('sendMessage error:', error);
    res.status(500).json({ success: false, message: 'Failed to send message.' });
  }
}
