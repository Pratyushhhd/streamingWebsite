const jwt = require('jsonwebtoken');
const config = require('../config');

function generateTokens(userId) {
  const accessToken = jwt.sign({ userId, type: 'access' }, config.jwt.secret, {
    expiresIn: config.jwt.accessExpiry,
  });
  const refreshToken = jwt.sign({ userId, type: 'refresh' }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpiry,
  });
  return { accessToken, refreshToken };
}

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access token required' });
  }
  try {
    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, config.jwt.secret, { clockTolerance: 30 });
    if (decoded.type !== 'access') throw new Error('Invalid token type');
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    try {
      const token = authHeader.substring(7);
      const decoded = jwt.verify(token, config.jwt.secret, { clockTolerance: 30 });
      if (decoded.type === 'access') req.userId = decoded.userId;
    } catch {}
  }
  next();
}

module.exports = { generateTokens, authenticate, optionalAuth };
