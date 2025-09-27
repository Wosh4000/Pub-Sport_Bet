// Utility functions for calculating payouts and winnings

/**
 * Calculate payout for a single bet
 * @param {number} stake - Stake amount
 * @param {number} odds - Decimal odds
 * @returns {object} Payout calculation result
 */
export const calculatePayout = (stake, odds) => {
  if (!stake || !odds || stake <= 0 || odds <= 0) {
    return {
      stake: 0,
      odds: 0,
      totalReturn: 0,
      profit: 0,
      roi: 0
    };
  }

  const totalReturn = stake * odds;
  const profit = totalReturn - stake;
  const roi = (profit / stake) * 100;

  return {
    stake,
    odds,
    totalReturn: Math.round(totalReturn * 100) / 100,
    profit: Math.round(profit * 100) / 100,
    roi: Math.round(roi * 100) / 100
  };
};

/**
 * Calculate payout for accumulator bet
 * @param {number} stake - Stake amount
 * @param {Array} oddsArray - Array of decimal odds
 * @returns {object} Accumulator payout calculation result
 */
export const calculateAccumulatorPayout = (stake, oddsArray) => {
  if (!stake || !oddsArray || oddsArray.length === 0 || stake <= 0) {
    return {
      stake: 0,
      combinedOdds: 0,
      totalReturn: 0,
      profit: 0,
      roi: 0,
      individualPayouts: []
    };
  }

  // Calculate combined odds
  const combinedOdds = oddsArray.reduce((acc, odds) => acc * odds, 1);
  
  // Calculate total return
  const totalReturn = stake * combinedOdds;
  const profit = totalReturn - stake;
  const roi = (profit / stake) * 100;

  // Calculate individual payouts for each selection
  const individualPayouts = oddsArray.map((odds, index) => {
    const individualStake = stake;
    const individualReturn = individualStake * odds;
    const individualProfit = individualReturn - individualStake;
    
    return {
      selection: index + 1,
      odds,
      stake: individualStake,
      return: Math.round(individualReturn * 100) / 100,
      profit: Math.round(individualProfit * 100) / 100
    };
  });

  return {
    stake,
    combinedOdds: Math.round(combinedOdds * 100) / 100,
    totalReturn: Math.round(totalReturn * 100) / 100,
    profit: Math.round(profit * 100) / 100,
    roi: Math.round(roi * 100) / 100,
    individualPayouts
  };
};

/**
 * Calculate each way bet payout
 * @param {number} stake - Stake amount
 * @param {number} odds - Decimal odds
 * @param {number} places - Number of places (usually 2 or 3)
 * @param {number} placeOdds - Place odds (usually 1/4 or 1/5 of win odds)
 * @returns {object} Each way bet payout calculation result
 */
export const calculateEachWayPayout = (stake, odds, places = 2, placeOdds = null) => {
  if (!stake || !odds || stake <= 0 || odds <= 0) {
    return {
      stake: 0,
      odds: 0,
      winPayout: 0,
      placePayout: 0,
      totalReturn: 0,
      profit: 0
    };
  }

  // Calculate place odds if not provided
  const calculatedPlaceOdds = placeOdds || (odds - 1) / places + 1;
  
  // Split stake between win and place
  const winStake = stake / 2;
  const placeStake = stake / 2;

  // Calculate win payout
  const winPayout = calculatePayout(winStake, odds);
  
  // Calculate place payout
  const placePayout = calculatePayout(placeStake, calculatedPlaceOdds);

  const totalReturn = winPayout.totalReturn + placePayout.totalReturn;
  const profit = totalReturn - stake;

  return {
    stake,
    odds,
    placeOdds: calculatedPlaceOdds,
    winPayout: Math.round(winPayout.totalReturn * 100) / 100,
    placePayout: Math.round(placePayout.totalReturn * 100) / 100,
    totalReturn: Math.round(totalReturn * 100) / 100,
    profit: Math.round(profit * 100) / 100
  };
};

/**
 * Calculate system bet payout
 * @param {number} stake - Total stake amount
 * @param {Array} oddsArray - Array of decimal odds
 * @param {number} systemType - System type (e.g., 2/3, 3/4, etc.)
 * @returns {object} System bet payout calculation result
 */
