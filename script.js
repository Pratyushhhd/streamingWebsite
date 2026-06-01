// ===================== DATA =====================

// ===================== TEAM LOGO MAP =====================
// Wikimedia SVG logos — used by getTeamLogoUrl override
const TEAM_LOGOS = {
  'Chelsea':          'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
  'Liverpool':        'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
  'Arsenal':          'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
  'Man City':         'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
  'Man United':       'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
  'Tottenham':        'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',
  'Newcastle':        'https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg',
  'Aston Villa':      'https://upload.wikimedia.org/wikipedia/en/f/f9/Aston_Villa_FC_crest_%282016%29.svg',
  'Brighton':         'https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg',
  'West Ham':         'https://upload.wikimedia.org/wikipedia/en/c/c2/West_Ham_United_FC_logo.svg',
  'Real Madrid':      'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
  'Barcelona':        'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
  'Atletico Madrid':  'https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg',
  'Sevilla':          'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg',
  'Real Sociedad':    'https://upload.wikimedia.org/wikipedia/en/f/f1/Real_Sociedad_logo.svg',
  'Athletic Club':    'https://upload.wikimedia.org/wikipedia/en/9/98/Club_Athletic_Bilbao_logo.svg',
  'Bayern Munich':    'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg',
  'Dortmund':         'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',
  'Borussia Dortmund':'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',
  'Borussia MG':      'https://upload.wikimedia.org/wikipedia/commons/8/81/Borussia_M%C3%B6nchengladbach_logo.svg',
  'Wolfsburg':        'https://upload.wikimedia.org/wikipedia/commons/f/f3/Logo-VfL-Wolfsburg.svg',
  'Bayer Leverkusen': 'https://upload.wikimedia.org/wikipedia/en/5/59/Bayer_04_Leverkusen_logo.svg',
  'Stuttgart':        'https://upload.wikimedia.org/wikipedia/commons/e/eb/VfB_Stuttgart_1893_Logo.svg',
  'RB Leipzig':       'https://upload.wikimedia.org/wikipedia/en/0/04/RB_Leipzig_2014_logo.svg',
  'Juventus':         'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_icon_%28black%29.svg',
  'AC Milan':         'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg',
  'Inter Milan':      'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg',
  'Napoli':           'https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Napoli_Badge.svg',
  'PSG':              'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg',
  'Marseille':        'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_Marseille_logo.svg',
  'Lyon':             'https://upload.wikimedia.org/wikipedia/en/e/e9/Olympique_Lyonnais_%28logo%29.svg',
  'Monaco':           'https://upload.wikimedia.org/wikipedia/en/e/ea/AS_Monaco_FC.svg',
  'Everton':          'https://upload.wikimedia.org/wikipedia/en/7/7c/Everton_FC_logo.svg',
  'Luton':            'https://upload.wikimedia.org/wikipedia/en/9/9f/Luton_Town_2024.svg',
  'Burnley':          'https://upload.wikimedia.org/wikipedia/en/6/62/Burnley_F.C._Logo.svg',
  'Sheffield Utd':    'https://upload.wikimedia.org/wikipedia/en/9/9c/Sheffield_United_FC_logo.svg',
};


