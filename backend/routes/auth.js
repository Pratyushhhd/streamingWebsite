const express = require('express');
const bcrypt = require('bcryptjs');
const Joi = require('joi');
const { v4: uuidv4 } = require('uuid');
const { query, transaction } = require('../db');
const { generateTokens, authenticate } = require('../middleware/auth');
const email = require('../services/email');

const router = express.Router();

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  name: Joi.string().min(2).max(100).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email: userEmail, password, name } = value;
    const hash = await bcrypt.hash(password, 12);

    const result = await query(
      'INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) RETURNING id, email, name, role, subscription_tier, created_at',
      [userEmail, hash, name]
    );

    const user = result.rows[0];
    const tokens = generateTokens(user.id);

    await query(
      'INSERT INTO refresh_tokens (user_id, token_hash, device_info, ip_address, expires_at) VALUES ($1, $2, $3, $4, NOW() + INTERVAL "7 days")',
      [user.id, tokens.refreshToken, req.headers['user-agent'], req.ip]
    );

    await query('INSERT INTO user_preferences (user_id) VALUES ($1) ON CONFLICT DO NOTHING', [user.id]);

    // Send welcome email (non-blocking)
    email.sendWelcome(userEmail, name).catch(() => {});

    res.status(201).json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role, subscription_tier: user.subscription_tier },
      tokens,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email: userEmail, password } = value;
    const result = await query('SELECT * FROM users WHERE email = $1', [userEmail]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = result.rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const tokens = generateTokens(user.id);
    await query(
      'INSERT INTO refresh_tokens (user_id, token_hash, device_info, ip_address, expires_at) VALUES ($1, $2, $3, $4, NOW() + INTERVAL "7 days")',
      [user.id, tokens.refreshToken, req.headers['user-agent'], req.ip]
    );

    res.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role, subscription_tier: user.subscription_tier, avatar_url: user.avatar_url },
      tokens,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/refresh
router.post('/refresh', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token required' });

    const tokenResult = await query(
      'SELECT * FROM refresh_tokens WHERE token_hash = $1 AND revoked_at IS NULL AND expires_at > NOW()',
      [refreshToken]
    );
    if (tokenResult.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    const jwt = require('jsonwebtoken');
    const config = require('../config');
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, config.jwt.refreshSecret);
    } catch {
      return res.status(401).json({ error: 'Invalid refresh token' });
    }

    await query('UPDATE refresh_tokens SET revoked_at = NOW() WHERE token_hash = $1', [refreshToken]);

    const tokens = generateTokens(decoded.userId);
    await query(
      'INSERT INTO refresh_tokens (user_id, token_hash, device_info, ip_address, expires_at) VALUES ($1, $2, $3, $4, NOW() + INTERVAL "7 days")',
      [decoded.userId, tokens.refreshToken, req.headers['user-agent'], req.ip]
    );

    res.json({ tokens });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/logout
router.post('/logout', authenticate, async (req, res, next) => {
  try {
    await query('UPDATE refresh_tokens SET revoked_at = NOW() WHERE user_id = $1', [req.userId]);
    res.json({ message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email: userEmail } = req.body;
    if (!userEmail) return res.status(400).json({ error: 'Email required' });

    const result = await query('SELECT id, name FROM users WHERE email = $1', [userEmail]);
    if (result.rows.length === 0) {
      // Don't reveal if email exists
      return res.json({ message: 'If an account exists, a reset email has been sent' });
    }

    const user = result.rows[0];
    const token = uuidv4();
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await query(
      'UPDATE users SET password_reset_token = $1, password_reset_expires = $2 WHERE id = $3',
      [token, expires, user.id]
    );

    email.sendPasswordReset(userEmail, user.name, token).catch(() => {});

    res.json({ message: 'If an account exists, a reset email has been sent' });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', async (req, res, next) => {
  try {
    const { token, password } = req.body;
    if (!token || !password) return res.status(400).json({ error: 'Token and password required' });
    if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' });

    const result = await query(
      'SELECT id FROM users WHERE password_reset_token = $1 AND password_reset_expires > NOW()',
      [token]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Invalid or expired token' });
    }

    const hash = await bcrypt.hash(password, 12);
    await query(
      'UPDATE users SET password_hash = $1, password_reset_token = NULL, password_reset_expires = NULL, updated_at = NOW() WHERE id = $2',
      [hash, result.rows[0].id]
    );

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get('/me', authenticate, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT id, email, name, avatar_url, role, subscription_tier, subscription_expires_at, email_verified, created_at FROM users WHERE id = $1',
      [req.userId]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });

    const prefResult = await query('SELECT * FROM user_preferences WHERE user_id = $1', [req.userId]);

    res.json({
      user: result.rows[0],
      preferences: prefResult.rows[0] || null,
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/auth/me
router.patch('/me', authenticate, async (req, res, next) => {
  try {
    const { name, avatar_url } = req.body;
    const result = await query(
      'UPDATE users SET name = COALESCE($1, name), avatar_url = COALESCE($2, avatar_url), updated_at = NOW() WHERE id = $3 RETURNING id, email, name, avatar_url',
      [name, avatar_url, req.userId]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/auth/preferences
router.patch('/preferences', authenticate, async (req, res, next) => {
  try {
    const updates = req.body;
    const allowed = ['match_alerts', 'goal_alerts', 'transfer_news', 'highlight_releases', 'autoplay', 'hd_quality', 'default_language'];
    const fields = [];
    const values = [];
    let idx = 1;

    for (const [key, val] of Object.entries(updates)) {
      if (allowed.includes(key)) {
        fields.push(`${key} = $${idx}`);
        values.push(val);
        idx++;
      }
    }

    if (fields.length === 0) return res.status(400).json({ error: 'No valid fields to update' });

    values.push(req.userId);
    const result = await query(
      `INSERT INTO user_preferences (user_id, ${allowed.join(', ')}) VALUES ($${idx}, ${allowed.map((_, i) => `$${i + idx + 1}`).join(', ')}) ON CONFLICT (user_id) DO UPDATE SET ${fields.join(', ')}, updated_at = NOW() RETURNING *`,
      [req.userId, ...allowed.map(k => updates[k] ?? null), ...values.slice(0, -1)]
    );

    res.json({ preferences: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
