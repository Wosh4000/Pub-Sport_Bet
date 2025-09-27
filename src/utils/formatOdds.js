// Utility functions for formatting odds

/**
 * Format odds for display
 * @param {number} odds - The odds value
 * @param {string} format - Format type ('decimal', 'fractional', 'american')
 * @returns {string} Formatted odds string
 */
export const formatOdds = (odds, format = 'american') => {
  if (!odds || isNaN(odds)) return '-';

  switch (format) {
    case 'decimal':
      return odds.toFixed(2);
    
    case 'fractional':
      return decimalToFractional(odds);
    
    case 'american':
    default:
      return decimalToAmerican(odds);
  }
};

/**
 * Convert decimal odds to American odds
 * @param {number} decimal - Decimal odds
 * @returns {string} American odds string
 */
export const decimalToAmerican = (decimal) => {
  if (decimal >= 2) {
    return `+${Math.round((decimal - 1) * 100)}`;
  } else {
    return `${Math.round(-100 / (decimal - 1))}`;
  }
};

/**
 * Convert decimal odds to fractional odds
 * @param {number} decimal - Decimal odds
 * @returns {string} Fractional odds string
 */
export const decimalToFractional = (decimal) => {
  const numerator = decimal - 1;
  const denominator = 1;
  
  // Simplify the fraction
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const divisor = gcd(numerator * 100, denominator * 100);
  
  const simplifiedNum = (numerator * 100) / divisor;
  const simplifiedDen = (denominator * 100) / divisor;
  
  return `${simplifiedNum}/${simplifiedDen}`;
};

/**
 * Convert American odds to decimal odds
 * @param {number} american - American odds
 * @returns {number} Decimal odds
 */
export const americanToDecimal = (american) => {
  if (american > 0) {
    return (american / 100) + 1;
  } else {
    return (100 / Math.abs(american)) + 1;
  }
};

/**
 * Calculate implied probability from odds
 * @param {number} odds - Odds value
 * @param {string} format - Odds format
 * @returns {number} Implied probability (0-1)
 */
export const calculateImpliedProbability = (odds, format = 'decimal') => {
  let decimalOdds;
  
  switch (format) {
    case 'american':
      decimalOdds = americanToDecimal(odds);
      break;
    case 'fractional':
      // Assuming fractional odds are in format "numerator/denominator"
      const [num, den] = odds.split('/').map(Number);
      decimalOdds = (num / den) + 1;
      break;
    case 'decimal':
    default:
      decimalOdds = odds;
      break;
  }
  
  return 1 / decimalOdds;
};

/**
 * Calculate potential winnings
 * @param {number} stake - Stake amount
 * @param {number} odds - Odds value
 * @param {string} format - Odds format
 * @returns {object} Object with total return and profit
 */
export const calculateWinnings = (stake, odds, format = 'decimal') => {
  let decimalOdds;
  
  switch (format) {
    case 'american':
      decimalOdds = americanToDecimal(odds);
      break;
    case 'fractional':
      const [num, den] = odds.split('/').map(Number);
      decimalOdds = (num / den) + 1;
      break;
    case 'decimal':
    default:
      decimalOdds = odds;
      break;
  }
  
  const totalReturn = stake * decimalOdds;
  const profit = totalReturn - stake;
  
  return {
    totalReturn,
    profit,
    decimalOdds
  };
};

/**
 * Calculate accumulator odds
 * @param {Array} oddsArray - Array of odds values
 * @param {string} format - Odds format
 * @returns {number} Combined decimal odds
 */
export const calculateAccumulatorOdds = (oddsArray, format = 'decimal') => {
  let decimalOddsArray = oddsArray.map(odds => {
    switch (format) {
      case 'american':
        return americanToDecimal(odds);
      case 'fractional':
        const [num, den] = odds.split('/').map(Number);
        return (num / den) + 1;
      case 'decimal':
      default:
        return odds;
    }
  });
  
  return decimalOddsArray.reduce((acc, odds) => acc * odds, 1);
};

/**
 * Format odds with color coding
 * @param {number} odds - Odds value
 * @param {string} format - Odds format
 * @returns {object} Object with formatted odds and color class
 */
export const formatOddsWithColor = (odds, format = 'american') => {
  const formatted = formatOdds(odds, format);
  
  let colorClass = 'text-gray-600';
  
  if (format === 'american') {
    if (odds > 0) {
      colorClass = 'text-green-600';
    } else if (odds < 0) {
      colorClass = 'text-red-600';
    }
  } else {
    // For decimal odds, higher odds = better value
    if (odds > 2.0) {
      colorClass = 'text-green-600';
    } else if (odds < 1.5) {
      colorClass = 'text-red-600';
    }
  }
  
  return {
    formatted,
    colorClass
  };
};

export default {
  formatOdds,
  decimalToAmerican,
  decimalToFractional,
  americanToDecimal,
  calculateImpliedProbability,
  calculateWinnings,
  calculateAccumulatorOdds,
  formatOddsWithColor
};
