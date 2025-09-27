import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const MatchDetails = ({ matchId, onBack }) => {
  const [match, setMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBet, setSelectedBet] = useState(null);

  useEffect(() => {
    fetchMatchDetails();
  }, [matchId]);

  const fetchMatchDetails = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockMatch = {
        id: matchId,
        homeTeam: 'Manchester United',
        awayTeam: 'Liverpool',
        league: 'Premier League',
        startTime: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
        venue: 'Old Trafford',
        referee: 'Michael Oliver',
        weather: 'Clear, 15°C',
        odds: {
          home: 1.80,
          draw: 2.40,
          away: 1.50,
          over25: 1.90,
          under25: 1.80,
          bothTeamsScore: 1.60,
          homeTeamToScore: 1.20,
          awayTeamToScore: 1.30
        },
        statistics: {
          homeWins: 12,
          draws: 8,
          awayWins: 10,
          homeGoals: 28,
          awayGoals: 25,
          homeConceded: 18,
          awayConceded: 22
        },
        recentForm: {
          home: ['W', 'D', 'W', 'L', 'W'],
          away: ['L', 'W', 'W', 'D', 'L']
        }
      };
      
      setMatch(mockMatch);
    } catch (error) {
      console.error('Error fetching match details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBetSelection = (betType, odds) => {
    setSelectedBet({ betType, odds });
  };

  const formatTime = (dateTime) => {
    return new Date(dateTime).toLocaleString();
  };

  if (loading) {
    return (
      <Card className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading match details...</p>
      </Card>
    );
  }

  if (!match) {
    return (
      <Card className="text-center py-12">
        <p className="text-gray-600">Match not found</p>
        <Button onClick={onBack} className="mt-4">Go Back</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button onClick={onBack} variant="outline">
        ← Back to Matches
      </Button>

      {/* Match Header */}
      <Card>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {match.homeTeam} vs {match.awayTeam}
          </h1>
          <p className="text-gray-600 mb-4">{match.league}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
            <div>
              <span className="font-medium">Kick-off:</span><br />
              {formatTime(match.startTime)}
            </div>
            <div>
              <span className="font-medium">Venue:</span><br />
              {match.venue}
            </div>
            <div>
              <span className="font-medium">Referee:</span><br />
              {match.referee}
            </div>
            <div>
              <span className="font-medium">Weather:</span><br />
              {match.weather}
            </div>
          </div>
        </div>
      </Card>

      {/* Match Statistics */}
      <Card title="Match Statistics">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Head-to-Head</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>{match.homeTeam} wins:</span>
                <span className="font-medium">{match.statistics.homeWins}</span>
              </div>
              <div className="flex justify-between">
                <span>Draws:</span>
                <span className="font-medium">{match.statistics.draws}</span>
              </div>
              <div className="flex justify-between">
                <span>{match.awayTeam} wins:</span>
                <span className="font-medium">{match.statistics.awayWins}</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Season Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>{match.homeTeam} goals:</span>
                <span className="font-medium">{match.statistics.homeGoals}</span>
              </div>
              <div className="flex justify-between">
                <span>{match.awayTeam} goals:</span>
                <span className="font-medium">{match.statistics.awayGoals}</span>
              </div>
              <div className="flex justify-between">
                <span>{match.homeTeam} conceded:</span>
                <span className="font-medium">{match.statistics.homeConceded}</span>
              </div>
              <div className="flex justify-between">
                <span>{match.awayTeam} conceded:</span>
                <span className="font-medium">{match.statistics.awayConceded}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Form */}
      <Card title="Recent Form">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">{match.homeTeam}</h4>
            <div className="flex space-x-1">
              {match.recentForm.home.map((result, index) => (
                <span
                  key={index}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    result === 'W' ? 'bg-green-500 text-white' :
                    result === 'D' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}
                >
                  {result}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">{match.awayTeam}</h4>
            <div className="flex space-x-1">
              {match.recentForm.away.map((result, index) => (
                <span
                  key={index}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    result === 'W' ? 'bg-green-500 text-white' :
                    result === 'D' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}
                >
                  {result}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Betting Options */}
      <Card title="Betting Options">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Match Result</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleBetSelection('home', match.odds.home)}
                className={`w-full p-3 rounded text-left ${
                  selectedBet?.betType === 'home' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between">
                  <span>{match.homeTeam}</span>
                  <span className="font-bold text-blue-600">+{match.odds.home}</span>
                </div>
              </button>
              
              <button
                onClick={() => handleBetSelection('draw', match.odds.draw)}
                className={`w-full p-3 rounded text-left ${
                  selectedBet?.betType === 'draw' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between">
                  <span>Draw</span>
                  <span className="font-bold text-blue-600">+{match.odds.draw}</span>
                </div>
              </button>
              
              <button
                onClick={() => handleBetSelection('away', match.odds.away)}
                className={`w-full p-3 rounded text-left ${
                  selectedBet?.betType === 'away' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between">
                  <span>{match.awayTeam}</span>
                  <span className="font-bold text-blue-600">+{match.odds.away}</span>
                </div>
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Other Markets</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleBetSelection('over25', match.odds.over25)}
                className={`w-full p-3 rounded text-left ${
                  selectedBet?.betType === 'over25' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between">
                  <span>Over 2.5 Goals</span>
                  <span className="font-bold text-blue-600">+{match.odds.over25}</span>
                </div>
              </button>
              
              <button
                onClick={() => handleBetSelection('bothTeamsScore', match.odds.bothTeamsScore)}
                className={`w-full p-3 rounded text-left ${
                  selectedBet?.betType === 'bothTeamsScore' ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex justify-between">
                  <span>Both Teams to Score</span>
                  <span className="font-bold text-blue-600">+{match.odds.bothTeamsScore}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default MatchDetails;
