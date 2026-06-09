// GoalStream API Client
// Connects the frontend to the backend server

const API_BASE = window.location.hostname === 'localhost' 
  ? 'http://localhost:3000/api' 
  : 'https://api.goalstream.app/api'; // Change to your production API

const WS_BASE = window.location.hostname === 'localhost'
  ? 'ws://localhost:3000/ws/live-scores'
  : 'wss://api.goalstream.app/ws/live-scores';

let ws = null;
let wsReconnectInterval = null;
let authTokens = JSON.parse(localStorage.getItem('gs_auth') || 'null');

// ===================== AUTH =====================
async function apiRequest(method, path, body = null, auth = true) {
  const url = `${API_BASE}${path}`;
  const headers = { 'Content-Type': 'application/json' };
  if (auth && authTokens?.accessToken) {
    headers['Authorization'] = `Bearer ${authTokens.accessToken}`;
  }

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null,
    });

    if (res.status === 401 && authTokens?.refreshToken) {
      // Try refreshing token
      const refreshed = await refreshToken();
      if (refreshed) return apiRequest(method, path, body, auth);
      else logout();
    }

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error('API error:', err.message);
    throw err;
  }
}

async function refreshToken() {
  try {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: authTokens.refreshToken }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    authTokens = data.tokens;
    localStorage.setItem('gs_auth', JSON.stringify(authTokens));
    return true;
  } catch {
    return false;
  }
}

async function register(email, password, name) {
  const data = await apiRequest('POST', '/auth/register', { email, password, name }, false);
  authTokens = data.tokens;
  localStorage.setItem('gs_auth', JSON.stringify(authTokens));
  return data.user;
}

async function login(email, password) {
  const data = await apiRequest('POST', '/auth/login', { email, password }, false);
  authTokens = data.tokens;
  localStorage.setItem('gs_auth', JSON.stringify(authTokens));
  return data.user;
}

async function logout() {
  try { await apiRequest('POST', '/auth/logout'); } catch {}
  authTokens = null;
  localStorage.removeItem('gs_auth');
  window.location.reload();
}

async function getMe() {
  return await apiRequest('GET', '/auth/me');
}

async function updateProfile(updates) {
  return await apiRequest('PATCH', '/auth/me', updates);
}

async function updatePreferences(prefs) {
  return await apiRequest('PATCH', '/auth/preferences', prefs);
}

// ===================== FAVORITES (cloud) =====================
async function loadCloudFavorites() {
  const data = await apiRequest('GET', '/favorites');
  return data.favorites.map(f => f.match_id);
}

async function addCloudFavorite(match) {
  await apiRequest('POST', '/favorites', {
    match_id: match.id,
    home_team: match.home,
    away_team: match.away,
    league: match.league,
  });
}

async function removeCloudFavorite(matchId) {
  await apiRequest('DELETE', `/favorites/${matchId}`);
}

// ===================== SPORTS API (via backend proxy) =====================
async function fetchMatches() {
  return await apiRequest('GET', '/sports/matches/today', null, false);
}

async function fetchStandings(league) {
  return await apiRequest('GET', `/sports/standings/${encodeURIComponent(league)}`, null, false);
}

async function fetchLeagues() {
  return await apiRequest('GET', '/sports/leagues', null, false);
}

// ===================== WEBSOCKET LIVE SCORES =====================
function connectLiveScores(onMessage) {
  if (ws) ws.close();

  ws = new WebSocket(WS_BASE);

  ws.onopen = () => {
    console.log('Live scores connected');
    clearInterval(wsReconnectInterval);
  };

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      if (msg.type === 'scores') onMessage(msg.data);
    } catch {}
  };

  ws.onclose = () => {
    console.log('Live scores disconnected, reconnecting...');
    wsReconnectInterval = setInterval(() => connectLiveScores(onMessage), 5000);
  };

  ws.onerror = (err) => {
    console.error('WS error:', err);
  };
}

function disconnectLiveScores() {
  if (ws) { ws.close(); ws = null; }
  clearInterval(wsReconnectInterval);
}

// ===================== PUSH NOTIFICATIONS =====================
async function registerPushToken(token, platform = 'web') {
  return await apiRequest('POST', '/notifications/token', { token, platform });
}

async function setReminder(matchId, matchTime) {
  return await apiRequest('POST', '/notifications/reminders', { match_id: matchId, match_time: matchTime });
}

// ===================== INIT =====================
async function initAuth() {
  if (!authTokens) return null;
  try {
    const data = await getMe();
    return data.user;
  } catch {
    logout();
    return null;
  }
}

// Expose to global for the existing frontend code
window.GoalStreamAPI = {
  register, login, logout, getMe, updateProfile, updatePreferences,
  loadCloudFavorites, addCloudFavorite, removeCloudFavorite,
  fetchMatches, fetchStandings, fetchLeagues,
  connectLiveScores, disconnectLiveScores,
  registerPushToken, setReminder,
  initAuth,
};
