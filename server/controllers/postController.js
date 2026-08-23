import { db } from '../config/db.js';

export function getPosts(req, res) {
  try {
    const currentUserId = req.user?.id || 0;
    const { category, tag, limit = 50 } = req.query;

    let query = `
      SELECT p.id, p.user_id, p.content, p.image_url, p.category, p.tags, p.created_at, p.updated_at,
             u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.year as author_year, u.student_id as author_student_id,
             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) as likes_count,
             (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) as comments_count,
             (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id AND l.user_id = ${currentUserId}) as is_liked,
             (SELECT COUNT(*) FROM saved_posts sp WHERE sp.post_id = p.id AND sp.user_id = ${currentUserId}) as is_saved
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE 1=1
    `;

    const params = [];
    if (category && category !== 'all') {
      query += ` AND LOWER(p.category) = LOWER(?)`;
      params.push(category);
    }

    if (tag) {
      query += ` AND LOWER(p.tags) LIKE LOWER(?)`;
      params.push(`%${tag}%`);
    }

    query += ` ORDER BY p.created_at DESC LIMIT ?`;
    params.push(parseInt(limit));

    const posts = db.prepare(query).all(...params).map(p => ({
      ...p,
      tags: JSON.parse(p.tags || '[]'),
      is_liked: p.is_liked > 0,
      is_saved: p.is_saved > 0,
      is_owner: p.user_id === currentUserId
    }));

    res.json({ success: true, data: posts });
  } catch (error) {
    console.error('getPosts error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch posts.' });
  }
}

export function createPost(req, res) {
  try {
    const userId = req.user.id;
    const { content, image_url, category = 'General', tags = [] } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Post content cannot be empty.' });
    }

    const insert = db.prepare(`
      INSERT INTO posts (user_id, content, image_url, category, tags)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = insert.run([
      userId,
      content.trim(),
      image_url || null,
      category,
      JSON.stringify(Array.isArray(tags) ? tags : [tags])
    ]);

    const newPost = db.prepare(`
      SELECT p.id, p.user_id, p.content, p.image_url, p.category, p.tags, p.created_at, p.updated_at,
             u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.year as author_year, u.student_id as author_student_id,
             0 as likes_count, 0 as comments_count, 0 as is_liked, 0 as is_saved
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = ?
    `).get(result.lastInsertRowid);

    newPost.tags = JSON.parse(newPost.tags || '[]');
    newPost.is_liked = false;
    newPost.is_saved = false;
    newPost.is_owner = true;

    res.status(201).json({
      success: true,
      message: 'Post created successfully!',
      data: newPost
    });
  } catch (error) {
    console.error('createPost error:', error);
    res.status(500).json({ success: false, message: 'Failed to create post.' });
  }
}

export function deletePost(req, res) {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const post = db.prepare('SELECT user_id FROM posts WHERE id = ?').get(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    if (post.user_id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'You are not authorized to delete this post.' });
    }

    db.prepare('DELETE FROM posts WHERE id = ?').run(id);

    res.json({ success: true, message: 'Post deleted successfully.' });
  } catch (error) {
    console.error('deletePost error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete post.' });
  }
}

export function toggleLike(req, res) {
  try {
    const userId = req.user.id;
    const { id: postId } = req.params;

    const post = db.prepare('SELECT id, user_id FROM posts WHERE id = ?').get(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const existingLike = db.prepare('SELECT id FROM likes WHERE post_id = ? AND user_id = ?').get([postId, userId]);

    let isLiked = false;
    if (existingLike) {
      db.prepare('DELETE FROM likes WHERE post_id = ? AND user_id = ?').run([postId, userId]);
      isLiked = false;
    } else {
      db.prepare('INSERT INTO likes (post_id, user_id) VALUES (?, ?)').run([postId, userId]);
      isLiked = true;

      // Create notification for post owner if not self
      if (post.user_id !== userId) {
        const actor = db.prepare('SELECT name FROM users WHERE id = ?').get(userId);
        db.prepare(`
          INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type)
          VALUES (?, ?, 'like', ?, ?, 'post')
        `).run([post.user_id, userId, `${actor.name} liked your post.`, postId]);
      }
    }

    const countRes = db.prepare('SELECT COUNT(*) as count FROM likes WHERE post_id = ?').get(postId);

    res.json({
      success: true,
      data: {
        is_liked: isLiked,
        likes_count: countRes.count
      }
    });
  } catch (error) {
    console.error('toggleLike error:', error);
    res.status(500).json({ success: false, message: 'Failed to update like status.' });
  }
}

export function toggleSave(req, res) {
  try {
    const userId = req.user.id;
    const { id: postId } = req.params;

    const existingSave = db.prepare('SELECT id FROM saved_posts WHERE post_id = ? AND user_id = ?').get([postId, userId]);

    let isSaved = false;
    if (existingSave) {
      db.prepare('DELETE FROM saved_posts WHERE post_id = ? AND user_id = ?').run([postId, userId]);
      isSaved = false;
    } else {
      db.prepare('INSERT INTO saved_posts (post_id, user_id) VALUES (?, ?)').run([postId, userId]);
      isSaved = true;
    }

    res.json({
      success: true,
      message: isSaved ? 'Post saved to bookmarks.' : 'Post removed from bookmarks.',
      data: { is_saved: isSaved }
    });
  } catch (error) {
    console.error('toggleSave error:', error);
    res.status(500).json({ success: false, message: 'Failed to update save status.' });
  }
}

export function getComments(req, res) {
  try {
    const { id: postId } = req.params;

    const comments = db.prepare(`
      SELECT c.id, c.post_id, c.user_id, c.content, c.created_at,
             u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.year as author_year
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = ?
      ORDER BY c.created_at ASC
    `).all(postId);

    res.json({ success: true, data: comments });
  } catch (error) {
    console.error('getComments error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch comments.' });
  }
}

export function addComment(req, res) {
  try {
    const userId = req.user.id;
    const { id: postId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Comment content cannot be empty.' });
    }

    const post = db.prepare('SELECT user_id FROM posts WHERE id = ?').get(postId);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found.' });
    }

    const result = db.prepare(`
      INSERT INTO comments (post_id, user_id, content)
      VALUES (?, ?, ?)
    `).run([postId, userId, content.trim()]);

    const newComment = db.prepare(`
      SELECT c.id, c.post_id, c.user_id, c.content, c.created_at,
             u.name as author_name, u.avatar as author_avatar, u.branch as author_branch, u.year as author_year
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.id = ?
    `).get(result.lastInsertRowid);

    // Notify post owner
    if (post.user_id !== userId) {
      const actor = db.prepare('SELECT name FROM users WHERE id = ?').get(userId);
      db.prepare(`
        INSERT INTO notifications (user_id, actor_id, type, message, reference_id, reference_type)
        VALUES (?, ?, 'comment', ?, ?, 'post')
      `).run([post.user_id, userId, `${actor.name} commented: "${content.slice(0, 30)}..."`, postId]);
    }

    res.status(201).json({
      success: true,
      message: 'Comment added successfully.',
      data: newComment
    });
  } catch (error) {
    console.error('addComment error:', error);
    res.status(500).json({ success: false, message: 'Failed to add comment.' });
  }
}
