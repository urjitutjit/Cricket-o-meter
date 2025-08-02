import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Match API calls
export const matchAPI = {
  getAllMatches: () => api.get('/matches'),
  getMatchById: (id) => api.get(`/matches/${id}`),
  getLiveMatches: () => api.get('/matches/live'),
  getUpcomingMatches: () => api.get('/matches/upcoming'),
  getRecentMatches: () => api.get('/matches/recent'),
  getMatchesByTeam: (team) => api.get(`/matches/team/${team}`),
  searchMatches: (keyword) => api.get(`/matches/search?keyword=${keyword}`),
  updateLiveScore: (id, scoreData) => api.put(`/matches/${id}/live-score`, null, { params: scoreData }),
  createMatch: (matchData) => api.post('/matches', matchData),
  updateMatch: (id, matchData) => api.put(`/matches/${id}`, matchData),
  deleteMatch: (id) => api.delete(`/matches/${id}`),
};

// Player Stats API calls
export const playerStatsAPI = {
  getAllPlayerStats: () => api.get('/player-stats'),
  getPlayerStatsById: (id) => api.get(`/player-stats/${id}`),
  getPlayerStatsByMatch: (matchId) => api.get(`/player-stats/match/${matchId}`),
  getPlayerStatsByName: (playerName) => api.get(`/player-stats/player/${playerName}`),
  getPlayerStatsByTeam: (team) => api.get(`/player-stats/team/${team}`),
  getPlayerHistory: (playerName) => api.get(`/player-stats/player/${playerName}/history`),
  getTopScorers: () => api.get('/player-stats/top-scorers'),
  getTopWicketTakers: () => api.get('/player-stats/top-wicket-takers'),
  getBestStrikeRates: () => api.get('/player-stats/best-strike-rates'),
  getTeamStats: (matchId, team) => api.get(`/player-stats/match/${matchId}/team/${team}`),
  createPlayerStats: (statsData) => api.post('/player-stats', statsData),
  updatePlayerStats: (id, statsData) => api.put(`/player-stats/${id}`, statsData),
  deletePlayerStats: (id) => api.delete(`/player-stats/${id}`),
};

export default api;
