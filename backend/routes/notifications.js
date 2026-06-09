const express = require('express');
const { query } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// POST /api/notifications/token
router.post('/token', authenticate, async (req, res, next) => {
  try {
    const { token, platform } = req.body;
    if (!token || !platform) return res.status(400).json({ error: 'token and platform required' });

    await query(
      'INSERT INTO push_tokens (user_id, token, platform) VALUES ($1, $2, $3) ON CONFLICT (token) DO UPDATE SET last_used_at = NOW()',
      [req.userId, token, platform]
    );
    res.json({ message: 'Token registered' });
  } catch (err) { next(err); }
});

// DELETE /api/notifications/token
router.delete('/token', authenticate, async (req, res, next) => {
  try {
    const { token } = req.body;
    await query('DELETE FROM push_tokens WHERE user_id = $1 AND token = $2', [req.userId, token]);
    res.json({ message: 'Token removed' });
  } catch (err) { next(err); }
});

// POST /api/notifications/reminders
router.post('/reminders', authenticate, async (req, res, next) => {
  try {
    const { match_id, match_time } = req.body;
    if (!match_id || !match_time) return res.status(400).json({ error: 'match_id and match_time required' });

    const result = await query(
      'INSERT INTO reminders (user_id, match_id, match_time) VALUES ($1, $2, $3) RETURNING *',
      [req.userId, match_id, match_time]
    );
    res.status(201).json({ reminder: result.rows[0] });
  } catch (err) { next(err); }
});

// GET /api/notifications/reminders
router.get('/reminders', authenticate, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT * FROM reminders WHERE user_id = $1 AND match_time > NOW() ORDER BY match_time ASC',
      [req.userId]
    );
    res.json({ reminders: result.rows });
  } catch (err) { next(err); }
});

module.exports = router;
