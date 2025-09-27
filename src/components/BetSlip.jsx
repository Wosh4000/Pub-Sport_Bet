import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import bettingService from '../services/bettingService';
import { useBetting } from '../context/BettingContext';
import Button from './Button';
import { calculateAccumulatorPayout } from '../utils/calculatePayout';
import { validateStake } from '../utils/validateInput';

const BetSlip = ({ bets = [], onRemoveBet, onPlaceBet }) => {
  const { user, wallet, isAuthenticated } = useAuth();
  const { placeAccumulatorBet, bettingLimits, isLoading } = useBetting();
  const navigate = useNavigate();
  const [stake, setStake] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculatePotentialWin = () => {
    const stakeAmount = parseFloat(stake) || 0;
    const oddsArray = bets.map(bet => parseFloat(bet.odds) || 0);
    const payout = calculateAccumulatorPayout(stakeAmount, oddsArray);
    return payout.totalReturn;
  };

  const getAvailableBalance = () => {
    if (user?.isWalletUser && wallet.isConnected) {
      return parseFloat(wallet.balance) || 0;
    }
    return user?.balance || 0;
  };

  const handlePlaceBet = async () => {
    if (bets.length === 0 || !stake || !isAuthenticated) return;
    
    setError('');
    setIsSubmitting(true);

    const stakeAmount = parseFloat(stake);
    
    // Validate stake
    const validation = validateStake(
      stakeAmount, 
      bettingLimits.minBet, 
      bettingLimits.maxBet, 
      getAvailableBalance()
    );
    
    if (!validation.isValid) {
      setError(validation.message);
      setIsSubmitting(false);
      return;
    }
    
    try {
      const betData = {
        bets: bets.map(bet => ({
          matchId: bet.matchId,
          selection: bet.selection,
          odds: bet.odds,
          match: bet.match
        })),
        stake: stakeAmount,
        potentialWin: calculatePotentialWin(),
        userId: user.id,
        userAddress: user.isWalletUser ? user.address : null,
        authMethod: user.isWalletUser ? 'metamask' : 'traditional',
        timestamp: new Date().toISOString()
      };
      
      // If user is using a wallet and there's a single bet, place on-chain for demo
      if (user?.isWalletUser && bets.length === 1) {
        const single = bets[0];
        const receipt = await bettingService.placeBetOnChain(single.matchId, single.selection === single.home ? 1 : 2, stakeAmount);
        onPlaceBet?.(receipt);
      } else {
        const result = await placeAccumulatorBet(betData);
        onPlaceBet?.(result);
      }
      setStake(''); // Clear stake after successful bet
    } catch (err) {
      setError(err.message || 'Failed to place bet');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Bet Slip</h3>
      
      {!isAuthenticated ? (
        <div className="text-center py-8">
          <p className="text-gray-500 mb-4">Please log in to place bets</p>
          <Button 
            onClick={() => navigate('/login')}
            className="w-full"
          >
            Login to Bet
          </Button>
        </div>
      ) : bets.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No bets selected</p>
      ) : (
        <>
          {/* Balance Display */}
          <div className="bg-gray-50 p-3 rounded-lg mb-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Available Balance:</span>
              <span className="font-semibold text-gray-900">
                {user?.isWalletUser ? `${getAvailableBalance().toFixed(4)} ETH` : `$${getAvailableBalance().toFixed(2)}`}
              </span>
            </div>
            {user?.isWalletUser && wallet.isConnected && (
              <div className="flex justify-between items-center text-xs mt-1">
                <span className="text-gray-500">Wallet:</span>
                <span className="text-gray-600 font-mono">
                  {wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'N/A'}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-3 mb-4">
            {bets.map((bet, index) => {
              const key = `${bet.matchId}-${bet.selection}`;
              return (
              <div key={key} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {bet.match}
                  </p>
                  <p className="text-xs text-gray-600">
                    {bet.selection} @ {bet.odds}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveBet(index)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  ×
                </button>
              </div>
              );
            })}
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stake Amount {user?.isWalletUser ? '(ETH)' : '($)'}
            </label>
            <input
              type="number"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
              placeholder={`Enter stake amount in ${user?.isWalletUser ? 'ETH' : 'USD'}`}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step={user?.isWalletUser ? "0.001" : "0.01"}
              max={getAvailableBalance()}
            />
            <div className="mt-1 text-xs text-gray-500">
              Min: {bettingLimits.minBet} {user?.isWalletUser ? 'ETH' : '$'} | Max: {bettingLimits.maxBet} {user?.isWalletUser ? 'ETH' : '$'}
            </div>
          </div>
          
          {stake && (
            <div className="mb-4 p-3 bg-blue-50 rounded">
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Stake:</span>
                  <span className="font-medium">
                    {user?.isWalletUser ? `${parseFloat(stake).toFixed(4)} ETH` : `$${parseFloat(stake).toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Potential Win:</span>
                  <span className="font-semibold text-blue-900">
                    {user?.isWalletUser ? `${calculatePotentialWin().toFixed(4)} ETH` : `$${calculatePotentialWin().toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Profit:</span>
                  <span className="font-medium text-green-600">
                    {user?.isWalletUser ? `${(calculatePotentialWin() - parseFloat(stake)).toFixed(4)} ETH` : `$${(calculatePotentialWin() - parseFloat(stake)).toFixed(2)}`}
                  </span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
              {error}
            </div>
          )}
          
          <Button
            onClick={handlePlaceBet}
            disabled={bets.length === 0 || !stake || isSubmitting || isLoading}
            className="w-full"
            variant="success"
          >
            {isSubmitting ? 'Placing Bet...' : 'Place Accumulator Bet'}
          </Button>
        </>
      )}
    </div>
  );
};

export default BetSlip;
