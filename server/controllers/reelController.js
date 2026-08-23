import { db } from '../config/db.js';

export function getReels(req, res) {
  try {
    const reels = db.prepare(`
      SELECT r.*,
             u.name as creator_name, u.avatar as creator_avatar, u.branch as creator_branch, u.year as creator_year
      FROM reels r
      JOIN users u ON r.user_id = u.id
      ORDER BY r.created_at DESC
    `).all();

    res.json({ success: true, data: reels });
  } catch (error) {
    console.error('getReels error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch campus reels.' });
  }
}

export function toggleReelLike(req, res) {
  try {
    const { id } = req.params;
    const reel = db.prepare('SELECT id, likes_count FROM reels WHERE id = ?').get(id);

    if (!reel) {
      return res.status(404).json({ success: false, message: 'Reel not found.' });
    }

    const newCount = reel.likes_count + 1;
    db.prepare('UPDATE reels SET likes_count = ? WHERE id = ?').run([newCount, id]);

    res.json({ success: true, data: { likes_count: newCount } });
  } catch (error) {
    console.error('toggleReelLike error:', error);
    res.status(500).json({ success: false, message: 'Failed to like reel.' });
  }
}
