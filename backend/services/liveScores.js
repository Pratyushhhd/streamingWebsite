const WebSocket = require('ws');
const axios = require('axios');
const redis = require('../redis');
const push = require('./push');
const config = require('../config');

const LEAGUE_IDS = {
  'Premier League': '4328',
  'La Liga': '4335',
  'Bundesliga': '4331',
  'Serie A': '4332',
  'Ligue 1': '4334',
  'Champions League': '4480',
};

let wss = null;
let pollInterval = null;

function initWebSocket(server) {
  wss = new WebSocket.Server({ server, path: '/ws/live-scores' });

  wss.on('connection', (ws, req) => {
    console.log('WS client connected');
    ws.isAlive = true;

    ws.on('pong', () => { ws.isAlive = true; });
    ws.on('close', () => console.log('WS client disconnected'));
    ws.on('error', (err) => console.error('WS error:', err.message));

    // Send current cached scores immediately
    sendCurrentScores(ws);
  });

  // Heartbeat to detect dead connections
  const heartbeat = setInterval(() => {
    wss.clients.forEach((ws) => {
      if (!ws.isAlive) return ws.terminate();
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on('close', () => clearInterval(heartbeat));

  // Start polling
  startPolling();
}

async function fetchLiveScores() {
  const date = new Date().toISOString().split('T')[0];
  const requests = Object.entries(LEAGUE_IDS).map(async ([name, id]) => {
    try {
      const cacheKey = `sports:eventsday:${date}:${id}`;
      const cached = await redis.get(cacheKey);
      if (cached) return { name, events: JSON.parse(cached).events || [] };

      const res = await axios.get(`${config.sportsApi.url}/eventsday.php?d=${date}&l=${id}`, { timeout: 8000 });
      await redis.set(cacheKey, res.data, 30);
      return { name, events: res.data?.events || [] };
    } catch {
      return { name, events: [] };
    }
  });

  const results = await Promise.all(requests);
  return results.flatMap(r =>
    r.events.map(e => ({
      id: e.idEvent,
      home: e.strHomeTeam,
      away: e.strAwayTeam,
      homeScore: e.intHomeScore,
      awayScore: e.intAwayScore,
      league: r.name,
      status: e.strStatus,
      time: e.strTime,
      minute: calculateMinute(e.dateEvent, e.strTime, e.strStatus),
      venue: e.strVenue,
    }))
  );
}

function calculateMinute(date, time, status) {
  if (!status || status.toLowerCase().includes('finished')) return 'FT';
  if (!date || !time) return '-';
  const kickoff = new Date(`${date}T${time}`);
  const diff = Math.floor((Date.now() - kickoff) / 60000);
  if (diff < 0) return time?.substring(0, 5) || '-';
  return Math.min(diff, 90) + "'";
}

async function sendCurrentScores(ws) {
  try {
    const scores = await fetchLiveScores();
    ws.send(JSON.stringify({ type: 'scores', data: scores, timestamp: Date.now() }));
  } catch (err) {
    ws.send(JSON.stringify({ type: 'error', message: 'Failed to fetch scores' }));
  }
}

function broadcastScores(scores) {
  if (!wss) return;
  const message = JSON.stringify({ type: 'scores', data: scores, timestamp: Date.now() });
  wss.clients.forEach((ws) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(message);
    }
  });
}

function startPolling() {
  if (pollInterval) clearInterval(pollInterval);

  // Poll every 30 seconds for live scores
  pollInterval = setInterval(async () => {
    try {
      const scores = await fetchLiveScores();
      broadcastScores(scores);

      // Check for goal events and send push notifications
      await checkGoalEvents(scores);
    } catch (err) {
      console.error('Polling error:', err.message);
    }
  }, 30000);
}

let previousScores = {};

async function checkGoalEvents(scores) {
  for (const match of scores) {
    const prev = previousScores[match.id];
    if (!prev) continue;

    const homeChanged = match.homeScore !== null && prev.homeScore !== null && match.homeScore !== prev.homeScore;
    const awayChanged = match.awayScore !== null && prev.awayScore !== null && match.awayScore !== prev.awayScore;

    if (homeChanged || awayChanged) {
      const scorer = homeChanged ? match.home : match.away;
      const title = `GOAL! ${match.home} ${match.homeScore} - ${match.awayScore} ${match.away}`;
      const body = `${scorer} scored in ${match.league}`;

      // Broadcast to all users for now (in production, filter by favorites)
      push.broadcast(title, body, { matchId: match.id, league: match.league });
    }
  }

  // Update cache
  previousScores = Object.fromEntries(scores.map(m => [m.id, { homeScore: m.homeScore, awayScore: m.awayScore }]));
}

function stop() {
  if (pollInterval) clearInterval(pollInterval);
  if (wss) wss.close();
}

module.exports = { initWebSocket, stop };
