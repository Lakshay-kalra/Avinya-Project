import { db } from '../config/db.js';

export function searchAll(req, res) {
  try {
    const { q } = req.query;
    if (!q || !q.trim()) {
      return res.json({
        success: true,
        data: {
          students: [],
          clubs: [],
          events: [],
          posts: [],
          news: []
        }
      });
    }

    const term = `%${q.trim()}%`;

    const students = db.prepare(`
      SELECT id, name, student_id, branch, year, bio, avatar, skills, interests
      FROM users
      WHERE LOWER(name) LIKE LOWER(?) OR LOWER(student_id) LIKE LOWER(?) OR LOWER(branch) LIKE LOWER(?) OR LOWER(skills) LIKE LOWER(?)
      LIMIT 8
    `).all([term, term, term, term]).map(u => ({
      ...u,
      skills: JSON.parse(u.skills || '[]')
    }));

    const clubs = db.prepare(`
      SELECT id, name, category, description, logo, member_count
      FROM clubs
      WHERE LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(category) LIKE LOWER(?)
      LIMIT 6
    `).all([term, term, term]);

    const events = db.prepare(`
      SELECT id, title, category, event_date, event_time, location, image
      FROM events
      WHERE LOWER(title) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?) OR LOWER(location) LIKE LOWER(?)
      LIMIT 6
    `).all([term, term, term]);

    const posts = db.prepare(`
      SELECT p.id, p.content, p.category, p.created_at, u.name as author_name, u.avatar as author_avatar
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE LOWER(p.content) LIKE LOWER(?) OR LOWER(p.tags) LIKE LOWER(?)
      LIMIT 6
    `).all([term, term]);

    const news = db.prepare(`
      SELECT id, title, category, summary, image, published_at
      FROM news
      WHERE LOWER(title) LIKE LOWER(?) OR LOWER(summary) LIKE LOWER(?)
      LIMIT 6
    `).all([term, term]);

    res.json({
      success: true,
      data: {
        students,
        clubs,
        events,
        posts,
        news
      }
    });
  } catch (error) {
    console.error('searchAll error:', error);
    res.status(500).json({ success: false, message: 'Global search failed.' });
  }
}
