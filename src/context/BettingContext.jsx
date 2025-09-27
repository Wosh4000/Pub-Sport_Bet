import React, { createContext, useContext, useReducer, useEffect, useRef } from 'react';
import bettingService from '../services/bettingService';
import metaMaskService from '../services/walletService';

// Initial state
const initialState = {
  betSlip: [],
  games: [],
  pendingWithdrawal: null,
  activeBets: [],
  bettingHistory: [],
  bettingStats: {
    totalBets: 0,
    totalWins: 0,
    totalLosses: 0,
    totalStaked: 0,
    totalWon: 0,
    totalLost: 0,
    winRate: 0,
    profitLoss: 0
  },
  isLoading: false,
  error: null,
  bettingLimits: {
    minBet: 1,
    maxBet: 10000,
    dailyLimit: 50000,
    weeklyLimit: 200000
  }
};

// Action types
const BETTING_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  
  // Bet Slip Actions
  ADD_TO_BET_SLIP: 'ADD_TO_BET_SLIP',
  REMOVE_FROM_BET_SLIP: 'REMOVE_FROM_BET_SLIP',
  CLEAR_BET_SLIP: 'CLEAR_BET_SLIP',
  UPDATE_BET_SLIP_STAKE: 'UPDATE_BET_SLIP_STAKE',
  
  // Betting Actions
  PLACE_BET: 'PLACE_BET',
  PLACE_ACCUMULATOR_BET: 'PLACE_ACCUMULATOR_BET',
  CANCEL_BET: 'CANCEL_BET',
  
  // Data Fetching Actions
  SET_ACTIVE_BETS: 'SET_ACTIVE_BETS',
  SET_BETTING_HISTORY: 'SET_BETTING_HISTORY',
  SET_BETTING_STATS: 'SET_BETTING_STATS',
  SET_BETTING_LIMITS: 'SET_BETTING_LIMITS',
  SET_GAMES: 'SET_GAMES',
  SET_PENDING_WITHDRAWAL: 'SET_PENDING_WITHDRAWAL',
  
  // Update Actions
  UPDATE_BET_STATUS: 'UPDATE_BET_STATUS',
  ADD_BET_TO_HISTORY: 'ADD_BET_TO_HISTORY'
};

// Reducer
const bettingReducer = (state, action) => {
  switch (action.type) {
    case BETTING_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      };
    
    case BETTING_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };
    
    case BETTING_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    case BETTING_ACTIONS.ADD_TO_BET_SLIP:
      return {
        ...state,
        betSlip: [...state.betSlip, action.payload]
      };
    
    case BETTING_ACTIONS.REMOVE_FROM_BET_SLIP:
      return {
        ...state,
        betSlip: state.betSlip.filter((_, index) => index !== action.payload)
      };
    
    case BETTING_ACTIONS.CLEAR_BET_SLIP:
      return {
        ...state,
        betSlip: []
      };
    
    case BETTING_ACTIONS.UPDATE_BET_SLIP_STAKE:
      return {
        ...state,
        betSlip: state.betSlip.map((bet, index) => 
          index === action.payload.index 
            ? { ...bet, stake: action.payload.stake }
            : bet
        )
      };
    
    case BETTING_ACTIONS.PLACE_BET:
      return {
        ...state,
        activeBets: [...state.activeBets, action.payload],
        betSlip: []
      };
    
    case BETTING_ACTIONS.PLACE_ACCUMULATOR_BET:
      return {
        ...state,
        activeBets: [...state.activeBets, action.payload],
        betSlip: []
      };
    
    case BETTING_ACTIONS.CANCEL_BET:
      return {
        ...state,
        activeBets: state.activeBets.filter(bet => bet.id !== action.payload)
      };
    
    case BETTING_ACTIONS.SET_ACTIVE_BETS:
      return {
        ...state,
        activeBets: action.payload
      };
    
    case BETTING_ACTIONS.SET_BETTING_HISTORY:
      return {
        ...state,
        bettingHistory: action.payload
      };
    
    case BETTING_ACTIONS.SET_BETTING_STATS:
      return {
        ...state,
        bettingStats: action.payload
      };
    
    case BETTING_ACTIONS.SET_BETTING_LIMITS:
      return {
        ...state,
        bettingLimits: action.payload
      };

    case BETTING_ACTIONS.SET_GAMES:
      return {
        ...state,
        games: action.payload
      };

    case BETTING_ACTIONS.SET_PENDING_WITHDRAWAL:
      return {
        ...state,
        pendingWithdrawal: action.payload
      };
    
    case BETTING_ACTIONS.UPDATE_BET_STATUS:
      return {
        ...state,
        activeBets: state.activeBets.map(bet => 
          bet.id === action.payload.betId 
            ? { ...bet, status: action.payload.status }
            : bet
        )
      };
    
    case BETTING_ACTIONS.ADD_BET_TO_HISTORY:
      return {
        ...state,
        bettingHistory: [action.payload, ...state.bettingHistory],
        activeBets: state.activeBets.filter(bet => bet.id !== action.payload.id)
      };
    
    default:
      return state;
  }
};