const MATCHES = [
  { id:1,  home:'Chelsea',       away:'Liverpool',    homeScore:1, awayScore:1, league:'Premier League',    status:'live',     time:"67'",   venue:'Stamford Bridge',      homeLogo:'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',                                                                awayLogo:'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',                                                                 homeBg:'#034694', awayBg:'#c8102e' },
  { id:2,  home:'Arsenal',       away:'Man City',     homeScore:2, awayScore:1, league:'Premier League',    status:'live',     time:"78'",   venue:'Emirates Stadium',     homeLogo:'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',                                                                 awayLogo:'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',                                                     homeBg:'#EF0107', awayBg:'#6CABDD' },
  { id:3,  home:'Real Madrid',   away:'Barcelona',    homeScore:2, awayScore:2, league:'La Liga',           status:'live',     time:"55'",   venue:'Santiago Bernabéu',    homeLogo:'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',                                                             awayLogo:'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',                                                     homeBg:'#FEBE10', awayBg:'#A50044' },
  { id:4,  home:'Bayern Munich', away:'Dortmund',     homeScore:0, awayScore:0, league:'Bundesliga',        status:'upcoming', time:"20:45", venue:'Allianz Arena',        homeLogo:'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282002%E2%80%932017%29.svg',                  awayLogo:'https://upload.wikimedia.org/wikipedia/commons/6/67/Borussia_Dortmund_logo.svg',                                                  homeBg:'#DC052D', awayBg:'#FDE100' },
  { id:5,  home:'PSG',           away:'Marseille',    homeScore:3, awayScore:1, league:'Ligue 1',           status:'finished', time:"FT",    venue:'Parc des Princes',     homeLogo:'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg',                                                   awayLogo:'https://upload.wikimedia.org/wikipedia/commons/d/d8/Olympique_Marseille_logo.svg',                                                homeBg:'#004170', awayBg:'#009AC7' },
  { id:6,  home:'Juventus',      away:'AC Milan',     homeScore:1, awayScore:0, league:'Serie A',           status:'finished', time:"FT",    venue:'Allianz Stadium',      homeLogo:'https://upload.wikimedia.org/wikipedia/commons/1/15/Juventus_FC_2017_icon_%28black%29.svg',                                    awayLogo:'https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg',                                                        homeBg:'#000000', awayBg:'#BC0021' },
  { id:7,  home:'Inter Milan',   away:'Napoli',       homeScore:0, awayScore:0, league:'Serie A',           status:'upcoming', time:"21:00", venue:'San Siro',             homeLogo:'https://upload.wikimedia.org/wikipedia/commons/0/05/FC_Internazionale_Milano_2021.svg',                                         awayLogo:'https://upload.wikimedia.org/wikipedia/commons/2/2d/SSC_Napoli_Badge.svg',                                                        homeBg:'#010E80', awayBg:'#12A0C3' },
  { id:8,  home:'Man United',    away:'Tottenham',    homeScore:0, awayScore:0, league:'Premier League',    status:'upcoming', time:"19:30", venue:'Old Trafford',         homeLogo:'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',                                                  awayLogo:'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',                                                            homeBg:'#DA291C', awayBg:'#132257' },
  { id:9,  home:'Atletico Madrid',away:'Sevilla',     homeScore:2, awayScore:0, league:'La Liga',           status:'finished', time:"FT",    venue:'Wanda Metropolitano',  homeLogo:'https://upload.wikimedia.org/wikipedia/en/f/f4/Atletico_Madrid_2017_logo.svg',                                                   awayLogo:'https://upload.wikimedia.org/wikipedia/en/3/3b/Sevilla_FC_logo.svg',                                                              homeBg:'#CB3524', awayBg:'#D71A21' },
  { id:10, home:'Man City',      away:'Brighton',     homeScore:3, awayScore:1, league:'Champions League',  status:'live',     time:"82'",   venue:'Etihad Stadium',       homeLogo:'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',                                                    awayLogo:'https://upload.wikimedia.org/wikipedia/en/f/fd/Brighton_%26_Hove_Albion_logo.svg',                                                homeBg:'#6CABDD', awayBg:'#0057B8' },
  { id:11, home:'Borussia MG',   away:'Wolfsburg',    homeScore:1, awayScore:1, league:'Bundesliga',        status:'live',     time:"61'",   venue:'Borussia-Park',        homeLogo:'https://upload.wikimedia.org/wikipedia/commons/8/81/Borussia_M%C3%B6nchengladbach_logo.svg',                                   awayLogo:'https://upload.wikimedia.org/wikipedia/commons/f/f3/Logo-VfL-Wolfsburg.svg',                                                     homeBg:'#005CA9', awayBg:'#65B32E' },
  { id:12, home:'Lyon',          away:'Monaco',       homeScore:0, awayScore:0, league:'Ligue 1',           status:'upcoming', time:"20:00", venue:'Groupama Stadium',     homeLogo:'https://upload.wikimedia.org/wikipedia/en/e/e9/Olympique_Lyonnais_%28logo%29.svg',                                              awayLogo:'https://upload.wikimedia.org/wikipedia/en/e/ea/AS_Monaco_FC.svg',                                                                 homeBg:'#CC0000', awayBg:'#EA1D2C' },
];

