import api from './api';

// Sports API service for fetching matches, odds, and scores
export const sportsApi = {
  // Get all available sports
  getSports: async () => {
    try {
      const response = await api.get('/sports');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch sports: ${error.message}`);
    }
  },

  // Get leagues for a specific sport
  getLeagues: async (sportId) => {
    try {
      const response = await api.get(`/sports/${sportId}/leagues`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch leagues: ${error.message}`);
    }
  },

  // Get matches for a specific league or sport
  getMatches: async (params = {}) => {
    try {
      const response = await api.get('/matches', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch matches: ${error.message}`);
    }
  },

  // Get specific match details
  getMatchDetails: async (matchId) => {
    try {
      const response = await api.get(`/matches/${matchId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch match details: ${error.message}`);
    }
  },

  // Get live scores
  getLiveScores: async () => {
    try {
      const response = await api.get('/matches/live');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch live scores: ${error.message}`);
    }
  },

  // Get odds for a specific match
  getOdds: async (matchId) => {
    try {
      const response = await api.get(`/matches/${matchId}/odds`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch odds: ${error.message}`);
    }
  },

  // Get match statistics
  getMatchStats: async (matchId) => {
    try {
      const response = await api.get(`/matches/${matchId}/stats`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch match statistics: ${error.message}`);
    }
  },

  // Get team information
  getTeamInfo: async (teamId) => {
    try {
      const response = await api.get(`/teams/${teamId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch team info: ${error.message}`);
    }
  },

  // Get upcoming matches
  getUpcomingMatches: async (limit = 10) => {
    try {
      const response = await api.get('/matches/upcoming', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch upcoming matches: ${error.message}`);
    }
  },

  // Search matches
  searchMatches: async (query) => {
    try {
      const response = await api.get('/matches/search', {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to search matches: ${error.message}`);
    }
  }
};

export default sportsApi;
