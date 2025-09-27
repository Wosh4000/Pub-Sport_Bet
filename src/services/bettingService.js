import api from './api';
import { ethers } from 'ethers';
import metaMaskService from './walletService';

// Betting service for placing bets, managing bet slips, and handling payouts
export const bettingService = {
  // Place a single bet
  placeBet: async (betData) => {
    try {
      const response = await api.post('/bets', betData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to place bet: ${error.response?.data?.message || error.message}`);
    }
  },

  // Place multiple bets (accumulator)
  placeAccumulatorBet: async (betsData) => {
    try {
      const response = await api.post('/bets/accumulator', betsData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to place accumulator bet: ${error.response?.data?.message || error.message}`);
    }
  },

  // Get user's betting history
  getBettingHistory: async (params = {}) => {
    try {
      const response = await api.get('/bets/history', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch betting history: ${error.message}`);
    }
  },

  // Get specific bet details
  getBetDetails: async (betId) => {
    try {
      const response = await api.get(`/bets/${betId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch bet details: ${error.message}`);
    }
  },

  // Cancel a bet (if allowed)
  cancelBet: async (betId) => {
    try {
      const response = await api.delete(`/bets/${betId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to cancel bet: ${error.response?.data?.message || error.message}`);
    }
  },

  // Get user's active bets
  getActiveBets: async () => {
    try {
      const response = await api.get('/bets/active');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch active bets: ${error.message}`);
    }
  },

  // Get user's settled bets
  getSettledBets: async (params = {}) => {
    try {
      const response = await api.get('/bets/settled', { params });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch settled bets: ${error.message}`);
    }
  },

  // Get betting statistics
  getBettingStats: async () => {
    try {
      const response = await api.get('/bets/stats');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch betting statistics: ${error.message}`);
    }
  },

  // Get available betting markets for a match
  getBettingMarkets: async (matchId) => {
    try {
      const response = await api.get(`/matches/${matchId}/markets`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch betting markets: ${error.message}`);
    }
  },

  // Get live betting options
  getLiveBetting: async () => {
    try {
      const response = await api.get('/bets/live');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch live betting options: ${error.message}`);
    }
  },

  // Calculate potential winnings
  calculateWinnings: async (betData) => {
    try {
      const response = await api.post('/bets/calculate', betData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to calculate winnings: ${error.message}`);
    }
  },

  // Get bet slip data
  getBetSlip: async () => {
    try {
      const response = await api.get('/bets/slip');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch bet slip: ${error.message}`);
    }
  },

  // Add selection to bet slip
  addToBetSlip: async (selectionData) => {
    try {
      const response = await api.post('/bets/slip/add', selectionData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to add to bet slip: ${error.response?.data?.message || error.message}`);
    }
  },

  // Remove selection from bet slip
  removeFromBetSlip: async (selectionId) => {
    try {
      const response = await api.delete(`/bets/slip/${selectionId}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to remove from bet slip: ${error.message}`);
    }
  },

  // Clear bet slip
  clearBetSlip: async () => {
    try {
      const response = await api.delete('/bets/slip');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to clear bet slip: ${error.message}`);
    }
  },

  // Get betting limits
  getBettingLimits: async () => {
    try {
      const response = await api.get('/bets/limits');
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch betting limits: ${error.message}`);
    }
  },

  // Update betting limits
  updateBettingLimits: async (limitsData) => {
    try {
      const response = await api.put('/bets/limits', limitsData);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update betting limits: ${error.response?.data?.message || error.message}`);
    }
  }
};

// ----------------------
// On-chain helpers (ethers.js)
// ----------------------
// Usage:
// await bettingService.initOnchain(contractAddress, contractAbi)
// await bettingService.placeBetOnChain(gameId, teamChoice, valueInEth)

let _onchainContract = null;

bettingService.initOnchain = async (contractAddress, contractAbi) => {
  if (!metaMaskService.isConnected()) {
    throw new Error('MetaMask not connected - call metaMaskService.connect() first');
  }

  const signer = metaMaskService.signer;
  if (!signer) throw new Error('No signer available from MetaMask service');

  _onchainContract = new ethers.Contract(contractAddress, contractAbi, signer);
  return _onchainContract;
};

bettingService.getOnchainContract = () => _onchainContract;

bettingService.placeBetOnChain = async (gameId, teamChoice, valueInEth) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const value = ethers.parseEther(String(valueInEth));
    const tx = await _onchainContract.placeBet(gameId, teamChoice, { value });
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`placeBetOnChain failed: ${err.message}`);
  }
};

