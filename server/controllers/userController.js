import { db } from '../config/db.js';

export function getUsers(req, res) {
  try {
    const { branch, year, search, limit = 50 } = req.query;
    const currentUserId = req.user?.id || 0;

    let query = `
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.cover_image, u.skills, u.interests, u.role, u.created_at,
             (SELECT COUNT(*) FROM friendships f WHERE (f.sender_id = u.id OR f.receiver_id = u.id) AND f.status = 'accepted') as connections_count,
             (SELECT status FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_status,
             (SELECT sender_id FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_sender_id
      FROM users u
      WHERE 1=1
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

    if (search && search !== 'undefined' && search !== 'null' && search.trim() !== '') {
      query += ` AND (LOWER(u.name) LIKE LOWER(?) OR LOWER(u.student_id) LIKE LOWER(?) OR LOWER(u.skills) LIKE LOWER(?) OR LOWER(u.interests) LIKE LOWER(?) OR LOWER(u.bio) LIKE LOWER(?))`;
      const s = `%${search.trim()}%`;
      params.push(s, s, s, s, s);
    }

    query += ` ORDER BY u.id ASC LIMIT ?`;
    params.push(parseInt(limit) || 100);

    const users = db.prepare(query).all(...params).map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]'),
      interests: JSON.parse(u.interests || '[]'),
      is_self: u.id === currentUserId
    }));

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

    const user = db.prepare(`
      SELECT u.id, u.name, u.email, u.student_id, u.branch, u.year, u.bio, u.avatar, u.cover_image, u.skills, u.interests, u.role, u.created_at,
             (SELECT COUNT(*) FROM friendships f WHERE (f.sender_id = u.id OR f.receiver_id = u.id) AND f.status = 'accepted') as connections_count,
             (SELECT COUNT(*) FROM posts p WHERE p.user_id = u.id) as posts_count,
             (SELECT COUNT(*) FROM club_members cm WHERE cm.user_id = u.id) as clubs_count,
             (SELECT status FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_status,
             (SELECT sender_id FROM friendships f WHERE (f.sender_id = ${currentUserId} AND f.receiver_id = u.id) OR (f.sender_id = u.id AND f.receiver_id = ${currentUserId})) as friendship_sender_id
      FROM users u
      WHERE u.id = ?
    `).get(id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    user.skills = JSON.parse(user.skills || '[]');
    user.interests = JSON.parse(user.interests || '[]');
    user.is_self = user.id === currentUserId;

    // Get user's clubs
    const clubs = db.prepare(`
      SELECT c.*, cm.role as member_role
      FROM clubs c
      JOIN club_members cm ON c.id = cm.club_id
      WHERE cm.user_id = ?
    `).all(id);

    // Get user's posts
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
    `).all(id).map(p => ({
      ...p,
      tags: JSON.parse(p.tags || '[]'),
      is_liked: p.is_liked > 0,
      is_saved: p.is_saved > 0
    }));

    res.json({
      success: true,
      data: {
        ...user,
        clubs,
        posts
      }
    });
  } catch (error) {
    console.error('getUserById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch user profile.' });
  }
}

export function updateProfile(req, res) {
  try {
    const userId = req.user.id;
    const { name, bio, branch, year, avatar, cover_image, skills, interests } = req.body;

    const currentUser = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if (!currentUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const updatedName = name !== undefined ? name.trim() : currentUser.name;
    const updatedBio = bio !== undefined ? bio.trim() : currentUser.bio;
    const updatedBranch = branch !== undefined ? branch.trim() : currentUser.branch;
    const updatedYear = year !== undefined ? year.trim() : currentUser.year;
    const updatedAvatar = avatar !== undefined ? avatar.trim() : currentUser.avatar;
    const updatedCover = cover_image !== undefined ? cover_image.trim() : currentUser.cover_image;
    const updatedSkills = skills !== undefined ? JSON.stringify(skills) : currentUser.skills;
    const updatedInterests = interests !== undefined ? JSON.stringify(interests) : currentUser.interests;

    db.prepare(`
      UPDATE users
      SET name = ?, bio = ?, branch = ?, year = ?, avatar = ?, cover_image = ?, skills = ?, interests = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run([updatedName, updatedBio, updatedBranch, updatedYear, updatedAvatar, updatedCover, updatedSkills, updatedInterests, userId]);

    const updatedUser = db.prepare('SELECT id, name, email, student_id, branch, year, bio, avatar, cover_image, skills, interests, role, created_at, updated_at FROM users WHERE id = ?').get(userId);
    updatedUser.skills = JSON.parse(updatedUser.skills || '[]');
    updatedUser.interests = JSON.parse(updatedUser.interests || '[]');

    res.json({
      success: true,
      message: 'Profile updated successfully!',
      data: updatedUser
    });
  } catch (error) {
    console.error('updateProfile error:', error);
    res.status(500).json({ success: false, message: 'Failed to update profile.' });
  }
}
