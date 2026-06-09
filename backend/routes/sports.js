const express = require('express');
const axios = require('axios');
const { query } = require('../db');
const { optionalAuth } = require('../middleware/auth');
const redis = require('../redis');
const config = require('../config');

const router = express.Router();

const LEAGUE_IDS = {
  'Premier League': '4328',
  'La Liga': '4335',
  'Bundesliga': '4331',
  'Serie A': '4332',
  'Ligue 1': '4334',
  'Champions League': '4480',
};

async function fetchSportsApi(path) {
  const cacheKey = `sports:${path}`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const url = `${config.sportsApi.url}${path}`;
  const res = await axios.get(url, { timeout: 10000 });
  await redis.set(cacheKey, res.data, 60); // Cache 60 seconds for live scores
  return res.data;
}

// GET /api/sports/matches/today
router.get('/matches/today', optionalAuth, async (req, res, next) => {
  try {
    const date = new Date().toISOString().split('T')[0];
    const requests = Object.entries(LEAGUE_IDS).map(async ([name, id]) => {
      try {
        const data = await fetchSportsApi(`/eventsday.php?d=${date}&l=${id}`);
        return { name, events: data?.events || [] };
      } catch {
        return { name, events: [] };
      }
    });

    const results = await Promise.all(requests);
    const matches = results.flatMap(r =>
      r.events.map(e => ({
        id: e.idEvent,
        home: e.strHomeTeam,
        away: e.strAwayTeam,
        homeScore: e.intHomeScore,
        awayScore: e.intAwayScore,
        league: r.name,
        status: e.strStatus,
        time: e.strTime,
        date: e.dateEvent,
        venue: e.strVenue,
        homeLogo: e.strHomeTeamBadge,
        awayLogo: e.strAwayTeamBadge,
      }))
    );

    res.json({ matches, date, source: 'thesportsdb' });
  } catch (err) { next(err); }
});

// GET /api/sports/standings/:league
router.get('/standings/:league', optionalAuth, async (req, res, next) => {
  try {
    const league = req.params.league;
    const id = LEAGUE_IDS[league];
    if (!id) return res.status(400).json({ error: 'Unknown league' });

    const data = await fetchSportsApi(`/lookuptable.php?l=${id}&s=2024-2025`);
    const standings = (data?.table || []).map((s, i) => ({
      pos: i + 1,
      team: s.strTeam,
      logo: s.strTeamBadge,
      played: parseInt(s.intPlayed) || 0,
      win: parseInt(s.intWin) || 0,
      draw: parseInt(s.intDraw) || 0,
      loss: parseInt(s.intLoss) || 0,
      gf: parseInt(s.intGoalsFor) || 0,
      ga: parseInt(s.intGoalsAgainst) || 0,
      gd: parseInt(s.intGoalDifference) || 0,
      pts: parseInt(s.intPoints) || 0,
    }));

    res.json({ league, standings });
  } catch (err) { next(err); }
});

// GET /api/sports/leagues
router.get('/leagues', async (req, res) => {
  const leagues = [
    { name: 'Premier League', country: 'England', id: '4328' },
    { name: 'La Liga', country: 'Spain', id: '4335' },
    { name: 'Bundesliga', country: 'Germany', id: '4331' },
    { name: 'Serie A', country: 'Italy', id: '4332' },
    { name: 'Ligue 1', country: 'France', id: '4334' },
    { name: 'Champions League', country: 'Europe', id: '4480' },
  ];
  res.json({ leagues });
});

module.exports = router;
