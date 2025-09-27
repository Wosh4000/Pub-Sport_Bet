import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBetting } from '../../context/BettingContext';
import OddsTable from '../../components/OddsTable';
import Card from '../../components/Card';
import Button from '../../components/Button';

const MatchList = ({ onMatchSelect, onBetClick }) => {
  const { isAuthenticated } = useAuth();
  const { addToBetSlip, betSlip } = useBetting();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSport, setSelectedSport] = useState('football');
  const [selectedLeague, setSelectedLeague] = useState('all');

  const sports = [
    { id: 'football', name: 'Football', icon: '⚽' },
    { id: 'basketball', name: 'Basketball', icon: '🏀' },
    { id: 'tennis', name: 'Tennis', icon: '🎾' },
    { id: 'baseball', name: 'Baseball', icon: '⚾' }
  ];

  const leagues = {
    football: [
      { id: 'all', name: 'All Leagues' },
      { id: 'premier-league', name: 'Premier League' },
      { id: 'la-liga', name: 'La Liga' },
      { id: 'bundesliga', name: 'Bundesliga' },
      { id: 'serie-a', name: 'Serie A' }
    ],
    basketball: [
      { id: 'all', name: 'All Leagues' },
      { id: 'nba', name: 'NBA' },
      { id: 'euroleague', name: 'EuroLeague' }
    ],
    tennis: [
      { id: 'all', name: 'All Tournaments' },
      { id: 'atp', name: 'ATP' },
      { id: 'wta', name: 'WTA' }
    ],
    baseball: [
      { id: 'all', name: 'All Leagues' },
      { id: 'mlb', name: 'MLB' }
    ]
  };

  const betting = useBetting();

  useEffect(() => {
    // If on-chain games available in context, use them; otherwise fetch mock list
    if (betting?.games && betting.games.length > 0) {
      setMatches(betting.games);
      setLoading(false);
    } else {
      fetchMatches();
    }
  }, [selectedSport, selectedLeague, betting?.games]);
  
  // Sync when context.games changes
  useEffect(() => {
    if (betting?.games && betting.games.length > 0) {
      setMatches(betting.games);
    }
  }, [betting?.games]);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockMatches = [
        {
          id: 1,
          homeTeam: 'Manchester United',
          awayTeam: 'Liverpool',
          league: 'Premier League',
          startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          // Use decimal (e.g. 1.80) odds for payout math
          odds: { home: 1.80, draw: 2.40, away: 1.50 }
        },
        {
          id: 2,
          homeTeam: 'Barcelona',
          awayTeam: 'Real Madrid',
          league: 'La Liga',
          startTime: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
          odds: { home: 2.00, draw: 2.20, away: 1.60 }
        },
        {
          id: 3,
          homeTeam: 'Bayern Munich',
          awayTeam: 'Borussia Dortmund',
          league: 'Bundesliga',
          startTime: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(),
          odds: { home: 1.70, draw: 2.50, away: 1.80 }
        }
      ];
      
      setMatches(mockMatches);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  const handleBetClick = (match, selection) => {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated (use react-router)
      navigate('/login');
      return;
    }

    const bet = {
      matchId: match.id,
      match: `${match.homeTeam} vs ${match.awayTeam}`,
      selection: selection === 'home' ? match.homeTeam : selection === 'away' ? match.awayTeam : 'Draw',
      odds: match.odds[selection],
      league: match.league,
      startTime: match.startTime
    };

    // Add to bet slip
    addToBetSlip(bet);
    
    // Call the original callback if provided
    onBetClick?.(bet);
  };

  if (loading) {
    return (
      <Card className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading matches...</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Sport Selection */}
      <Card>
        <div className="flex flex-wrap gap-2">
          {sports.map((sport) => (
            <Button
              key={sport.id}
              variant={selectedSport === sport.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => {
                setSelectedSport(sport.id);
                setSelectedLeague('all');
              }}
            >
              {sport.icon} {sport.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* League Selection */}
      <Card>
        <div className="flex flex-wrap gap-2">
          {leagues[selectedSport]?.map((league) => (
            <Button
              key={league.id}
              variant={selectedLeague === league.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedLeague(league.id)}
            >
              {league.name}
            </Button>
          ))}
        </div>
      </Card>

      {/* Matches Table */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {sports.find(s => s.id === selectedSport)?.name} Matches
        </h3>
        <OddsTable 
          matches={matches} 
          onBetClick={handleBetClick}
        />
      </Card>
    </div>
  );
};

export default MatchList;