import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBetting } from '../context/BettingContext';
import MatchList from '../features/betting/MatchList';
import BetSlip from '../components/BetSlip';
import Card from '../components/Card';

const Sports = () => {
  const { isAuthenticated, user, wallet } = useAuth();
  const { betSlip, removeFromBetSlip, clearBetSlip, placeBet, placeAccumulatorBet } = useBetting();
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleBetClick = (bet) => {
    // Bet is automatically added to bet slip by MatchList component
    console.log('Bet clicked:', bet);
  };

  const handleRemoveBet = (index) => {
    removeFromBetSlip(index);
  };

  const handlePlaceBet = async (betData) => {
    try {
      if (betData.bets && betData.bets.length > 1) {
        // Accumulator bet
        await placeAccumulatorBet(betData);
      } else {
        // Single bet
        await placeBet(betData);
      }
      
      setShowSuccessMessage(true);
      setTimeout(() => setShowSuccessMessage(false), 3000);
    } catch (error) {
      console.error('Failed to place bet:', error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Sports Betting</h1>
        <p className="text-lg text-gray-600">
          Bet on your favorite sports with the best odds in the market
        </p>
        
        {/* Authentication Status */}
        {isAuthenticated ? (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm text-green-800">
                Logged in as {user?.isWalletUser ? 'Wallet User' : user?.email}
                {user?.isWalletUser && wallet.isConnected && (
                  <span className="ml-2 text-xs text-green-600">
                    ({wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'N/A'})
                  </span>
                )}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
                <span className="text-sm text-yellow-800">
                  Please log in to place bets
                </span>
              </div>
              <a 
                href="/login" 
                className="text-sm text-yellow-700 hover:text-yellow-600 font-medium"
              >
                Login →
              </a>
            </div>
          </div>
        )}

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm text-green-800">
                Bet placed successfully!
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <MatchList 
            onMatchSelect={(matchId) => console.log('Selected match:', matchId)}
            onBetClick={handleBetClick}
          />
        </div>

        {/* Bet Slip Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <BetSlip
              bets={betSlip}
              onRemoveBet={handleRemoveBet}
              onPlaceBet={handlePlaceBet}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sports;