bettingService.addHouseBalanceOnChain = async (valueInEth) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const value = ethers.parseEther(String(valueInEth));
    const tx = await _onchainContract.addHouseBalance({ value });
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`addHouseBalanceOnChain failed: ${err.message}`);
  }
};

bettingService.lockGameOnChain = async (gameId) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const tx = await _onchainContract.lockGame(gameId);
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`lockGameOnChain failed: ${err.message}`);
  }
};

bettingService.manualSettleOnChain = async (gameId, result) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const tx = await _onchainContract.manualSettle(gameId, result);
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`manualSettleOnChain failed: ${err.message}`);
  }
};

// Create a new game (owner) on-chain
bettingService.createGameOnChain = async (gameTimeUnix, homeOddsDecimal, awayOddsDecimal) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    // Convert decimal odds (e.g., 1.50) to contract's integer representation (150)
    const homeOdds = Math.round(Number(homeOddsDecimal) * 100);
    const awayOdds = Math.round(Number(awayOddsDecimal) * 100);
    // Ensure gameTime is a number (seconds since epoch)
    const t = Number(gameTimeUnix);
    const tx = await _onchainContract.createGame(t, homeOdds, awayOdds);
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`createGameOnChain failed: ${err.message}`);
  }
};

bettingService.withdrawWinningsOnChain = async () => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const tx = await _onchainContract.withdrawWinnings();
    const receipt = await tx.wait();
    return receipt;
  } catch (err) {
    throw new Error(`withdrawWinningsOnChain failed: ${err.message}`);
  }
};

bettingService.getPendingWithdrawals = async (address) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const amt = await _onchainContract.pendingWithdrawals(address);
    return ethers.formatEther(amt);
  } catch (err) {
    throw new Error(`getPendingWithdrawals failed: ${err.message}`);
  }
};

bettingService.getGameOnChain = async (gameId) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const game = await _onchainContract.getGame(gameId);
    return game;
  } catch (err) {
    throw new Error(`getGameOnChain failed: ${err.message}`);
  }
};

// Fetch all games from chain by reading gameCounter and querying each game
bettingService.getAllOnchainGames = async () => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const count = await _onchainContract.gameCounter();
    const n = Number(count.toString());
    const games = [];
    for (let i = 1; i <= n; i++) {
      const g = await _onchainContract.getGame(i);
      const betCount = await _onchainContract.getGameBetCount(i);
      // Map chain struct to frontend-friendly object
      games.push({
        id: i,
        gameTime: Number(g.gameTime.toString()),
        homeOdds: Number(g.homeOdds.toString()) / 100, // convert 150 -> 1.5
        awayOdds: Number(g.awayOdds.toString()) / 100,
        status: Number(g.status.toString()),
        result: Number(g.result.toString()),
        betCount: Number(betCount.toString())
      });
    }
    return games;
  } catch (err) {
    throw new Error(`getAllOnchainGames failed: ${err.message}`);
  }
};

bettingService.getGameBetCountOnChain = async (gameId) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const count = await _onchainContract.getGameBetCount(gameId);
    return Number(count.toString());
  } catch (err) {
    throw new Error(`getGameBetCountOnChain failed: ${err.message}`);
  }
};

bettingService.calculatePayoutOnChain = async (gameId, teamChoice, betAmountEth) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');
  try {
    const betWei = ethers.parseEther(String(betAmountEth));
    const payout = await _onchainContract.calculatePayout(gameId, teamChoice, betWei);
    return ethers.formatEther(payout);
  } catch (err) {
    throw new Error(`calculatePayoutOnChain failed: ${err.message}`);
  }
};

// Event subscription helpers
bettingService.subscribeToOnchainEvents = (handlers = {}) => {
  if (!_onchainContract) throw new Error('Contract not initialized. Call initOnchain first.');

  // handlers: { GameCreated: fn, BetPlaced: fn, GameSettled: fn, PayoutRecorded: fn }
  if (handlers.GameCreated) _onchainContract.on('GameCreated', handlers.GameCreated);
  if (handlers.BetPlaced) _onchainContract.on('BetPlaced', handlers.BetPlaced);
  if (handlers.GameSettled) _onchainContract.on('GameSettled', handlers.GameSettled);
  if (handlers.PayoutRecorded) _onchainContract.on('PayoutRecorded', handlers.PayoutRecorded);

  return () => {
    if (handlers.GameCreated) _onchainContract.off('GameCreated', handlers.GameCreated);
    if (handlers.BetPlaced) _onchainContract.off('BetPlaced', handlers.BetPlaced);
    if (handlers.GameSettled) _onchainContract.off('GameSettled', handlers.GameSettled);
    if (handlers.PayoutRecorded) _onchainContract.off('PayoutRecorded', handlers.PayoutRecorded);
  };
};

export default bettingService;