export const calculateSystemPayout = (stake, oddsArray, systemType) => {
  if (!stake || !oddsArray || oddsArray.length === 0 || stake <= 0) {
    return {
      stake: 0,
      systemType: 0,
      totalReturn: 0,
      profit: 0,
      combinations: []
    };
  }

  const [minSelections, totalSelections] = systemType.split('/').map(Number);
  const combinations = generateCombinations(oddsArray, minSelections);
  
  const stakePerCombination = stake / combinations.length;
  let totalReturn = 0;

  const combinationResults = combinations.map((combination, index) => {
    const combinationOdds = combination.reduce((acc, odds) => acc * odds, 1);
    const combinationPayout = calculatePayout(stakePerCombination, combinationOdds);
    totalReturn += combinationPayout.totalReturn;
    
    return {
      combination: index + 1,
      selections: combination,
      odds: Math.round(combinationOdds * 100) / 100,
      stake: stakePerCombination,
      return: combinationPayout.totalReturn,
      profit: combinationPayout.profit
    };
  });

  const profit = totalReturn - stake;

  return {
    stake,
    systemType,
    totalReturn: Math.round(totalReturn * 100) / 100,
    profit: Math.round(profit * 100) / 100,
    combinations: combinationResults
  };
};

/**
 * Generate combinations for system bets
 * @param {Array} array - Array of odds
 * @param {number} size - Size of each combination
 * @returns {Array} Array of combinations
 */
const generateCombinations = (array, size) => {
  if (size === 1) return array.map(item => [item]);
  
  const combinations = [];
  for (let i = 0; i < array.length; i++) {
    const remaining = array.slice(i + 1);
    const subCombinations = generateCombinations(remaining, size - 1);
    subCombinations.forEach(combination => {
      combinations.push([array[i], ...combination]);
    });
  }
  
  return combinations;
};

/**
 * Calculate potential winnings with different stake amounts
 * @param {number} odds - Decimal odds
 * @param {Array} stakeAmounts - Array of stake amounts to calculate
 * @returns {Array} Array of payout calculations for each stake
 */
export const calculateMultipleStakes = (odds, stakeAmounts) => {
  return stakeAmounts.map(stake => ({
    stake,
    ...calculatePayout(stake, odds)
  }));
};

/**
 * Calculate break-even point
 * @param {number} odds - Decimal odds
 * @returns {number} Break-even probability
 */
export const calculateBreakEven = (odds) => {
  return 1 / odds;
};

/**
 * Calculate Kelly Criterion for optimal stake
 * @param {number} odds - Decimal odds
 * @param {number} probability - Estimated probability of winning
 * @param {number} bankroll - Total bankroll
 * @returns {number} Recommended stake amount
 */
export const calculateKellyCriterion = (odds, probability, bankroll) => {
  const b = odds - 1; // Net odds
  const p = probability;
  const q = 1 - probability;
  
  const kellyFraction = (b * p - q) / b;
  
  // Cap at 25% of bankroll for safety
  const maxFraction = 0.25;
  const safeFraction = Math.min(kellyFraction, maxFraction);
  
  return Math.max(0, bankroll * safeFraction);
};

/**
 * Format payout for display
 * @param {object} payout - Payout calculation result
 * @param {string} currency - Currency symbol
 * @returns {object} Formatted payout display object
 */
export const formatPayoutDisplay = (payout, currency = '$') => {
  return {
    stake: `${currency}${payout.stake.toFixed(2)}`,
    totalReturn: `${currency}${payout.totalReturn.toFixed(2)}`,
    profit: `${currency}${payout.profit.toFixed(2)}`,
    roi: `${payout.roi.toFixed(1)}%`,
    odds: payout.odds ? payout.odds.toFixed(2) : 'N/A'
  };
};

export default {
  calculatePayout,
  calculateAccumulatorPayout,
  calculateEachWayPayout,
  calculateSystemPayout,
  calculateMultipleStakes,
  calculateBreakEven,
  calculateKellyCriterion,
  formatPayoutDisplay
};