// Create context
const BettingContext = createContext();

// Betting provider component
export const BettingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bettingReducer, initialState);
  // Keep a ref to the on-chain event unsubscribe function so we can cleanup on unmount
  const onchainUnsubRef = useRef(null);

  // Add selection to bet slip
  const addToBetSlip = (selection) => {
    dispatch({
      type: BETTING_ACTIONS.ADD_TO_BET_SLIP,
      payload: selection
    });
  };

  // Remove selection from bet slip
  const removeFromBetSlip = (index) => {
    dispatch({
      type: BETTING_ACTIONS.REMOVE_FROM_BET_SLIP,
      payload: index
    });
  };

  // Clear bet slip
  const clearBetSlip = () => {
    dispatch({ type: BETTING_ACTIONS.CLEAR_BET_SLIP });
  };

  // Update stake for a bet in the slip
  const updateBetSlipStake = (index, stake) => {
    dispatch({
      type: BETTING_ACTIONS.UPDATE_BET_SLIP_STAKE,
      payload: { index, stake }
    });
  };

  // Place a single bet
  const placeBet = async (betData) => {
    dispatch({ type: BETTING_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await bettingService.placeBet(betData);
      dispatch({
        type: BETTING_ACTIONS.PLACE_BET,
        payload: response
      });
      return response;
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
      throw error;
    }
  };

  // Place accumulator bet
  const placeAccumulatorBet = async (betsData) => {
    dispatch({ type: BETTING_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await bettingService.placeAccumulatorBet(betsData);
      dispatch({
        type: BETTING_ACTIONS.PLACE_ACCUMULATOR_BET,
        payload: response
      });
      return response;
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
      throw error;
    }
  };

  // Cancel a bet
  const cancelBet = async (betId) => {
    try {
      await bettingService.cancelBet(betId);
      dispatch({
        type: BETTING_ACTIONS.CANCEL_BET,
        payload: betId
      });
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
      throw error;
    }
  };

  // Fetch active bets
  const fetchActiveBets = async () => {
    dispatch({ type: BETTING_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await bettingService.getActiveBets();
      dispatch({
        type: BETTING_ACTIONS.SET_ACTIVE_BETS,
        payload: response
      });
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
    }
  };

  // Fetch betting history
  const fetchBettingHistory = async (params = {}) => {
    dispatch({ type: BETTING_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const response = await bettingService.getBettingHistory(params);
      dispatch({
        type: BETTING_ACTIONS.SET_BETTING_HISTORY,
        payload: response
      });
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
    }
  };

  // Fetch betting statistics
  const fetchBettingStats = async () => {
    try {
      const response = await bettingService.getBettingStats();
      dispatch({
        type: BETTING_ACTIONS.SET_BETTING_STATS,
        payload: response
      });
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
    }
  };

  // Fetch betting limits
  const fetchBettingLimits = async () => {
    try {
      const response = await bettingService.getBettingLimits();
      dispatch({
        type: BETTING_ACTIONS.SET_BETTING_LIMITS,
        payload: response
      });
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
    }
  };

  // Calculate potential winnings
  const calculateWinnings = async (betData) => {
    try {
      const response = await bettingService.calculateWinnings(betData);
      return response;
    } catch (error) {
      dispatch({
        type: BETTING_ACTIONS.SET_ERROR,
        payload: error.message
      });
      throw error;
    }
  };

  // On-chain initialization (call from app startup)
  const initOnchain = async (contractAddress, contractAbi) => {
    try {
      // Ensure MetaMask connected
      if (!metaMaskService.isConnected()) {
        await metaMaskService.connect();
      }
      await bettingService.initOnchain(contractAddress, contractAbi);
      // Fetch initial games list
      await fetchOnchainGames();

      // Subscribe to on-chain events and refresh games on updates
      const unsub = bettingService.subscribeToOnchainEvents({
        GameCreated: async (gameId, gameTime) => {
          console.log('GameCreated', gameId.toString(), gameTime.toString());
          await fetchOnchainGames();
        },
        BetPlaced: async (gameId, bettor, amount, teamChoice) => {
          console.log('BetPlaced', gameId.toString(), bettor, amount.toString(), teamChoice.toString());
          await fetchOnchainGames();
        },
        GameSettled: async (gameId, result) => {
          console.log('GameSettled', gameId.toString(), result.toString());
          await fetchOnchainGames();
        },
        PayoutRecorded: async (winner, amount) => {
          console.log('PayoutRecorded', winner, amount.toString());
          // If the connected MetaMask account matches the payout winner, refresh pending withdrawal
          try {
            const acct = metaMaskService.account || (await metaMaskService.getCurrentAccount()).toLowerCase();
            if (acct && winner && acct.toLowerCase() === String(winner).toLowerCase()) {
              await fetchPendingWithdrawal(acct);
            }
          } catch (e) {
            console.error('Failed to refresh pending withdrawal after payout', e);
          }
        }
      });
      // store unsubscribe for cleanup
      onchainUnsubRef.current = unsub;
    } catch (err) {
      console.error('initOnchain failed', err);
    }
  };

  // Cleanup on unmount: unsubscribe from on-chain events if subscription exists
  useEffect(() => {
    return () => {
      if (onchainUnsubRef.current) {
        try {
          onchainUnsubRef.current();
        } catch (e) {
          console.warn('Error while unsubscribing onchain events', e);
        }
        onchainUnsubRef.current = null;
      }
    };
  }, []);

  // Fetch games from chain and put into state
  const fetchOnchainGames = async () => {
    try {
      const games = await bettingService.getAllOnchainGames();
      // Map on-chain games into UI-friendly match objects (basic mapping)
      const mapped = games.map(g => ({
        id: g.id,
        homeTeam: `Home #${g.id}`,
        awayTeam: `Away #${g.id}`,
        league: 'Onchain League',
        startTime: new Date(g.gameTime * 1000).toISOString(),
        odds: { home: g.homeOdds, draw: 2.0, away: g.awayOdds },
        status: g.status,
        result: g.result,
        betCount: g.betCount
      }));
      dispatch({ type: BETTING_ACTIONS.SET_GAMES, payload: mapped });
    } catch (err) {
      console.error('fetchOnchainGames failed', err);
    }
  };

  // Fetch pending withdrawal for an address and store in state (string in ETH)
  const fetchPendingWithdrawal = async (address) => {
    try {
      if (!address) return null;
      const amt = await bettingService.getPendingWithdrawals(address);
      dispatch({ type: BETTING_ACTIONS.SET_PENDING_WITHDRAWAL, payload: amt });
      return amt;
    } catch (err) {
      console.error('fetchPendingWithdrawal failed', err);
      return null;
    }
  };

  // On-chain wrappers exposed to components
  const placeBetOnChain = async (gameId, teamChoice, valueEth) => {
    return bettingService.placeBetOnChain(gameId, teamChoice, valueEth);
  };

  const withdrawWinningsOnChain = async () => {
    return bettingService.withdrawWinningsOnChain();
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: BETTING_ACTIONS.CLEAR_ERROR });
  };

  const value = {
    ...state,
    initOnchain,
    fetchOnchainGames,
    fetchPendingWithdrawal,
    placeBetOnChain,
    withdrawWinningsOnChain,
    addToBetSlip,
    removeFromBetSlip,
    clearBetSlip,
    updateBetSlipStake,
    placeBet,
    placeAccumulatorBet,
    cancelBet,
    fetchActiveBets,
    fetchBettingHistory,
    fetchBettingStats,
    fetchBettingLimits,
    calculateWinnings,
    clearError
  };

  return (
    <BettingContext.Provider value={value}>
      {children}
    </BettingContext.Provider>
  );
};

// Custom hook to use betting context
export const useBetting = () => {
  const context = useContext(BettingContext);
  if (!context) {
    throw new Error('useBetting must be used within a BettingProvider');
  }
  return context;
};

export default BettingContext;
