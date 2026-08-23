import { db } from '../config/db.js';

export function getFriends(req, res) {
  try {
    const userId = req.user.id;

    // All accepted connections
    const friends = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.skills, u.interests, f.created_at as connected_since
      FROM users u
      JOIN friendships f ON (f.sender_id = u.id AND f.receiver_id = ${userId}) OR (f.receiver_id = u.id AND f.sender_id = ${userId})
      WHERE f.status = 'accepted'
      ORDER BY u.name ASC
    `).all().map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]'),
      interests: JSON.parse(u.interests || '[]')
    }));

    // Pending received requests
    const receivedRequests = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.skills, f.created_at as requested_at
      FROM users u
      JOIN friendships f ON f.sender_id = u.id AND f.receiver_id = ${userId}
      WHERE f.status = 'pending'
      ORDER BY f.created_at DESC
    `).all().map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]')
    }));

    // Sent requests
    const sentRequests = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.skills, f.created_at as requested_at
      FROM users u
      JOIN friendships f ON f.receiver_id = u.id AND f.sender_id = ${userId}
      WHERE f.status = 'pending'
      ORDER BY f.created_at DESC
    `).all().map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]')
    }));

    // Suggestions (Users who are not self, not connected, and no pending requests)
    const suggestions = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.skills, u.interests
      FROM users u
      WHERE u.id != ${userId}
        AND u.id NOT IN (
          SELECT receiver_id FROM friendships WHERE sender_id = ${userId}
          UNION
          SELECT sender_id FROM friendships WHERE receiver_id = ${userId}
        )
      LIMIT 8
    `).all().map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]'),
      interests: JSON.parse(u.interests || '[]')
    }));

    res.json({
      success: true,
      data: {
        friends,
        receivedRequests,
        sentRequests,
        suggestions
      }
    });
  } catch (error) {
    console.error('getFriends error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch friends.' });
  }
}

export function sendFriendRequest(req, res) {
  try {
    const senderId = req.user.id;
    const { targetUserId } = req.body;

    if (!targetUserId || targetUserId === senderId) {
      return res.status(400).json({ success: false, message: 'Invalid target user.' });
    }

    const existing = db.prepare(`
      SELECT * FROM friendships
      WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
    `).get([senderId, targetUserId, targetUserId, senderId]);

    if (existing) {
      if (existing.status === 'accepted') {
        return res.status(400).json({ success: false, message: 'You are already connected.' });
      }
      if (existing.status === 'pending') {
        return res.status(400).json({ success: false, message: 'Connection request is already pending.' });
      }
    }

    db.prepare(`
      INSERT INTO friendships (sender_id, receiver_id, status)
      VALUES (?, ?, 'pending')
    `).run([senderId, targetUserId]);

    const sender = db.prepare('SELECT name FROM users WHERE id = ?').get(senderId);
    db.prepare(`
      INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type)
      VALUES (?, ?, 'friend_request', ?, ?, 'user')
    `).run([targetUserId, senderId, `${sender.name} sent you a connection request.`, senderId]);

    res.json({ success: true, message: 'Connection request sent successfully!' });
  } catch (error) {
    console.error('sendFriendRequest error:', error);
    res.status(500).json({ success: false, message: 'Failed to send connection request.' });
  }
}

export function respondFriendRequest(req, res) {
  try {
    const currentUserId = req.user.id;
    const { senderId, action } = req.body; // action: 'accept' or 'reject'

    if (!senderId || !['accept', 'reject'].includes(action)) {
      return res.status(400).json({ success: false, message: 'Invalid action.' });
    }

    if (action === 'accept') {
      db.prepare(`
        UPDATE friendships
        SET status = 'accepted', updated_at = CURRENT_TIMESTAMP
        WHERE sender_id = ? AND receiver_id = ?
      `).run([senderId, currentUserId]);

      const receiver = db.prepare('SELECT name FROM users WHERE id = ?').get(currentUserId);
      db.prepare(`
        INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type)
        VALUES (?, ?, 'friend_accept', ?, ?, 'user')
      `).run([senderId, currentUserId, `${receiver.name} accepted your connection request.`, currentUserId]);

      return res.json({ success: true, message: 'Connection request accepted.' });
    } else {
      db.prepare(`
        DELETE FROM friendships
        WHERE sender_id = ? AND receiver_id = ?
      `).run([senderId, currentUserId]);

      return res.json({ success: true, message: 'Connection request declined.' });
    }
  } catch (error) {
    console.error('respondFriendRequest error:', error);
    res.status(500).json({ success: false, message: 'Failed to process request.' });
  }
}

export function removeFriend(req, res) {
  try {
    const currentUserId = req.user.id;
    const { targetUserId } = req.params;

    db.prepare(`
      DELETE FROM friendships
      WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
    `).run([currentUserId, targetUserId, targetUserId, currentUserId]);

    res.json({ success: true, message: 'Connection removed.' });
  } catch (error) {
    console.error('removeFriend error:', error);
    res.status(500).json({ success: false, message: 'Failed to remove connection.' });
  }
}
