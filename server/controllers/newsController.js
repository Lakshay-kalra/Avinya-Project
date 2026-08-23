import { db } from '../config/db.js';

export function getNews(req, res) {
  try {
    const { category, search, limit = 20 } = req.query;

    let query = `SELECT * FROM news WHERE 1=1`;
    const params = [];

    if (category && category !== 'all') {
      query += ` AND LOWER(category) = LOWER(?)`;
      params.push(category);
    }

    if (search) {
      query += ` AND (LOWER(title) LIKE LOWER(?) OR LOWER(summary) LIKE LOWER(?) OR LOWER(content) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    query += ` ORDER BY published_at DESC LIMIT ?`;
    params.push(parseInt(limit));

    const newsList = db.prepare(query).all(...params);
    res.json({ success: true, data: newsList });
  } catch (error) {
    console.error('getNews error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch college news.' });
  }
}

export function getNewsById(req, res) {
  try {
    const { id } = req.params;
    const item = db.prepare('SELECT * FROM news WHERE id = ?').get(id);

    if (!item) {
      return res.status(404).json({ success: false, message: 'News article not found.' });
    }

    res.json({ success: true, data: item });
  } catch (error) {
    console.error('getNewsById error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch news article.' });
  }
}
