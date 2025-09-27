import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const Casino = () => {
  const [selectedGame, setSelectedGame] = useState(null);

  const casinoGames = [
    {
      id: 1,
      name: 'Blackjack',
      description: 'Classic card game with the best odds',
      image: '🃏',
      minBet: 5,
      maxBet: 1000,
      rtp: '99.5%'
    },
    {
      id: 2,
      name: 'Roulette',
      description: 'Spin the wheel and win big',
      image: '🎰',
      minBet: 1,
      maxBet: 500,
      rtp: '97.3%'
    },
    {
      id: 3,
      name: 'Poker',
      description: 'Texas Hold\'em and more variants',
      image: '🃏',
      minBet: 10,
      maxBet: 2000,
      rtp: '98.1%'
    },
    {
      id: 4,
      name: 'Slots',
      description: 'Hundreds of slot games available',
      image: '🎰',
      minBet: 0.25,
      maxBet: 100,
      rtp: '96.8%'
    },
    {
      id: 5,
      name: 'Baccarat',
      description: 'Elegant card game for high rollers',
      image: '🃏',
      minBet: 25,
      maxBet: 5000,
      rtp: '98.9%'
    },
    {
      id: 6,
      name: 'Live Dealer',
      description: 'Real dealers, real-time action',
      image: '🎥',
      minBet: 5,
      maxBet: 1000,
      rtp: '97.5%'
    }
  ];

  const handlePlayGame = (game) => {
    setSelectedGame(game);
    // In a real app, this would redirect to the game or open a modal
    console.log('Playing game:', game.name);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Casino Games</h1>
        <p className="text-lg text-gray-600">
          Experience the thrill of casino gaming with our wide selection of games
        </p>
      </div>

      {/* Featured Games */}
      <Card className="mb-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Featured Games</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-6 rounded-lg">
              <div className="text-4xl mb-2">🎰</div>
              <h3 className="text-xl font-bold mb-2">Mega Slots</h3>
              <p className="text-blue-100 mb-4">Progressive jackpot slots with massive prizes</p>
              <Button variant="outline" className="border-white text-black hover:bg-white hover:text-blue-600">
                Play Now
              </Button>
            </div>
            
            <div className="bg-gradient-to-br from-green-500 to-teal-600 text-white p-6 rounded-lg">
              <div className="text-4xl mb-2">🃏</div>
              <h3 className="text-xl font-bold mb-2">Live Blackjack</h3>
              <p className="text-green-100 mb-4">Real dealers, real cards, real excitement</p>
              <Button variant="outline" className="border-white text-black hover:bg-white hover:text-green-600">
                Play Now
              </Button>
            </div>
            
            <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-6 rounded-lg">
              <div className="text-4xl mb-2">🎲</div>
              <h3 className="text-xl font-bold mb-2">Live Roulette</h3>
              <p className="text-red-100 mb-4">European and American roulette tables</p>
              <Button variant="outline" className="border-white text-black hover:bg-white hover:text-red-600">
                Play Now
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* All Games */}
      <Card>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">All Casino Games</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {casinoGames.map((game) => (
            <div key={game.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="text-center">
                <div className="text-4xl mb-4">{game.image}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{game.name}</h3>
                <p className="text-gray-600 mb-4">{game.description}</p>
                
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Min Bet:</span>
                    <span className="font-medium">${game.minBet}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Max Bet:</span>
                    <span className="font-medium">${game.maxBet}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">RTP:</span>
                    <span className="font-medium text-green-600">{game.rtp}</span>
                  </div>
                </div>
                
                <Button
                  onClick={() => handlePlayGame(game)}
                  className="w-full"
                  variant="primary"
                >
                  Play {game.name}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Casino Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Fair Gaming</h3>
          <p className="text-gray-600">
            All games are certified fair and use provably fair technology
          </p>
        </Card>
        
        <Card className="text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Instant Payouts</h3>
          <p className="text-gray-600">
            Win and withdraw instantly with our blockchain technology
          </p>
        </Card>
        
        <Card className="text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
          <p className="text-gray-600">
            Our support team is available around the clock to help you
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Casino;
