import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBetting } from '../../context/BettingContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { calculatePayout } from '../../utils/calculatePayout';
import { validateStake } from '../../utils/validateInput';

const BetForm = ({ bet, onPlaceBet, onCancel }) => {
  const { user, wallet, isAuthenticated } = useAuth();
  const { placeBet, placeAccumulatorBet, bettingLimits, isLoading } = useBetting();
  const [stake, setStake] = useState('');
  const [betType, setBetType] = useState('single');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculatePotentialWin = () => {
    const stakeAmount = parseFloat(stake) || 0;
    const odds = parseFloat(bet.odds) || 0;
    const payout = calculatePayout(stakeAmount, odds);
    return payout.totalReturn;
  };

  const getAvailableBalance = () => {
    if (user?.isWalletUser && wallet.isConnected) {
      return parseFloat(wallet.balance) || 0;
    }
    return user?.balance || 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Check authentication
    if (!isAuthenticated) {
      setError('Please log in to place bets');
      setIsSubmitting(false);
      return;
    }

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
        ...bet,
        stake: stakeAmount,
        betType,
        potentialWin: calculatePotentialWin(),
        timestamp: new Date().toISOString(),
        userId: user.id,
        userAddress: user.isWalletUser ? user.address : null,
        authMethod: user.isWalletUser ? 'metamask' : 'traditional'
      };

      let result;
      if (betType === 'single') {
        result = await placeBet(betData);
      } else {
        result = await placeAccumulatorBet([betData]);
      }

      onPlaceBet?.(result);
    } catch (err) {
      setError(err.message || 'Failed to place bet');
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickStakes = [10, 25, 50, 100, 250, 500];

  return (
    <Card title="Place Your Bet" className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Bet Details */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Bet Details</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Match:</span>
              <span className="font-medium">{bet.match}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Selection:</span>
              <span className="font-medium">{bet.selection}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Odds:</span>
              <span className="font-medium text-blue-600">+{bet.odds}</span>
            </div>
          </div>
        </div>

        {/* Bet Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bet Type
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="betType"
                value="single"
                checked={betType === 'single'}
                onChange={(e) => setBetType(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm">Single Bet</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="betType"
                value="accumulator"
                checked={betType === 'accumulator'}
                onChange={(e) => setBetType(e.target.value)}
                className="mr-2"
              />
              <span className="text-sm">Add to Accumulator</span>
            </label>
          </div>
        </div>

        {/* Balance Display */}
        <div className="bg-gray-50 p-3 rounded-lg">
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

        {/* Stake Amount */}
        <div>
          <label htmlFor="stake" className="block text-sm font-medium text-gray-700 mb-2">
            Stake Amount {user?.isWalletUser ? '(ETH)' : '($)'}
          </label>
          <input
            type="number"
            id="stake"
            value={stake}
            onChange={(e) => setStake(e.target.value)}
            placeholder={`Enter stake amount in ${user?.isWalletUser ? 'ETH' : 'USD'}`}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            min="0"
            step={user?.isWalletUser ? "0.001" : "0.01"}
            max={getAvailableBalance()}
            required
          />
          <div className="mt-1 text-xs text-gray-500">
            Min: {bettingLimits.minBet} {user?.isWalletUser ? 'ETH' : '$'} | Max: {bettingLimits.maxBet} {user?.isWalletUser ? 'ETH' : '$'}
          </div>
        </div>

        {/* Quick Stake Buttons */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Quick Stake
          </label>
          <div className="grid grid-cols-3 gap-2">
            {quickStakes.map((amount) => {
              const displayAmount = user?.isWalletUser ? (amount / 1000).toFixed(3) : amount;
              const isDisabled = amount > getAvailableBalance();
              
              return (
                <Button
                  key={amount}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setStake(displayAmount)}
                  className="text-xs"
                  disabled={isDisabled}
                >
                  {user?.isWalletUser ? `${displayAmount} ETH` : `$${amount}`}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Potential Win Display */}
        {stake && (
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Stake:</span>
                <span className="font-medium">
                  {user?.isWalletUser ? `${parseFloat(stake).toFixed(4)} ETH` : `$${parseFloat(stake).toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Potential Win:</span>
                <span className="font-bold text-blue-900">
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

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={!stake || parseFloat(stake) <= 0 || isSubmitting || isLoading || !isAuthenticated}
            className="flex-1"
            variant="success"
          >
            {isSubmitting ? 'Placing Bet...' : 'Place Bet'}
          </Button>
        </div>
      </form>

      {/* Terms and Conditions */}
      <div className="mt-6 text-xs text-gray-500 text-center">
        <p>
          By placing this bet, you agree to our{' '}
          <a href="#" className="text-blue-600 hover:text-blue-500">Terms and Conditions</a>
          {' '}and confirm that you are 18+ years old.
        </p>
      </div>
    </Card>
  );
};

export default BetForm;