const HIGHLIGHTS = [
  { id:1, title:'Chelsea vs Liverpool 1-1 | All Goals & Highlights', league:'Premier League', time:'2 hours ago', duration:'03:24', img:'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop', filter:'Today' },
  { id:2, title:'Real Madrid vs Barcelona 2-2 | El Clasico Highlights', league:'La Liga', time:'5 hours ago', duration:'05:12', img:'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=225&fit=crop', filter:'Today' },
  { id:3, title:'Bayern Munich vs Dortmund | Der Klassiker Goals', league:'Bundesliga', time:'Yesterday', duration:'04:45', img:'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?w=400&h=225&fit=crop', filter:'This Week' },
  { id:4, title:'Arsenal vs Man City 2-1 | All Goals', league:'Premier League', time:'3 hours ago', duration:'06:10', img:'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a4?w=400&h=225&fit=crop', filter:'Today' },
  { id:5, title:'Champions League Best Moments | Matchday 5', league:'Champions League', time:'Yesterday', duration:'08:33', img:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=225&fit=crop', filter:'Champions League' },
  { id:6, title:'PSG vs Marseille 3-1 | Le Classique Highlights', league:'Ligue 1', time:'4 hours ago', duration:'04:22', img:'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=225&fit=crop', filter:'Today' },
  { id:7, title:'Inter Milan vs Napoli | Top Saves & Misses', league:'Serie A', time:'2 days ago', duration:'05:00', img:'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=225&fit=crop', filter:'This Week' },
  { id:8, title:'Man City vs Brighton | Haaland Hat-trick', league:'Premier League', time:'1 hour ago', duration:'07:18', img:'https://images.unsplash.com/photo-1551280857-2b9bbe52acf4?w=400&h=225&fit=crop', filter:'Today' },
];

const NEWS = [
  { id:1, title:"Manchester United in Shock Move for Mbappe", desc:"Reports emerge that Man United are preparing a massive bid for the PSG star in the January transfer window.", tag:"Transfer", time:"2 hours ago", img:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=350&fit=crop", featured:true },
  { id:2, title:"Haaland Returns to Training Ahead of Derby", desc:"The Norwegian striker is set to return for the big match against Arsenal after a three-match absence.", tag:"Injury", time:"4 hours ago", img:"https://images.unsplash.com/photo-1489944440615-453fc2b6a9a4?w=400&h=250&fit=crop", featured:false },
  { id:3, title:"Arsenal's Title Rivals: Who Can Stop the Gunners?", desc:"Can Arsenal maintain their lead over Manchester City in a gripping title race?", tag:"Analysis", time:"6 hours ago", img:"https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=250&fit=crop", featured:false },
  { id:4, title:"PSG Secure Late Winner in Ligue 1 Thriller", desc:"Paris Saint-Germain came from behind to beat Marseille 3-1 in a breathtaking Le Classique.", tag:"Match", time:"5 hours ago", img:"https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&h=250&fit=crop", featured:false },
  { id:5, title:"Real Madrid & Barca Share El Clasico Spoils", desc:"A pulsating El Clasico ended 2-2 at the Bernabeu in a match that had everything.", tag:"Match", time:"8 hours ago", img:"https://images.unsplash.com/photo-1522778119026-d647f0565c6a?w=400&h=250&fit=crop", featured:false },
  { id:6, title:"Bayern Munich Sign Premier League Star for €80m", desc:"Der Rekordmeister splash the cash to bolster their midfield ahead of the Champions League push.", tag:"Transfer", time:"1 hour ago", img:"https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400&h=250&fit=crop", featured:false },
  { id:7, title:"Champions League Quarter-Final Draw: Full Breakdown", desc:"Analysis of the UCL quarter-final draw and what each tie means for the remaining clubs.", tag:"Analysis", time:"3 hours ago", img:"https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=250&fit=crop", featured:false },
  { id:8, title:"Salah Injury Scare After Liverpool Draw at Chelsea", desc:"Mo Salah was substituted in the second half amid concerns over a hamstring problem.", tag:"Injury", time:"2 hours ago", img:"https://images.unsplash.com/photo-1551280857-2b9bbe52acf4?w=400&h=250&fit=crop", featured:false },
];

const STANDINGS = {
  "Premier League": [
    { pos:1, team:"Arsenal", played:22, w:16, d:4, l:2, gf:52, ga:20, gd:32, pts:52, form:["W","W","W","D","W"] },
    { pos:2, team:"Man City", played:22, w:15, d:4, l:3, gf:49, ga:23, gd:26, pts:49, form:["W","W","D","W","W"] },
    { pos:3, team:"Liverpool", played:22, w:14, d:5, l:3, gf:47, ga:25, gd:22, pts:47, form:["D","W","W","W","D"] },
    { pos:4, team:"Chelsea", played:22, w:13, d:3, l:6, gf:40, ga:30, gd:10, pts:42, form:["L","W","W","D","W"] },
    { pos:5, team:"Tottenham", played:22, w:11, d:5, l:6, gf:38, ga:33, gd:5, pts:38, form:["W","D","L","W","W"] },
    { pos:6, team:"Newcastle", played:22, w:10, d:5, l:7, gf:35, ga:30, gd:5, pts:35, form:["W","L","W","W","D"] },
    { pos:7, team:"Man United", played:22, w:9, d:4, l:9, gf:28, ga:35, gd:-7, pts:31, form:["L","D","W","L","W"] },
    { pos:8, team:"Aston Villa", played:22, w:8, d:6, l:8, gf:33, ga:34, gd:-1, pts:30, form:["D","W","D","L","W"] },
    { pos:9, team:"Brighton", played:22, w:8, d:5, l:9, gf:32, ga:35, gd:-3, pts:29, form:["L","W","D","W","L"] },
    { pos:10, team:"West Ham", played:22, w:7, d:5, l:10, gf:28, ga:38, gd:-10, pts:26, form:["L","L","W","D","L"] },
    { pos:17, team:"Everton", played:22, w:4, d:6, l:12, gf:20, ga:42, gd:-22, pts:18, form:["L","L","D","L","W"] },
    { pos:18, team:"Luton", played:22, w:3, d:6, l:13, gf:18, ga:45, gd:-27, pts:15, form:["L","L","L","D","L"] },
    { pos:19, team:"Burnley", played:22, w:3, d:4, l:15, gf:16, ga:50, gd:-34, pts:13, form:["L","L","L","L","D"] },
    { pos:20, team:"Sheffield Utd", played:22, w:2, d:3, l:17, gf:12, ga:55, gd:-43, pts:9, form:["L","L","L","L","L"] },
  ],
  "La Liga": [
    { pos:1, team:"Real Madrid", played:21, w:15, d:4, l:2, gf:50, ga:20, gd:30, pts:49, form:["W","D","W","W","D"] },
    { pos:2, team:"Barcelona", played:21, w:14, d:4, l:3, gf:45, ga:22, gd:23, pts:46, form:["D","W","W","W","D"] },
    { pos:3, team:"Atletico Madrid", played:21, w:12, d:5, l:4, gf:38, ga:20, gd:18, pts:41, form:["W","W","W","D","W"] },
    { pos:4, team:"Real Sociedad", played:21, w:10, d:6, l:5, gf:33, ga:25, gd:8, pts:36, form:["D","W","D","W","L"] },
    { pos:5, team:"Athletic Club", played:21, w:10, d:5, l:6, gf:30, ga:25, gd:5, pts:35, form:["W","L","W","D","W"] },
  ],
  "Bundesliga": [
    { pos:1, team:"Bayer Leverkusen", played:20, w:17, d:3, l:0, gf:55, ga:15, gd:40, pts:54, form:["W","W","D","W","W"] },
    { pos:2, team:"Bayern Munich", played:20, w:14, d:2, l:4, gf:50, ga:22, gd:28, pts:44, form:["W","W","W","L","W"] },
    { pos:3, team:"Stuttgart", played:20, w:13, d:3, l:4, gf:42, ga:25, gd:17, pts:42, form:["W","D","W","W","L"] },
    { pos:4, team:"Borussia Dortmund", played:20, w:11, d:4, l:5, gf:38, ga:28, gd:10, pts:37, form:["L","W","W","D","W"] },
    { pos:5, team:"RB Leipzig", played:20, w:10, d:4, l:6, gf:36, ga:27, gd:9, pts:34, form:["D","W","L","W","W"] },
  ],
};

const LEAGUES_DATA = [
  { name:"Premier League",   country:"England", color1:"#38003c", color2:"#00ff85",
    logo:"https://upload.wikimedia.org/wikipedia/en/f/fd/Premier_League_Logo.svg" },
  { name:"La Liga",          country:"Spain",   color1:"#ff6b00", color2:"#c60b1e",
    logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/LaLiga_Santander_logo_%282023%29.svg/320px-LaLiga_Santander_logo_%282023%29.svg.png" },
  { name:"Champions League", country:"Europe",  color1:"#071d3c", color2:"#1a5dc8",
    logo:"https://upload.wikimedia.org/wikipedia/en/b/bf/UEFA_Champions_League_logo_2.svg" },
  { name:"Bundesliga",       country:"Germany", color1:"#d20515", color2:"#1a1a1a",
    logo:"https://upload.wikimedia.org/wikipedia/en/d/df/Bundesliga_logo_%282017%29.svg" },
  { name:"Serie A",          country:"Italy",   color1:"#024494", color2:"#007f3d",
    logo:"https://upload.wikimedia.org/wikipedia/commons/e/e9/Serie_A_logo_2022.svg" },
  { name:"Ligue 1",          country:"France",  color1:"#091c3e", color2:"#e6c220",
    logo:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Ligue1_logo_2024.svg/320px-Ligue1_logo_2024.svg.png" },
];

// Quick lookup for league logos (used in match cards, standings tabs etc.)
const LEAGUE_LOGOS = Object.fromEntries(LEAGUES_DATA.map(l => [l.name, l.logo]));

let favorites = JSON.parse(localStorage.getItem('gs_favorites') || '[]');
let currentPage = 'live';
let playing = false;

// ===================== NAV =====================
function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
  document.querySelectorAll('.mobile-nav a').forEach(a => a.classList.remove('active'));
  const section = document.getElementById('page-' + page);
  if (section) section.classList.add('active');
  document.querySelectorAll('[data-page="' + page + '"]').forEach(el => el.classList.add('active'));
  closeSidebar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'favorites') renderFavorites();
  if (page === 'standings') renderStandings('Premier League');
  if (page === 'highlights') renderHighlights();
  if (page === 'news') renderNews('all');
  if (page === 'leagues') renderLeagues();
}

// ===================== MATCHES =====================
function getTeamLogoUrl(name, bg) {
  if (TEAM_LOGOS[name]) return TEAM_LOGOS[name];
  return 'https://ui-avatars.com/api/?name=' + encodeURIComponent(name.substring(0,3).toUpperCase()) + '&background=' + bg.replace('#','') + '&color=fff&bold=true&size=36';
}

function renderMatches() {
  const grid = document.getElementById('matchesGrid');
  const lf = document.getElementById('leagueFilter').value;
  const sf = document.getElementById('statusFilter').value;
  let matches = MATCHES.filter(m => (lf === 'all' || m.league === lf) && (sf === 'all' || m.status === sf));
  if (matches.length === 0) {
    grid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>No matches found</p></div>';
    return;
  }
  grid.innerHTML = matches.map(m => matchCard(m)).join('');
}

function matchCard(m) {
  const isFav = favorites.includes(m.id);
  const homeLogo = m.homeLogo || getTeamLogoUrl(m.home, m.homeBg);
  const awayLogo = m.awayLogo || getTeamLogoUrl(m.away, m.awayBg);
  const statusLabel = m.status === 'live'
    ? `<span class="match-status live">${m.time}</span>`
    : m.status === 'upcoming'
    ? `<span class="match-status upcoming">${m.time}</span>`
    : `<span class="match-status finished">FT</span>`;
  const actionBtn = m.status === 'live'
    ? `<button class="watch-btn" onclick="openPlayer('${m.home} vs ${m.away}','${m.league}')"><i class="fas fa-play"></i> Watch</button>`
    : m.status === 'upcoming'
    ? `<button class="watch-btn-outline" onclick="addReminder(${m.id})"><i class="fas fa-bell"></i> Remind</button>`
    : `<button class="watch-btn-outline" onclick="openHighlight('${m.home} vs ${m.away}')"><i class="fas fa-play"></i> Highlights</button>`;

  return `<div class="match-card" id="match-${m.id}">
    <div class="match-header">
      <span class="match-league">
        <img src="${LEAGUE_LOGOS[m.league] || ''}" alt="${m.league}"
          style="width:18px;height:18px;object-fit:contain;vertical-align:middle;margin-right:5px;border-radius:2px"
          onerror="this.style.display='none'">
        ${m.league}
      </span>
      ${statusLabel}
    </div>
    <div class="match-teams">
      <div class="match-team">
        <img src="${homeLogo}" alt="${m.home}" onerror="this.src='${getTeamLogoUrl(m.home, m.homeBg)}'">
        <span class="match-team-name">${m.home}</span>
      </div>
      <div class="match-score-box">
        <div class="match-score">${m.status === 'upcoming' ? 'vs' : m.homeScore + ' - ' + m.awayScore}</div>
        ${m.status !== 'upcoming' ? '' : '<div class="match-time-small">' + m.time + '</div>'}
      </div>
      <div class="match-team away">
        <img src="${awayLogo}" alt="${m.away}" onerror="this.src='${getTeamLogoUrl(m.away, m.awayBg)}'">
        <span class="match-team-name">${m.away}</span>
      </div>
    </div>
    <div class="match-footer">
      <span class="match-venue"><i class="fas fa-map-marker-alt"></i> ${m.venue}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <button onclick="toggleFav(${m.id})" title="Favorite" style="color:${isFav ? '#ff1744' : 'var(--text3)'};font-size:13px;padding:4px;transition:color 0.15s" id="fav-${m.id}"><i class="fas fa-heart"></i></button>
        ${actionBtn}
      </div>
    </div>
  </div>`;
}

// ===================== FAVORITES =====================
function toggleFav(id) {
  const idx = favorites.indexOf(id);
  if (idx === -1) {
    favorites.push(id);
    showToast('Added to favorites!', 'success');
  } else {
    favorites.splice(idx, 1);
    showToast('Removed from favorites', 'info');
  }
  localStorage.setItem('gs_favorites', JSON.stringify(favorites));
  const btn = document.getElementById('fav-' + id);
  if (btn) btn.style.color = favorites.includes(id) ? '#ff1744' : 'var(--text3)';
  if (currentPage === 'favorites') renderFavorites();
}

function renderFavorites() {
  const grid = document.getElementById('favoritesGrid');
  const favMatches = MATCHES.filter(m => favorites.includes(m.id));
  if (favMatches.length === 0) {
    grid.innerHTML = '<div class="fav-empty" style="grid-column:1/-1"><i class="fas fa-heart"></i><h3>No favorites yet</h3><p>Tap the heart icon on any match to save it here.</p></div>';
  } else {
    grid.innerHTML = favMatches.map(m => matchCard(m)).join('');
  }
}

// ===================== HIGHLIGHTS =====================
function renderHighlights() {
  const filter = document.getElementById('highlightFilter')?.value || 'all';
  const grid = document.getElementById('highlightsGrid');
  let items = filter === 'all' ? HIGHLIGHTS : HIGHLIGHTS.filter(h => h.filter === filter || h.league === filter);
  grid.innerHTML = items.map(h => `
    <div class="highlight-card" onclick="openPlayer('${h.title}','${h.league}')">
      <div class="thumbnail">
        <img src="${h.img}" alt="${h.title}" onerror="this.src='https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=225&fit=crop'">
        <span class="duration">${h.duration}</span>
        <div class="play-icon"><i class="fas fa-play"></i></div>
      </div>
      <div class="highlight-info">
        <h4>${h.title}</h4>
        <p>${h.league} &bull; ${h.time}</p>
      </div>
    </div>`).join('');
}

// ===================== NEWS =====================
function renderNews(filter) {
  const grid = document.getElementById('newsGrid');
  let items = filter === 'all' ? NEWS : NEWS.filter(n => n.tag.includes(filter));
  grid.innerHTML = items.map(n => {
    const isFeatured = n.featured && filter === 'all';
    return `<article class="news-card ${isFeatured ? 'featured' : ''}" onclick="openNewsDetail(${n.id})">
      <img src="${n.img}" alt="${n.title}" onerror="this.src='https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop'" style="object-fit:cover;${isFeatured ? 'width:380px;flex-shrink:0;height:auto' : 'width:100%;height:180px'}">
      <div class="news-content">
        <span class="news-tag">${n.tag} News</span>
        ${isFeatured ? '<h3>' + n.title + '</h3>' : '<h4>' + n.title + '</h4>'}
        <p>${n.desc}</p>
        <span class="news-meta"><i class="far fa-clock"></i> ${n.time}</span>
      </div>
    </article>`;
  }).join('');
}

function filterNews(btn, filter) {
  document.querySelectorAll('#newsTabs .tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderNews(filter);
}

function openNewsDetail(id) {
  const n = NEWS.find(x => x.id === id);
  if (!n) return;
  showToast('Opening: ' + n.title.substring(0, 40) + '...', 'info');
}

// ===================== LEAGUES =====================
function renderLeagues() {
  const grid = document.getElementById('leaguesGrid');
  grid.innerHTML = LEAGUES_DATA.map(l => `
    <div class="league-card" onclick="showLeagueMatches('${l.name}')">
      <div class="league-banner" style="background:linear-gradient(135deg,${l.color1},${l.color2})">
        <img src="${l.logo}" alt="${l.name}"
          style="max-height:72px;max-width:150px;object-fit:contain;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.4))"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
        <span style="display:none;font-size:42px">🏆</span>
      </div>
      <div class="league-info">
        <h3>${l.name}</h3>
        <p>${l.country} &bull; ${MATCHES.filter(m => m.league === l.name).length} matches today</p>
      </div>
    </div>`).join('');
}

function showLeagueMatches(league) {
  const section = document.getElementById('leagueMatchesSection');
  const title = document.getElementById('leagueMatchesTitle');
  const grid = document.getElementById('leagueMatchesGrid');
  title.innerHTML = '<i class="fas fa-futbol" style="color:var(--green)"></i> ' + league + ' Matches';
  const matches = MATCHES.filter(m => m.league === league);
  if (matches.length === 0) {
    grid.innerHTML = '<div class="no-results" style="grid-column:1/-1"><i class="fas fa-calendar-times"></i><p>No matches today for this league</p></div>';
  } else {
    grid.innerHTML = matches.map(m => matchCard(m)).join('');
  }
  section.style.display = 'block';
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===================== STANDINGS =====================
let activeStandingsLeague = 'Premier League';

function renderStandings(league) {
  activeStandingsLeague = league;
  const tabs = document.getElementById('standingsTabs');
  tabs.innerHTML = Object.keys(STANDINGS).map(l =>
    `<button class="tab ${l === league ? 'active' : ''}" onclick="renderStandings('${l}')" style="display:flex;align-items:center;gap:6px">
      <img src="${LEAGUE_LOGOS[l] || ''}" alt="${l}" style="width:20px;height:20px;object-fit:contain" onerror="this.style.display='none'">
      ${l}
    </button>`
  ).join('');
  const data = STANDINGS[league];
  const wrap = document.getElementById('standingsTableWrap');
  if (!data) { wrap.innerHTML = '<div class="no-results"><p>No data available</p></div>'; return; }
  const posClass = pos => pos <= 4 ? 'pos-cl' : pos === 5 ? 'pos-el' : pos >= data.length - 2 ? 'pos-rel' : 'pos-norm';
  wrap.innerHTML = `<table class="standings-table">
    <thead><tr>
      <th style="width:40px">#</th>
      <th>Club</th>
      <th>P</th><th>W</th><th>D</th><th>L</th>
      <th>GF</th><th>GA</th><th>GD</th>
      <th>Form</th>
      <th>Pts</th>
    </tr></thead>
    <tbody>
      ${data.map(row => `<tr>
        <td><span class="pos-badge ${posClass(row.pos)}">${row.pos}</span></td>
        <td><div style="display:flex;align-items:center;gap:8px">
          <img class="team-logo-sm" src="${TEAM_LOGOS[row.team] || getTeamLogoUrl(row.team, '1a56db')}" alt="${row.team}" onerror="this.style.display='none'">
          ${row.team}
        </div></td>
        <td>${row.played}</td><td>${row.w}</td><td>${row.d}</td><td>${row.l}</td>
        <td>${row.gf}</td><td>${row.ga}</td>
        <td style="color:${row.gd > 0 ? 'var(--green)' : row.gd < 0 ? 'var(--red)' : 'var(--text2)'}">${row.gd > 0 ? '+' : ''}${row.gd}</td>
        <td><div class="form-badges">${row.form.map(f => `<span class="form-${f.toLowerCase()}">${f}</span>`).join('')}</div></td>
        <td><span class="pts-badge">${row.pts}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

// ===================== SEARCH =====================
const SEARCH_DATA = [
  ...MATCHES.map(m => ({ type:'match', icon:'fa-futbol', text: m.home + ' vs ' + m.away, sub: m.league + ' · ' + m.status, action: () => { navigate('live'); } })),
  ...LEAGUES_DATA.map(l => ({ type:'league', icon:'fa-trophy', text: l.name, sub: l.country, action: () => { navigate('leagues'); setTimeout(() => showLeagueMatches(l.name), 100); } })),
  ...NEWS.slice(0, 4).map(n => ({ type:'news', icon:'fa-newspaper', text: n.title, sub: n.tag + ' · ' + n.time, action: () => { navigate('news'); } })),
];

document.getElementById('searchInput').addEventListener('input', function () {
  const q = this.value.trim().toLowerCase();
  const results = document.getElementById('searchResults');
  if (!q) { results.classList.remove('show'); return; }
  const matches = SEARCH_DATA.filter(d => d.text.toLowerCase().includes(q)).slice(0, 7);
  if (matches.length === 0) {
    results.innerHTML = '<div class="search-item"><div class="search-item-text">No results found</div></div>';
  } else {
    results.innerHTML = matches.map((d, i) =>
      `<div class="search-item" onclick="selectSearch(${i})">
        <div class="search-item-icon"><i class="fas ${d.icon}"></i></div>
        <div><div class="search-item-text">${d.text}</div><div class="search-item-sub">${d.sub}</div></div>
      </div>`
    ).join('');
    window._searchData = matches;
  }
  results.classList.add('show');
});

function selectSearch(i) {
  const item = window._searchData?.[i];
  if (item) {
    item.action();
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.remove('show');
  }
}

document.addEventListener('click', e => {
  if (!e.target.closest('.nav-search')) document.getElementById('searchResults').classList.remove('show');
});

// ===================== PLAYER =====================
function openPlayer(title, league) {
  document.getElementById('playerTitle').textContent = title || 'Match';
  document.getElementById('playerOverlay').classList.add('show');
  playing = true;
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  document.getElementById('playerOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function closePlayerOutside(e) {
  if (e.target.id === 'playerOverlay') closePlayer();
}

function togglePlay() {
  playing = !playing;
  document.getElementById('playMainBtn').innerHTML = playing ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
}

function toggleMute(btn) {
  const i = btn.querySelector('i');
  i.classList.toggle('fa-volume-up');
  i.classList.toggle('fa-volume-mute');
}

function seekPlayer(e) {
  const bar = document.getElementById('playerProgress');
  const pct = (e.offsetX / bar.clientWidth) * 100;
  document.getElementById('playerProgressFill').style.width = pct + '%';
}

function openHighlight(title) {
  openPlayer(title + ' — Highlights', 'Highlights');
}

// ===================== NOTIFICATIONS =====================
document.getElementById('notificationBtn').addEventListener('click', function (e) {
  e.stopPropagation();
  document.getElementById('notifPanel').classList.toggle('show');
  document.getElementById('userDropdown').classList.remove('show');
});

function markAllRead() {
  document.querySelectorAll('.notif-dot').forEach(d => { d.classList.add('read'); });
  document.getElementById('notifBadge').textContent = '0';
  document.getElementById('notifBadge').style.display = 'none';
  showToast('All notifications marked as read', 'success');
}

document.getElementById('userAvatarBtn').addEventListener('click', function (e) {
  e.stopPropagation();
  document.getElementById('userDropdown').classList.toggle('show');
  document.getElementById('notifPanel').classList.remove('show');
});

document.addEventListener('click', function (e) {
  if (!e.target.closest('.user-menu')) document.getElementById('userDropdown').classList.remove('show');
  if (!e.target.closest('#notificationBtn') && !e.target.closest('#notifPanel')) document.getElementById('notifPanel').classList.remove('show');
});

// ===================== SIDEBAR =====================
function openSidebar() {
  document.getElementById('mobileSidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('show');
}

function closeSidebar() {
  document.getElementById('mobileSidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}

document.getElementById('mobileMenuBtn').addEventListener('click', openSidebar);
document.getElementById('closeSidebarBtn').addEventListener('click', closeSidebar);
document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);

document.querySelectorAll('.mobile-nav a').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    navigate(this.dataset.page);
  });
});

// ===================== TOAST =====================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  t.innerHTML = `<i class="fas ${icons[type]}"></i> ${msg}`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function addReminder(id) {
  const m = MATCHES.find(x => x.id === id);
  showToast('Reminder set for ' + (m ? m.home + ' vs ' + m.away : 'match') + '!', 'success');
}

// ===================== INIT =====================
renderMatches();
renderLeagues();
renderHighlights();
renderNews('all');

// Simulate live match minute updates
setInterval(() => {
  MATCHES.filter(m => m.status === 'live').forEach(m => {
    const min = parseInt(m.time.replace("'", ''));
    if (!isNaN(min)) {
      m.time = (min + 1) + "'";
      const card = document.getElementById('match-' + m.id);
      if (card) {
        const statEl = card.querySelector('.match-status.live');
        if (statEl) statEl.innerHTML = m.time;
      }
    }
  });
}, 60000);