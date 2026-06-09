const redis = require('redis');
const config = require('./config');

let client = null;

async function connect() {
  if (client) return client;
  client = redis.createClient({ url: config.redis.url });
  client.on('error', (err) => console.error('Redis error:', err));
  await client.connect();
  console.log('Redis connected');
  return client;
}

async function get(key) {
  try {
    const c = await connect();
    return await c.get(key);
  } catch { return null; }
}

async function set(key, value, ttlSeconds = 300) {
  try {
    const c = await connect();
    await c.setEx(key, ttlSeconds, typeof value === 'string' ? value : JSON.stringify(value));
  } catch {}
}

async function del(key) {
  try {
    const c = await connect();
    await c.del(key);
  } catch {}
}

async function disconnect() {
  if (client) {
    await client.quit();
    client = null;
  }
}

module.exports = { connect, get, set, del, disconnect };
