// ===================== CONFIG =====================
const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3';
const CACHE_TTL = 5 * 60 * 1000;
const MAX_TOASTS = 5;

const LEAGUE_IDS = {
  'Premier League':   '4328',
  'La Liga':          '4335',
  'Bundesliga':       '4331',
  'Serie A':          '4332',
  'Ligue 1':          '4334',
  'Champions League': '4480',
};

const TEAM_LOGOS = {
  'Chelsea':             'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
  'Liverpool':           'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
  'Arsenal':             'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
  'Manchester City':     'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
  'Manchester United':   'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
  'Tottenham Hotspur':   'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',
  'Real Madrid':         'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
  'Barcelona':           'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
  'Bayern Munich':       'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg',
  'Borussia Dortmund':   'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',
  'Paris Saint-Germain': 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg',
  'Juventus':            'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_icon_%28black%29.svg',
  'AC Milan':            'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg',
  'Inter Milan':         'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg',
  'Napoli':              'https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Napoli_Badge.svg',
  'Newcastle United':    'https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg',
  'Aston Villa':         'https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg',
  'Brighton':            'https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg',
  'West Ham':            'https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg',
  'Atletico Madrid':     'https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg',
  'Sevilla':             'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg',
  'Marseille':           'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_Marseille_logo.svg',
  'Lyon':                'https://upload.wikimedia.org/wikipedia/en/e/e9/Olympique_Lyonnais_%28logo%29.svg',
  'Monaco':              'https://upload.wikimedia.org/wikipedia/en/e/ea/AS_Monaco_FC.svg',
};

const LEAGUE_LOGOS = {
  'Premier League':   'https://upload.wikimedia.org/wikipedia/en/f/fd/Premier_League_Logo.svg',
  'La Liga':          'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/LaLiga_Santander_logo_%282023%29.svg/320px-LaLiga_Santander_logo_%282023%29.svg.png',
  'Champions League': 'https://upload.wikimedia.org/wikipedia/en/b/bf/UEFA_Champions_League_logo_2.svg',
  'Bundesliga':       'https://upload.wikimedia.org/wikipedia/en/d/df/Bundesliga_logo_%282017%29.svg',
  'Serie A':          'https://upload.wikimedia.org/wikipedia/commons/e/e9/Serie_A_logo_2022.svg',
  'Ligue 1':          'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ligue1_logo_2024.svg/320px-Ligue1_logo_2024.svg.png',
};

const LEAGUES_META = [
  { name:'Premier League',   country:'England', color1:'#38003c', color2:'#00ff85' },
  { name:'La Liga',          country:'Spain',   color1:'#ff6b00', color2:'#c60b1e' },
  { name:'Champions League', country:'Europe',  color1:'#071d3c', color2:'#1a5dc8' },
  { name:'Bundesliga',       country:'Germany', color1:'#d20515', color2:'#1a1a1a' },
  { name:'Serie A',          country:'Italy',   color1:'#024494', color2:'#007f3d' },
  { name:'Ligue 1',          country:'France',  color1:'#091c3e', color2:'#e6c220' },
];

const DEMO_MATCHES = [
  { id:1,  home:'Chelsea',      away:'Liverpool',   homeScore:1, awayScore:1, league:'Premier League',   status:'live',     time:"67'",   venue:'Stamford Bridge',   homeLogo:'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',  awayLogo:'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',  homeBg:'#034694', awayBg:'#c8102e' },
  { id:2,  home:'Arsenal',      away:'Man City',    homeScore:2, awayScore:1, league:'Premier League',   status:'live',     time:"78'",   venue:'Emirates Stadium',  homeLogo:'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',  awayLogo:'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg', homeBg:'#EF0107', awayBg:'#6CABDD' },
  { id:3,  home:'Real Madrid',  away:'Barcelona',   homeScore:2, awayScore:2, league:'La Liga',          status:'live',     time:"55'",   venue:'Santiago Bernabéu', homeLogo:'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg', homeBg:'#FEBE10', awayBg:'#A50044' },
  { id:4,  home:'Bayern Munich',away:'Dortmund',    homeScore:0, awayScore:0, league:'Bundesliga',       status:'upcoming', time:"20:45", venue:'Allianz Arena',     homeLogo:'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg', homeBg:'#DC052D', awayBg:'#FDE100' },
  { id:5,  home:'PSG',          away:'Marseille',   homeScore:3, awayScore:1, league:'Ligue 1',          status:'finished', time:"FT",    venue:'Parc des Princes',  homeLogo:'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg', awayLogo:'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_Marseille_logo.svg', homeBg:'#004170', awayBg:'#009AC7' },
  { id:6,  home:'Juventus',     away:'AC Milan',    homeScore:1, awayScore:0, league:'Serie A',          status:'finished', time:"FT",    venue:'Allianz Stadium',   homeLogo:'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_icon_%28black%29.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg', homeBg:'#000000', awayBg:'#BC0021' },
  { id:7,  home:'Inter Milan',  away:'Napoli',      homeScore:0, awayScore:0, league:'Serie A',          status:'upcoming', time:"21:00", venue:'San Siro',          homeLogo:'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Napoli_Badge.svg', homeBg:'#010E80', awayBg:'#12A0C3' },
  { id:8,  home:'Man United',   away:'Tottenham',   homeScore:0, awayScore:0, league:'Premier League',   status:'upcoming', time:"19:30", venue:'Old Trafford',      homeLogo:'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg', homeBg:'#DA291C', awayBg:'#132257' },
  { id:9,  home:'Man City',     away:'Brighton',    homeScore:3, awayScore:1, league:'Champions League', status:'live',     time:"82'",   venue:'Etihad Stadium',    homeLogo:'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg', awayLogo:'https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg', homeBg:'#6CABDD', awayBg:'#0057B8' },
];

