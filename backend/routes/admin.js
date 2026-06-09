const express = require('express');
const { query } = require('../db');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Admin-only middleware
function requireAdmin(req, res, next) {
  if (!req.userId) return res.status(401).json({ error: 'Unauthorized' });
  query('SELECT role FROM users WHERE id = $1', [req.userId])
    .then(result => {
      if (result.rows.length === 0 || result.rows[0].role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
      }
      next();
    })
    .catch(next);
}

router.use(authenticate);
router.use(requireAdmin);

// GET /api/admin/dashboard
router.get('/dashboard', async (req, res, next) => {
  try {
    const users = await query('SELECT COUNT(*) FROM users');
    const proUsers = await query("SELECT COUNT(*) FROM users WHERE subscription_tier = 'pro'");
    const todayLogins = await query("SELECT COUNT(*) FROM api_logs WHERE created_at > NOW() - INTERVAL '24 hours' AND endpoint = '/api/auth/login'");
    const totalRequests = await query("SELECT COUNT(*) FROM api_logs WHERE created_at > NOW() - INTERVAL '24 hours'");
    const revenue = await query("SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status = 'active'");
    const recentPayments = await query(`
      SELECT p.*, u.email, u.name 
      FROM payments p 
      JOIN users u ON p.user_id = u.id 
      ORDER BY p.created_at DESC 
      LIMIT 10
    `);

    res.json({
      stats: {
        totalUsers: parseInt(users.rows[0].count),
        proUsers: parseInt(proUsers.rows[0].count),
        todayLogins: parseInt(todayLogins.rows[0].count),
        todayRequests: parseInt(totalRequests.rows[0].count),
        totalRevenueCents: parseInt(revenue.rows[0].coalesce),
      },
      recentPayments: recentPayments.rows,
    });
  } catch (err) { next(err); }
});

// GET /api/admin/users
router.get('/users', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const where = search ? `WHERE email ILIKE $1 OR name ILIKE $1` : '';
    const params = search ? [`%${search}%`] : [];
    const countParams = search ? [`%${search}%`] : [];

    const countResult = await query(`SELECT COUNT(*) FROM users ${where}`, countParams);
    const usersResult = await query(`
      SELECT id, email, name, role, subscription_tier, subscription_expires_at, email_verified, created_at, updated_at
      FROM users ${where}
      ORDER BY created_at DESC
      LIMIT $${params.length + 1} OFFSET $${params.length + 2}
    `, [...params, limit, offset]);

    res.json({
      users: usersResult.rows,
      pagination: {
        page,
        limit,
        total: parseInt(countResult.rows[0].count),
        pages: Math.ceil(parseInt(countResult.rows[0].count) / limit),
      },
    });
  } catch (err) { next(err); }
});

// PATCH /api/admin/users/:id
router.patch('/users/:id', async (req, res, next) => {
  try {
    const { role, subscription_tier } = req.body;
    const result = await query(
      'UPDATE users SET role = COALESCE($1, role), subscription_tier = COALESCE($2, subscription_tier), updated_at = NOW() WHERE id = $3 RETURNING id, email, name, role, subscription_tier',
      [role, subscription_tier, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ user: result.rows[0] });
  } catch (err) { next(err); }
});

// GET /api/admin/api-logs
router.get('/api-logs', async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = Math.min(parseInt(req.query.limit) || 100, 500);
    const offset = (page - 1) * limit;

    const result = await query(`
      SELECT l.*, u.email 
      FROM api_logs l 
      LEFT JOIN users u ON l.user_id = u.id 
      ORDER BY l.created_at DESC 
      LIMIT $1 OFFSET $2
    `, [limit, offset]);

    const countResult = await query('SELECT COUNT(*) FROM api_logs');

    res.json({
      logs: result.rows,
      pagination: {
        page,
        limit,
        total: parseInt(countResult.rows[0].count),
      },
    });
  } catch (err) { next(err); }
});

// GET /api/admin/payments
router.get('/payments', async (req, res, next) => {
  try {
    const result = await query(`
      SELECT p.*, u.email, u.name 
      FROM payments p 
      JOIN users u ON p.user_id = u.id 
      ORDER BY p.created_at DESC 
      LIMIT 100
    `);
    res.json({ payments: result.rows });
  } catch (err) { next(err); }
});

module.exports = router;
