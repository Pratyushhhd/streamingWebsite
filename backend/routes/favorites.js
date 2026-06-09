const express = require('express');
const { query } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// GET /api/favorites
router.get('/', authenticate, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT * FROM favorites WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json({ favorites: result.rows });
  } catch (err) { next(err); }
});

// POST /api/favorites
router.post('/', authenticate, async (req, res, next) => {
  try {
    const { match_id, home_team, away_team, league } = req.body;
    if (!match_id) return res.status(400).json({ error: 'match_id required' });

    const result = await query(
      'INSERT INTO favorites (user_id, match_id, home_team, away_team, league) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (user_id, match_id) DO NOTHING RETURNING *',
      [req.userId, match_id, home_team, away_team, league]
    );
    if (result.rows.length === 0) {
      return res.status(409).json({ error: 'Already in favorites' });
    }
    res.status(201).json({ favorite: result.rows[0] });
  } catch (err) { next(err); }
});

// DELETE /api/favorites/:match_id
router.delete('/:match_id', authenticate, async (req, res, next) => {
  try {
    await query('DELETE FROM favorites WHERE user_id = $1 AND match_id = $2', [req.userId, req.params.match_id]);
    res.json({ message: 'Removed from favorites' });
  } catch (err) { next(err); }
});

module.exports = router;
