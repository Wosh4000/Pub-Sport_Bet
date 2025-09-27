import { useContext } from 'react';
import BettingContext from '../context/BettingContext';

// Custom hook for betting functionality
export const useBetting = () => {
  const context = useContext(BettingContext);
  
  if (!context) {
    throw new Error('useBetting must be used within a BettingProvider');
  }
  
  return context;
};

// Custom hook for bet slip management
export const useBetSlip = () => {
  const { betSlip, addToBetSlip, removeFromBetSlip, clearBetSlip, updateBetSlipStake } = useBetting();
  
  return {
    betSlip,
    addToBetSlip,
    removeFromBetSlip,
    clearBetSlip,
    updateBetSlipStake
  };
};

// Custom hook for active bets
export const useActiveBets = () => {
  const { activeBets, fetchActiveBets, cancelBet } = useBetting();
  
  return {
    activeBets,
    fetchActiveBets,
    cancelBet
  };
};

// Custom hook for betting history
export const useBettingHistory = () => {
  const { bettingHistory, fetchBettingHistory } = useBetting();
  
  return {
    bettingHistory,
    fetchBettingHistory
  };
};

// Custom hook for betting statistics
export const useBettingStats = () => {
  const { bettingStats, fetchBettingStats } = useBetting();
  
  return {
    bettingStats,
    fetchBettingStats
  };
};

// Custom hook for betting limits
export const useBettingLimits = () => {
  const { bettingLimits, fetchBettingLimits } = useBetting();
  
  return {
    bettingLimits,
    fetchBettingLimits
  };
};

// Custom hook for placing bets
export const usePlaceBet = () => {
  const { placeBet, placeAccumulatorBet, calculateWinnings } = useBetting();
  
  return {
    placeBet,
    placeAccumulatorBet,
    calculateWinnings
  };
};

export default useBetting;