const DEMO_STANDINGS = {
  "Premier League": [
    { pos:1, team:"Arsenal",      logo:"https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",      played:22, w:16, d:4, l:2,  gf:52, ga:20, gd:32,  pts:52, form:["W","W","W","D","W"] },
    { pos:2, team:"Man City",     logo:"https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg", played:22, w:15, d:4, l:3,  gf:49, ga:23, gd:26,  pts:49, form:["W","W","D","W","W"] },
    { pos:3, team:"Liverpool",    logo:"https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",    played:22, w:14, d:5, l:3,  gf:47, ga:25, gd:22,  pts:47, form:["D","W","W","W","D"] },
    { pos:4, team:"Chelsea",      logo:"https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",      played:22, w:13, d:3, l:6,  gf:40, ga:30, gd:10,  pts:42, form:["L","W","W","D","W"] },
    { pos:5, team:"Tottenham",    logo:"https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg",played:22, w:11, d:5, l:6,  gf:38, ga:33, gd:5,   pts:38, form:["W","D","L","W","W"] },
    { pos:6, team:"Newcastle",    logo:"https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg",played:22, w:10, d:5, l:7,  gf:35, ga:30, gd:5,   pts:35, form:["W","L","W","W","D"] },
    { pos:7, team:"Man United",   logo:"https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg",played:22, w:9,  d:4, l:9,  gf:28, ga:35, gd:-7,  pts:31, form:["L","D","W","L","W"] },
    { pos:8, team:"Aston Villa",  logo:"https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg",played:22, w:8,  d:6, l:8,  gf:33, ga:34, gd:-1,  pts:30, form:["D","W","D","L","W"] },
    { pos:9, team:"Brighton",     logo:"https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg",played:22, w:8,  d:5, l:9,  gf:32, ga:35, gd:-3,  pts:29, form:["L","W","D","W","L"] },
    { pos:10,team:"West Ham",     logo:"https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg",played:22, w:7,  d:5, l:10, gf:28, ga:38, gd:-10, pts:26, form:["L","L","W","D","L"] },
  ],
};

