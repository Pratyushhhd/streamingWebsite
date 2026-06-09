const { query } = require('../db');

function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', async () => {
    const duration = Date.now() - start;
    try {
      await query(
        'INSERT INTO api_logs (endpoint, method, ip_address, user_id, response_time_ms, status_code) VALUES ($1, $2, $3, $4, $5, $6)',
        [req.path, req.method, req.ip, req.userId || null, duration, res.statusCode]
      );
    } catch {}
  });
  next();
}

module.exports = { requestLogger };
