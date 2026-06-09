const admin = require('firebase-admin');
const config = require('../config');
const { query } = require('../db');

let initialized = false;

function init() {
  if (initialized || !config.firebase.projectId) return;
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: config.firebase.projectId,
        privateKeyId: config.firebase.privateKeyId,
        privateKey: config.firebase.privateKey,
        clientEmail: config.firebase.clientEmail,
        clientId: config.firebase.clientId,
      }),
    });
    initialized = true;
    console.log('Firebase initialized');
  } catch (err) {
    console.error('Firebase init failed:', err.message);
  }
}

async function sendToUser(userId, title, body, data = {}) {
  init();
  if (!initialized) return;

  try {
    const result = await query('SELECT token FROM push_tokens WHERE user_id = $1', [userId]);
    const tokens = result.rows.map(r => r.token);
    if (tokens.length === 0) return;

    const message = {
      notification: { title, body },
      data: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
      tokens,
    };

    const response = await admin.messaging().sendEachForMulticast(message);
    console.log(`Push sent: ${response.successCount} success, ${response.failureCount} failed`);

    // Remove invalid tokens
    const invalidTokens = response.responses
      .map((resp, idx) => (!resp.success ? tokens[idx] : null))
      .filter(Boolean);

    for (const token of invalidTokens) {
      await query('DELETE FROM push_tokens WHERE token = $1', [token]);
    }
  } catch (err) {
    console.error('Push send failed:', err.message);
  }
}

async function broadcast(title, body, data = {}) {
  init();
  if (!initialized) return;

  try {
    const result = await query('SELECT DISTINCT token FROM push_tokens');
    const tokens = result.rows.map(r => r.token);
    if (tokens.length === 0) return;

    // Send in batches of 500 (Firebase limit)
    const batchSize = 500;
    for (let i = 0; i < tokens.length; i += batchSize) {
      const batch = tokens.slice(i, i + batchSize);
      const message = {
        notification: { title, body },
        data: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
        tokens: batch,
      };
      await admin.messaging().sendEachForMulticast(message);
    }
  } catch (err) {
    console.error('Broadcast failed:', err.message);
  }
}

module.exports = { init, sendToUser, broadcast };
