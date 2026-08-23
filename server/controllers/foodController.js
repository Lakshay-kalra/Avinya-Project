import { db } from '../config/db.js';

export function getFoodVenues(req, res) {
  try {
    const { category, search } = req.query;

    let query = `SELECT * FROM food_venues WHERE 1=1`;
    const params = [];

    if (category && category !== 'all') {
      query += ` AND LOWER(category) LIKE LOWER(?)`;
      params.push(`%${category}%`);
    }

    if (search) {
      query += ` AND (LOWER(name) LIKE LOWER(?) OR LOWER(popular_dishes) LIKE LOWER(?) OR LOWER(location) LIKE LOWER(?))`;
      const s = `%${search}%`;
      params.push(s, s, s);
    }

    query += ` ORDER BY rating DESC`;

    const venues = db.prepare(query).all(...params).map(v => ({
      ...v,
      popular_dishes: JSON.parse(v.popular_dishes || '[]')
    }));

    res.json({ success: true, data: venues });
  } catch (error) {
    console.error('getFoodVenues error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch food spots.' });
  }
}