const HIGHLIGHTS = [
  { id:1,  title:'PSG 5-0 Inter Milan | Champions League Final 2025 Highlights',  league:'Champions League', time:'2 days ago',   duration:'10:12', ytId:'7RA3UXERR10', filter:'Champions League', img:'https://images.unsplash.com/photo-1617747609009-6f2e57ca5093?w=400&h=225&fit=crop' },
  { id:2,  title:'Arsenal vs PSG 0-1 | Champions League Semi Final Highlights',   league:'Champions League', time:'1 week ago',   duration:'08:45', ytId:'TKF3qXqrGhs', filter:'Champions League', img:'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a4?w=400&h=225&fit=crop' },
  { id:3,  title:'Barcelona vs Real Madrid 4-3 | El Clasico Highlights 2025',     league:'La Liga',          time:'2 weeks ago',  duration:'09:22', ytId:'G_vBKQBB3ZQ', filter:'La Liga',          img:'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=225&fit=crop' },
  { id:4,  title:'Arsenal vs Man City 2-1 | Premier League Highlights',           league:'Premier League',   time:'3 weeks ago',  duration:'06:18', ytId:'sNMEW5D2oSc', filter:'Premier League',   img:'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop' },
  { id:5,  title:'Bayern Munich vs Dortmund 3-2 | Bundesliga Highlights',         league:'Bundesliga',       time:'1 month ago',  duration:'07:33', ytId:'Tq7IKDMakyc', filter:'This Week',        img:'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?w=400&h=225&fit=crop' },
  { id:6,  title:'Liverpool vs Chelsea 2-1 | Premier League Highlights',          league:'Premier League',   time:'2 weeks ago',  duration:'05:44', ytId:'G_vBKQBB3ZQ', filter:'Premier League',   img:'https://images.unsplash.com/photo-1551280857-2b9bbe52acf4?w=400&h=225&fit=crop' },
  { id:7,  title:'Inter Milan vs Napoli 2-0 | Serie A Highlights',                league:'Serie A',          time:'3 weeks ago',  duration:'06:02', ytId:'sNMEW5D2oSc', filter:'This Week',        img:'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=225&fit=crop' },
  { id:8,  title:'PSG vs Marseille 3-1 | Ligue 1 Highlights',                    league:'Ligue 1',          time:'1 month ago',  duration:'05:17', ytId:'Tq7IKDMakyc', filter:'Today',            img:'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=225&fit=crop' },
  { id:9,  title:'Man City vs Real Madrid | Champions League Highlights',          league:'Champions League', time:'2 weeks ago',  duration:'09:55', ytId:'7RA3UXERR10', filter:'Champions League', img:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=225&fit=crop' },
  { id:10, title:'Atletico Madrid vs Barcelona 1-2 | La Liga Highlights',         league:'La Liga',          time:'1 week ago',   duration:'07:11', ytId:'TKF3qXqrGhs', filter:'La Liga',          img:'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=400&h=225&fit=crop' },
];

const NEWS = [
  { id:1, title:"Manchester United in Shock Move for Mbappe", desc:"Reports emerge that Man United are preparing a massive bid for the PSG star.", tag:"Transfer", time:"2 hours ago", img:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=350&fit=crop", featured:true },
  { id:2, title:"Haaland Returns to Training Ahead of Derby", desc:"The Norwegian striker is set to return after a three-match absence.", tag:"Injury", time:"4 hours ago", img:"https://images.unsplash.com/photo-1489944440615-453fc2b6a9a4?w=400&h=250&fit=crop", featured:false },
  { id:3, title:"Arsenal's Title Rivals: Who Can Stop the Gunners?", desc:"Can Arsenal maintain their lead over Manchester City?", tag:"Analysis", time:"6 hours ago", img:"https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=250&fit=crop", featured:false },
  { id:4, title:"PSG Secure Late Winner in Ligue 1 Thriller", desc:"Paris Saint-Germain came from behind to beat Marseille 3-1.", tag:"Match", time:"5 hours ago", img:"https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=250&fit=crop", featured:false },
  { id:5, title:"Real Madrid & Barca Share El Clasico Spoils", desc:"A pulsating El Clasico ended 2-2 at the Bernabeu.", tag:"Match", time:"8 hours ago", img:"https://images.unsplash.com/photo-1522778119026-d647f0565c6a?w=400&h=250&fit=crop", featured:false },
  { id:6, title:"Bayern Munich Sign Premier League Star for €80m", desc:"Der Rekordmeister bolster their midfield ahead of UCL push.", tag:"Transfer", time:"1 hour ago", img:"https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=250&fit=crop", featured:false },
  { id:7, title:"Champions League Quarter-Final Draw: Full Breakdown", desc:"Analysis of the UCL quarter-final draw.", tag:"Analysis", time:"3 hours ago", img:"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=250&fit=crop", featured:false },
  { id:8, title:"Salah Injury Scare After Liverpool Draw at Chelsea", desc:"Mo Salah substituted amid concerns over a hamstring problem.", tag:"Injury", time:"2 hours ago", img:"https://images.unsplash.com/photo-1551280857-2b9bbe52acf4?w=400&h=250&fit=crop", featured:false },
];

// ===================== STATE =====================
let favorites       = JSON.parse(localStorage.getItem('gs_favorites') || '[]').map(String);
let currentPage     = 'live';
let liveMatches     = [];
let standingsCache  = {};
let autoRefreshInterval = null;
let searchTimeout   = null;
let activeFetchControllers = [];

// ===================== UTILS =====================
function toNum(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return isNaN(n) ? null : n;
}

function normalizeId(id) {
  return String(id);
}

function todayDate() {
  return new Date().toISOString().split('T')[0];
}

function teamAvatar(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent((name||'?').substring(0,3).toUpperCase())}&background=1a221a&color=fff&bold=true&size=36`;
}

function getTeamLogo(name, apiUrl) {
  if (apiUrl) return apiUrl;
  return TEAM_LOGOS[name] || teamAvatar(name);
}

// ===================== CACHE =====================
function cacheGet(key) {
  try {
    const raw = localStorage.getItem('gs_' + key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts > CACHE_TTL) { localStorage.removeItem('gs_' + key); return null; }
    return data;
  } catch { return null; }
}

function cacheSet(key, data) {
  try { localStorage.setItem('gs_' + key, JSON.stringify({ data, ts: Date.now() })); } catch {}
}

// ===================== API =====================
async function apiFetch(path, retries = 2) {
  const cached = cacheGet(path);
  if (cached) return cached;

  for (let i = 0; i <= retries; i++) {
    try {
      const controller = new AbortController();
      activeFetchControllers.push(controller);
      const timeout = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(BASE_URL + path, { signal: controller.signal });
      clearTimeout(timeout);
      activeFetchControllers = activeFetchControllers.filter(c => c !== controller);

      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      cacheSet(path, json);
      return json;
    } catch (err) {
      if (err.name === 'AbortError') console.warn('Request aborted:', path);
      if (i === retries) {
        console.warn('API error after retries:', err.message);
        return null;
      }
      await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
    }
  }
  return null;
}

function abortPendingFetches() {
  activeFetchControllers.forEach(c => c.abort());
  activeFetchControllers = [];
}

// ===================== DATA TRANSFORM =====================
function eventToMatch(e) {
  const dateStr  = e.dateEvent + 'T' + (e.strTime || '00:00:00');
  const kickoff  = new Date(dateStr);
  const now      = new Date();
  const diffMin  = (now - kickoff) / 60000;

  const homeScore = toNum(e.intHomeScore);
  const awayScore = toNum(e.intAwayScore);
  const statusStr = (e.strStatus || '').toLowerCase();

  let status, time;
  if (statusStr.includes('finished') || statusStr === 'ft' || statusStr === 'aet' || statusStr === 'pen' || (homeScore !== null && diffMin > 120)) {
    status = 'finished';
    time = 'FT';
  } else if (statusStr.includes('not started') || (homeScore === null && diffMin < -5)) {
    status = 'upcoming';
    time = kickoff.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  } else if (homeScore !== null || diffMin >= -5) {
    status = 'live';
    time = Math.min(Math.floor(Math.max(diffMin, 0)), 90) + "'";
  } else {
    status = 'upcoming';
    time = kickoff.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  const home = e.strHomeTeam;
  const away = e.strAwayTeam;

  return {
    id:        normalizeId(e.idEvent),
    home,
    away,
    homeScore: homeScore ?? 0,
    awayScore: awayScore ?? 0,
    homeLogo:  e.strHomeTeamBadge || getTeamLogo(home),
    awayLogo:  e.strAwayTeamBadge || getTeamLogo(away),
    league:    e.strLeague,
    leagueLogo: LEAGUE_LOGOS[e.strLeague] || '',
    status,
    time,
    venue:     e.strVenue || 'TBC',
    homeBg:    '#1a1a1a',
    awayBg:    '#1a1a1a',
  };
}

// ===================== LOADING =====================
function gridLoading(id, n = 3) {
  const g = document.getElementById(id);
  if (!g) return;
  g.innerHTML = Array.from({length:n}, () => `
    <div class="skeleton-card">
      <div class="skeleton-line short"></div>
      <div class="skeleton-teams">
        <div class="skeleton-circle"></div>
        <div class="skeleton-score-box"></div>
        <div class="skeleton-circle"></div>
      </div>
      <div class="skeleton-line long" style="margin-top:10px"></div>
    </div>`).join('');
}

// ===================== NAVIGATION =====================
function navigate(page, opts = {}) {
  currentPage = page;
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link, .mobile-nav a').forEach(a => a.classList.remove('active'));
  const sec = document.getElementById('page-' + page);
  if (sec) sec.classList.add('active');
  document.querySelectorAll('[data-page="' + page + '"]').forEach(el => el.classList.add('active'));
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!opts.skipFetch) {
    if (page === 'live') loadTodayMatches();
  }
  if (page === 'favorites') renderFavorites();
  if (page === 'standings') loadStandings('Premier League');
  if (page === 'highlights') renderHighlights();
  if (page === 'news') renderNews('all');
  if (page === 'leagues') renderLeagues();
  if (page === 'profile') { /* static */ }
}

// ===================== MATCHES =====================
async function loadTodayMatches() {
  gridLoading('matchesGrid', 3);
  gridLoading('liveScoreGrid', 2);

  const date = todayDate();
  const requests = Object.entries(LEAGUE_IDS).map(([name, id]) =>
    apiFetch(`/eventsday.php?d=${date}&l=${id}`).then(d => ({ name, events: d?.events || [] }))
  );

  const results = await Promise.all(requests);
  const allMatches = results.flatMap(r =>
    r.events.map(e => ({ ...eventToMatch(e), league: r.name }))
  );

  if (allMatches.length === 0) {
    const fallbackRequests = Object.entries(LEAGUE_IDS).map(([name, id]) =>
      apiFetch(`/eventspastleague.php?id=${id}`).then(d => ({ name, events: (d?.events || []).slice(0,2) }))
    );
    const fallback = await Promise.all(fallbackRequests);
    const fallbackMatches = fallback.flatMap(r =>
      r.events.map(e => ({ ...eventToMatch(e), league: r.name, status:'finished', time:'FT' }))
    );

    if (fallbackMatches.length > 0) {
      liveMatches = fallbackMatches;
      showToast('No matches today — showing recent results', 'info');
    } else {
      liveMatches = DEMO_MATCHES;
      showToast('Showing demo data', 'info');
    }
  } else {
    liveMatches = allMatches;
  }

  updateHeroWithLive(liveMatches);
  renderMatches();
  renderLiveScoreCenter();
  updateLastUpdated();
}

function updateHeroWithLive(matches) {
  const m = matches.find(x => x.status === 'live') || matches[0];
  if (!m) return;
  const teams = document.querySelectorAll('.hero-team');
  if (teams[0]) { teams[0].querySelector('img').src = m.homeLogo; teams[0].querySelector('h2').textContent = m.home; }
  if (teams[1]) { teams[1].querySelector('img').src = m.awayLogo; teams[1].querySelector('h2').textContent = m.away; }
  const score = document.querySelector('.hero .score');
  const time  = document.querySelector('.hero .time');
  if (score) score.textContent = m.status === 'upcoming' ? 'vs' : `${m.homeScore} - ${m.awayScore}`;
  if (time)  time.textContent  = m.time;
  const leagueEl = document.querySelector('.hero-meta span:first-child');
  const venueEl  = document.querySelector('.hero-meta span:nth-child(2)');
  if (leagueEl) leagueEl.innerHTML = `<i class="fas fa-trophy" aria-hidden="true"></i> ${m.league}`;
  if (venueEl)  venueEl.innerHTML  = `<i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${m.venue}`;
  const btn = document.querySelector('.btn-hero');
  if (btn) btn.setAttribute('onclick', `openPlayer('${m.home} vs ${m.away}','${m.league}')`);
}

function renderMatches() {
  const grid = document.getElementById('matchesGrid');
  const lf   = document.getElementById('leagueFilter').value;
  const sf   = document.getElementById('statusFilter').value;
  const list = liveMatches.filter(m =>
    (lf === 'all' || m.league === lf) && (sf === 'all' || m.status === sf)
  );
  grid.innerHTML = list.length === 0
    ? '<div class="no-results"><i class="fas fa-search" aria-hidden="true"></i><p>No matches found</p></div>'
    : list.map(matchCard).join('');
}

function renderLiveScoreCenter() {
  const grid = document.getElementById('liveScoreGrid');
  if (!grid) return;
  const liveOnly = liveMatches.filter(m => m.status === 'live');
  if (liveOnly.length === 0) {
    grid.innerHTML = `<div class="no-results"><i class="fas fa-clock" aria-hidden="true"></i><p>No live matches right now</p></div>`;
    return;
  }
  grid.innerHTML = liveOnly.map(matchCard).join('');
}

function updateLastUpdated() {
  const el = document.getElementById('lastUpdated');
  if (!el) return;
  const now = new Date();
  el.textContent = 'Last Updated: ' + now.toLocaleTimeString();
}

function matchCard(m) {
  const isFav      = favorites.includes(normalizeId(m.id));
  const leagueLogo = m.leagueLogo || LEAGUE_LOGOS[m.league] || '';
  const homeLogo   = m.homeLogo   || getTeamLogo(m.home);
  const awayLogo   = m.awayLogo   || getTeamLogo(m.away);
  const statusLabel = m.status === 'live'
    ? `<span class="match-status live">${m.time}</span>`
    : m.status === 'upcoming'
    ? `<span class="match-status upcoming">${m.time}</span>`
    : `<span class="match-status finished">FT</span>`;
  const actionBtn = m.status === 'live'
    ? `<button class="watch-btn" onclick="openPlayer('${esc(m.home)} vs ${esc(m.away)}','${esc(m.league)}')"><i class="fas fa-play" aria-hidden="true"></i> Watch</button>`
    : m.status === 'upcoming'
    ? `<button class="watch-btn-outline" onclick="addReminder('${m.id}')"><i class="fas fa-bell" aria-hidden="true"></i> Remind</button>`
    : `<button class="watch-btn-outline" onclick="openHighlight('${esc(m.home)} vs ${esc(m.away)}')"><i class="fas fa-play" aria-hidden="true"></i> Highlights</button>`;
  return `<div class="match-card" id="match-${m.id}" role="article" aria-label="${esc(m.home)} versus ${esc(m.away)}">
    <div class="match-header">
      <span class="match-league">
        <img src="${leagueLogo}" alt="" style="width:18px;height:18px;object-fit:contain;vertical-align:middle;margin-right:5px;border-radius:2px" loading="lazy" onerror="this.style.display='none'">
        ${m.league}
      </span>
      ${statusLabel}
    </div>
    <div class="match-teams">
      <div class="match-team">
        <img src="${homeLogo}" alt="${esc(m.home)}" loading="lazy" onerror="this.onerror=null;this.src='${teamAvatar(m.home)}'">
        <span class="match-team-name">${m.home}</span>
      </div>
      <div class="match-score-box">
        <div class="match-score">${m.status === 'upcoming' ? 'vs' : m.homeScore + ' - ' + m.awayScore}</div>
        ${m.status === 'upcoming' ? `<div class="match-time-small">${m.time}</div>` : ''}
      </div>
      <div class="match-team away">
        <img src="${awayLogo}" alt="${esc(m.away)}" loading="lazy" onerror="this.onerror=null;this.src='${teamAvatar(m.away)}'">
        <span class="match-team-name">${m.away}</span>
      </div>
    </div>
    <div class="match-footer">
      <span class="match-venue"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${m.venue}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <button onclick="toggleFav('${m.id}')" id="fav-${m.id}" class="fav-btn ${isFav?'active':''}" aria-label="${isFav?'Remove from':'Add to'} favorites" aria-pressed="${isFav}">
          <i class="fas fa-heart" aria-hidden="true"></i>
        </button>
        ${actionBtn}
      </div>
    </div>
  </div>`;
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ===================== FAVORITES =====================
function toggleFav(id) {
  id = normalizeId(id);
  const idx = favorites.indexOf(id);
  if (idx === -1) { favorites.push(id); showToast('Added to favorites!', 'success'); }
  else            { favorites.splice(idx, 1); showToast('Removed from favorites', 'info'); }
  localStorage.setItem('gs_favorites', JSON.stringify(favorites));
  const btn = document.getElementById('fav-'+id);
  if (btn) {
    const isFav = favorites.includes(id);
    btn.style.color = isFav ? '#ff1744' : 'var(--text3)';
    btn.classList.toggle('active', isFav);
    btn.setAttribute('aria-pressed', isFav);
    btn.setAttribute('aria-label', (isFav ? 'Remove from' : 'Add to') + ' favorites');
  }
  if (currentPage === 'favorites') renderFavorites();
}

function renderFavorites() {
  const grid = document.getElementById('favoritesGrid');
  const list = liveMatches.filter(m => favorites.includes(normalizeId(m.id)));
  grid.innerHTML = list.length === 0
    ? '<div class="fav-empty"><i class="fas fa-heart" aria-hidden="true"></i><h3>No favorites yet</h3><p>Tap the heart on any match to save it here.</p></div>'
    : list.map(matchCard).join('');
}

// ===================== HIGHLIGHTS =====================
function renderHighlights(gridId) {
  const targetGrid = gridId || 'highlightsGrid';
  const filter = document.getElementById('highlightFilter')?.value || 'all';
  const items  = filter === 'all' ? HIGHLIGHTS : HIGHLIGHTS.filter(h => h.filter === filter || h.league === filter);
  const el = document.getElementById(targetGrid);
  if (!el) return;
  el.innerHTML = items.map(h => `
    <div class="highlight-card" onclick="openYouTubePlayer('${h.ytId}','${esc(h.title)}')" role="article" tabindex="0" aria-label="${esc(h.title)} highlight video">
      <div class="thumbnail">
        <img src="${h.img}" alt="" loading="lazy"
          onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop'">
        <span class="duration">${h.duration}</span>
        <div class="play-icon"><i class="fab fa-youtube" style="color:#ff0000;font-size:42px;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.6))" aria-hidden="true"></i></div>
      </div>
      <div class="highlight-info"><h4>${h.title}</h4><p>${h.league} &bull; ${h.time}</p></div>
    </div>`).join('');
}

function renderLeagueHighlights(league) {
  const items = HIGHLIGHTS.filter(h => h.league === league);
  const grid  = document.getElementById('leagueHighlightsGrid');
  if (!grid) return;
  grid.innerHTML = items.length === 0
    ? '<div class="no-results" style="grid-column:1/-1"><p>No highlights for this league yet</p></div>'
    : items.map(h => `
        <div class="highlight-card" onclick="openYouTubePlayer('${h.ytId}','${esc(h.title)}')" role="article" tabindex="0" aria-label="${esc(h.title)} highlight video">
          <div class="thumbnail">
            <img src="${h.img}" alt="" loading="lazy"
              onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop'">
            <span class="duration">${h.duration}</span>
            <div class="play-icon"><i class="fab fa-youtube" style="color:#ff0000;font-size:42px;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.6))" aria-hidden="true"></i></div>
          </div>
          <div class="highlight-info"><h4>${h.title}</h4><p>${h.league} &bull; ${h.time}</p></div>
        </div>`).join('');
}

function showLeagueHighlights() {
  const titleEl = document.getElementById('leagueMatchesTitle');
  const league  = titleEl ? titleEl.textContent.replace(/[^a-zA-Z ]/g,'').trim() : '';
  const section = document.getElementById('leagueHighlightsSection');
  section.style.display = 'block';
  renderLeagueHighlights(league);
  section.scrollIntoView({ behavior:'smooth', block:'start' });
}

// ===================== NEWS =====================
function renderNews(filter) {
  const items = filter === 'all' ? NEWS : NEWS.filter(n => n.tag.includes(filter));
  document.getElementById('newsGrid').innerHTML = items.map(n => {
    const f = n.featured && filter === 'all';
    return `<article class="news-card ${f?'featured':''}" onclick="openNewsDetail(${n.id})" role="article" tabindex="0" aria-label="${esc(n.title)}">
      <img src="${n.img}" alt="" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop'"
        style="object-fit:cover;${f?'width:380px;flex-shrink:0;height:auto':'width:100%;height:180px'}">
      <div class="news-content">
        <span class="news-tag">${n.tag} News</span>
        ${f ? '<h3>'+esc(n.title)+'</h3>' : '<h4>'+esc(n.title)+'</h4>'}
        <p>${esc(n.desc)}</p>
        <span class="news-meta"><i class="far fa-clock" aria-hidden="true"></i> ${n.time}</span>
      </div>
    </article>`;
  }).join('');
}

function filterNews(btn, filter) {
  document.querySelectorAll('#newsTabs .tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  renderNews(filter);
}

function openNewsDetail(id) {
  const n = NEWS.find(x => x.id === id);
  if (n) showToast('Opening: ' + n.title.substring(0,40) + '...', 'info');
}

// ===================== LEAGUES =====================
function renderLeagues() {
  document.getElementById('leaguesGrid').innerHTML = LEAGUES_META.map(l => `
    <div class="league-card" onclick="showLeagueMatches('${esc(l.name)}')" role="article" tabindex="0" aria-label="${esc(l.name)}">
      <div class="league-banner" style="background:linear-gradient(135deg,${l.color1},${l.color2})">
        <img src="${LEAGUE_LOGOS[l.name]||''}" alt="" loading="lazy"
          style="max-height:72px;max-width:150px;object-fit:contain;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.4))"
          onerror="this.style.display='none'">
      </div>
      <div class="league-info">
        <h3>${l.name}</h3>
        <p>${l.country} &bull; ${liveMatches.filter(m=>m.league===l.name).length} matches today</p>
      </div>
    </div>`).join('');
}

async function showLeagueMatches(league) {
  const section = document.getElementById('leagueMatchesSection');
  const title   = document.getElementById('leagueMatchesTitle');
  const grid    = document.getElementById('leagueMatchesGrid');
  title.innerHTML = `<i class="fas fa-futbol" style="color:var(--green)" aria-hidden="true"></i> ${esc(league)} Matches`;
  section.style.display = 'block';
  section.scrollIntoView({ behavior:'smooth', block:'start' });

  let matches = liveMatches.filter(m => m.league === league);
  if (matches.length === 0) {
    grid.innerHTML = '<div class="loading"><div class="spinner" aria-hidden="true"></div> Fetching…</div>';
    const id   = LEAGUE_IDS[league];
    const date = todayDate();
    const data = await apiFetch(`/eventsday.php?d=${date}&l=${id}`);
    if (data?.events?.length) {
      matches = data.events.map(e => ({ ...eventToMatch(e), league }));
    } else {
      const past = await apiFetch(`/eventspastleague.php?id=${id}`);
      if (past?.events) matches = past.events.slice(0,6).map(e => ({ ...eventToMatch(e), league, status:'finished', time:'FT' }));
    }
  }

  grid.innerHTML = matches.length === 0
    ? '<div class="no-results" style="grid-column:1/-1"><i class="fas fa-calendar-times" aria-hidden="true"></i><p>No matches found for this league</p></div>'
    : matches.map(matchCard).join('');
}

// ===================== STANDINGS =====================
async function loadStandings(league) {
  const tabs = document.getElementById('standingsTabs');
  tabs.innerHTML = Object.keys(LEAGUE_IDS).map(l =>
    `<button class="tab ${l===league?'active':''}" onclick="loadStandings('${esc(l)}')" style="display:flex;align-items:center;gap:6px" role="tab" aria-selected="${l===league}">
      <img src="${LEAGUE_LOGOS[l]||''}" alt="" style="width:20px;height:20px;object-fit:contain" loading="lazy" onerror="this.style.display='none'">
      ${l}
    </button>`).join('');

  if (standingsCache[league]) { renderStandingsTable(standingsCache[league]); return; }

  document.getElementById('standingsTableWrap').innerHTML =
    '<div class="loading"><div class="spinner" aria-hidden="true"></div> Loading standings…</div>';

  const id   = LEAGUE_IDS[league];
  const data = await apiFetch(`/lookuptable.php?l=${id}&s=2024-2025`);

  let rows;
  if (!data?.table?.length) {
    rows = DEMO_STANDINGS[league] || [];
  } else {
    rows = data.table.map((s,i) => ({
      pos:    i + 1,
      team:   s.strTeam,
      logo:   s.strTeamBadge || getTeamLogo(s.strTeam),
      played: toNum(s.intPlayed) || 0,
      w:      toNum(s.intWin) || 0,
      d:      toNum(s.intDraw) || 0,
      l:      toNum(s.intLoss) || 0,
      gf:     toNum(s.intGoalsFor) || 0,
      ga:     toNum(s.intGoalsAgainst) || 0,
      gd:     toNum(s.intGoalDifference) || 0,
      pts:    toNum(s.intPoints) || 0,
      form:   [],
    }));
  }

  standingsCache[league] = rows;
  renderStandingsTable(rows);
}

function renderStandingsTable(data) {
  const posClass = p => p <= 4 ? 'pos-cl' : p === 5 ? 'pos-el' : p >= data.length - 2 ? 'pos-rel' : 'pos-norm';
  document.getElementById('standingsTableWrap').innerHTML = `
    <table class="standings-table">
      <thead><tr>
        <th style="width:40px">#</th><th>Club</th>
        <th>P</th><th>W</th><th>D</th><th>L</th>
        <th>GF</th><th>GA</th><th>GD</th><th>Form</th><th>Pts</th>
      </tr></thead>
      <tbody>
        ${data.map(r => `<tr>
          <td><span class="pos-badge ${posClass(r.pos)}">${r.pos}</span></td>
          <td><div style="display:flex;align-items:center;gap:8px">
            <img class="team-logo-sm" src="${r.logo}" alt="" loading="lazy" onerror="this.style.display='none'">
            ${esc(r.team)}
          </div></td>
          <td>${r.played}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td>
          <td>${r.gf}</td><td>${r.ga}</td>
          <td style="color:${r.gd>0?'var(--green)':r.gd<0?'var(--red)':'var(--text2)'}">
            ${r.gd>0?'+':''}${r.gd}</td>
          <td><div class="form-badges">${(r.form||[]).map(f=>`<span class="form-${f.toLowerCase()}">${f}</span>`).join('')}</div></td>
          <td><span class="pts-badge">${r.pts}</span></td>
        </tr>`).join('')}
      </tbody>
    </table>`;
}

// ===================== SEARCH =====================
function performSearch(q) {
  const results = document.getElementById('searchResults');
  if (!q) { results.classList.remove('show'); return; }
  const pool = [
    ...liveMatches.map(m => ({ icon:'fa-futbol', text:`${m.home} vs ${m.away}`, sub:`${m.league} · ${m.status}`, action:()=>navigate('live') })),
    ...LEAGUES_META.map(l => ({ icon:'fa-trophy', text:l.name, sub:l.country, action:()=>{ navigate('leagues'); setTimeout(()=>showLeagueMatches(l.name),100); } })),
    ...NEWS.slice(0,4).map(n => ({ icon:'fa-newspaper', text:n.title, sub:`${n.tag} · ${n.time}`, action:()=>navigate('news') })),
  ];
  const matches = pool.filter(d => d.text.toLowerCase().includes(q)).slice(0,7);
  window._searchData = matches;
  results.innerHTML = matches.length === 0
    ? '<div class="search-item"><div class="search-item-text">No results found</div></div>'
    : matches.map((d,i) => `
        <div class="search-item" onclick="selectSearch(${i})" role="option" tabindex="0">
          <div class="search-item-icon"><i class="fas ${d.icon}" aria-hidden="true"></i></div>
          <div><div class="search-item-text">${esc(d.text)}</div><div class="search-item-sub">${esc(d.sub)}</div></div>
        </div>`).join('');
  results.classList.add('show');
}

function selectSearch(i) {
  const item = window._searchData?.[i];
  if (item) { item.action(); document.getElementById('searchInput').value=''; document.getElementById('searchResults').classList.remove('show'); }
}

// ===================== PLAYER =====================
function openYouTubePlayer(ytId, title) {
  document.getElementById('playerTitle').textContent = title || 'Highlight';
  const screen = document.getElementById('playerScreen');
  screen.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${ytId}?autoplay=0&rel=0&modestbranding=1"
      frameborder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      style="width:100%;height:100%;position:absolute;top:0;left:0;border:none;"
      title="${esc(title)}">
    </iframe>`;
  document.querySelector('.player-controls').style.display = 'none';
  const badge = document.querySelector('.player-header .live-badge');
  if (badge) badge.innerHTML = '<i class="fab fa-youtube" style="color:#ff0000" aria-hidden="true"></i> YOUTUBE';
  document.getElementById('playerOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
  trapFocus(document.getElementById('playerModal'));
}

function openPlayer(title, league) {
  const screen = document.getElementById('playerScreen');
  screen.innerHTML = `
    <div class="player-placeholder">
      <i class="fas fa-futbol" aria-hidden="true"></i>
      <p style="font-size:16px;color:var(--text2)">Live Stream</p>
      <p style="font-size:13px;margin-top:8px">Connect your streaming source in settings</p>
    </div>`;
  const badge = document.querySelector('.player-header .live-badge');
  if (badge) badge.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i> LIVE';
  document.querySelector('.player-controls').style.display = 'block';
  document.getElementById('playerTitle').textContent = title || 'Match';
  document.getElementById('playerOverlay').classList.add('show');
  document.body.style.overflow = 'hidden';
  trapFocus(document.getElementById('playerModal'));
}

function closePlayer() {
  const screen = document.getElementById('playerScreen');
  const iframe = screen.querySelector('iframe');
  if (iframe) iframe.src = '';
  document.getElementById('playerOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function closePlayerOutside(e) { if (e.target.id==='playerOverlay') closePlayer(); }
function toggleFullscreen() {
  const modal = document.getElementById('playerModal');
  if (!document.fullscreenElement) modal.requestFullscreen?.().catch(()=>{});
  else document.exitFullscreen?.().catch(()=>{});
}
function openHighlight(homeAway) {
  const parts = homeAway.split(' vs ');
  const home = parts[0]?.trim().toLowerCase();
  const away = parts[1]?.trim().toLowerCase();
  const match = HIGHLIGHTS.find(h => {
    const t = h.title.toLowerCase();
    return t.includes(home) || (away && t.includes(away));
  });
  if (match) openYouTubePlayer(match.ytId, match.title);
  else openYouTubePlayer(HIGHLIGHTS[0].ytId, homeAway + ' Highlights');
}

// ===================== FOCUS TRAP =====================
function trapFocus(element) {
  const focusable = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  first.focus();
  element.addEventListener('keydown', function(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

// ===================== NOTIFICATIONS =====================
document.getElementById('notificationBtn').addEventListener('click', function(e) {
  e.stopPropagation();
  const panel = document.getElementById('notifPanel');
  const isOpen = panel.classList.toggle('show');
  this.setAttribute('aria-expanded', isOpen);
  document.getElementById('userDropdown').classList.remove('show');
  document.getElementById('userAvatarBtn').setAttribute('aria-expanded', 'false');
});

function markAllRead() {
  document.querySelectorAll('.notif-dot').forEach(d => d.classList.add('read'));
  const badge = document.getElementById('notifBadge');
  badge.textContent = '0';
  badge.style.display = 'none';
  showToast('All notifications marked as read', 'success');
}

document.getElementById('userAvatarBtn').addEventListener('click', function(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('userDropdown');
  const isOpen = dropdown.classList.toggle('show');
  this.setAttribute('aria-expanded', isOpen);
  document.getElementById('notifPanel').classList.remove('show');
  document.getElementById('notificationBtn').setAttribute('aria-expanded', 'false');
});

document.addEventListener('click', function(e) {
  if (!e.target.closest('.user-menu')) {
    document.getElementById('userDropdown').classList.remove('show');
    document.getElementById('userAvatarBtn').setAttribute('aria-expanded', 'false');
  }
  if (!e.target.closest('#notificationBtn') && !e.target.closest('#notifPanel')) {
    document.getElementById('notifPanel').classList.remove('show');
    document.getElementById('notificationBtn').setAttribute('aria-expanded', 'false');
  }
  if (!e.target.closest('.nav-search')) document.getElementById('searchResults').classList.remove('show');
});

// ===================== SIDEBAR =====================
function openSidebar() {
  document.getElementById('mobileSidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('show');
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  document.getElementById('mobileSidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
  document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
document.getElementById('mobileMenuBtn').addEventListener('click', openSidebar);
document.getElementById('closeSidebarBtn').addEventListener('click', closeSidebar);
document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);
document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', function(e) { e.preventDefault(); navigate(this.dataset.page); });
});

// ===================== TOAST =====================
function showToast(msg, type='info') {
  const icons = { success:'fa-check-circle', error:'fa-exclamation-circle', info:'fa-info-circle' };
  const container = document.getElementById('toastContainer');
  while (container.children.length >= MAX_TOASTS) {
    container.removeChild(container.firstChild);
  }
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  t.innerHTML = `<i class="fas ${icons[type]||icons.info}" aria-hidden="true"></i> ${esc(msg)}`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}
function addReminder(id) {
  const m = liveMatches.find(x => normalizeId(x.id) === normalizeId(id));
  showToast('Reminder set for ' + (m ? `${m.home} vs ${m.away}` : 'match') + '!', 'success');
}

// ===================== KEYBOARD & ACCESSIBILITY =====================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (document.getElementById('playerOverlay').classList.contains('show')) closePlayer();
    if (document.getElementById('mobileSidebar').classList.contains('open')) closeSidebar();
    if (document.getElementById('notifPanel').classList.contains('show')) {
      document.getElementById('notifPanel').classList.remove('show');
      document.getElementById('notificationBtn').setAttribute('aria-expanded', 'false');
    }
  }
});

// ===================== ONLINE / OFFLINE =====================
function updateOnlineStatus() {
  const bar = document.getElementById('offlineBar');
  if (!navigator.onLine) {
    bar.classList.add('show');
  } else {
    bar.classList.remove('show');
    if (currentPage === 'live') loadTodayMatches();
  }
}
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

// ===================== SERVICE WORKER =====================
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed:', err));
  }
}

// ===================== AUTO REFRESH =====================
function startAutoRefresh() {
  if (autoRefreshInterval) clearInterval(autoRefreshInterval);
  autoRefreshInterval = setInterval(() => {
    if (currentPage === 'live' && !document.hidden && navigator.onLine) {
      loadTodayMatches();
    }
  }, CACHE_TTL);
}

// ===================== INIT =====================
async function init() {
  registerSW();
  updateOnlineStatus();

  document.getElementById('searchInput').addEventListener('input', function() {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => performSearch(this.value.trim().toLowerCase()), 300);
  });

  try {
    await loadTodayMatches();
  } catch (err) {
    console.error('Initial load failed:', err);
    liveMatches = DEMO_MATCHES;
    updateHeroWithLive(liveMatches);
    renderMatches();
    renderLiveScoreCenter();
    updateLastUpdated();
    showToast('Using offline demo data', 'info');
  }

  renderLeagues();
  renderHighlights();
  renderNews('all');
  navigate('live', { skipFetch: true });
  startAutoRefresh();
}

// Cleanup on unload
window.addEventListener('beforeunload', () => {
  if (autoRefreshInterval) clearInterval(autoRefreshInterval);
  abortPendingFetches();
});

// Start
document.addEventListener('DOMContentLoaded', init);
