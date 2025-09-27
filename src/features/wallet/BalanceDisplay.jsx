import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const BalanceDisplay = ({ walletAddress, onDeposit, onWithdraw }) => {
  const [balances, setBalances] = useState({
    eth: 0,
    usdc: 0,
    usdt: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (walletAddress) {
      fetchBalances();
    }
  }, [walletAddress]);

  const fetchBalances = async () => {
    setLoading(true);
    setError('');

    try {
      // Mock data - replace with actual blockchain calls
      const mockBalances = {
        eth: 2.4567,
        usdc: 1500.00,
        usdt: 2500.00
      };

      setBalances(mockBalances);
    } catch (err) {
      setError('Failed to fetch balances');
      console.error('Error fetching balances:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatBalance = (balance, decimals = 4) => {
    return parseFloat(balance).toFixed(decimals);
  };

  const getTokenIcon = (token) => {
    const icons = {
      eth: 'Ξ',
      usdc: '$',
      usdt: '$'
    };
    return icons[token] || '?';
  };

  const getTokenName = (token) => {
    const names = {
      eth: 'Ethereum',
      usdc: 'USD Coin',
      usdt: 'Tether USD'
    };
    return names[token] || token.toUpperCase();
  };

  const getTokenColor = (token) => {
    const colors = {
      eth: 'text-blue-600',
      usdc: 'text-blue-500',
      usdt: 'text-green-600'
    };
    return colors[token] || 'text-gray-600';
  };

  const totalValueUSD = balances.eth * 2000 + balances.usdc + balances.usdt; // Mock ETH price

  if (!walletAddress) {
    return (
      <Card title="Wallet Balance" className="text-center py-8">
        <p className="text-gray-500 mb-4">Please connect your wallet to view balances</p>
        <Button onClick={() => {}} variant="primary">
          Connect Wallet
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Total Portfolio Value */}
      <Card>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Portfolio Value</h3>
          <div className="text-3xl font-bold text-gray-900 mb-1">
            ${formatBalance(totalValueUSD, 2)}
          </div>
          <p className="text-sm text-gray-600">Total Value (USD)</p>
        </div>
      </Card>

      {/* Individual Token Balances */}
      <Card title="Token Balances">
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading balances...</p>
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={fetchBalances} variant="outline">
              Retry
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(balances).map(([token, balance]) => (
              <div key={token} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg font-bold ${getTokenColor(token)}`}>
                    {getTokenIcon(token)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{getTokenName(token)}</div>
                    <div className="text-sm text-gray-600">{token.toUpperCase()}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">
                    {formatBalance(balance)}
                  </div>
                  <div className="text-sm text-gray-600">
                    {token === 'eth' ? `$${formatBalance(balance * 2000, 2)}` : `$${formatBalance(balance, 2)}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onDeposit && onDeposit()}
            variant="success"
            className="w-full"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
            Deposit
          </Button>
          <Button
            onClick={() => onWithdraw && onWithdraw()}
            variant="outline"
            className="w-full"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 13H5v-2h14v2z"/>
            </svg>
            Withdraw
          </Button>
        </div>
      </Card>

      {/* Transaction History Link */}
      <Card>
        <div className="text-center">
          <Button
            onClick={() => window.open(`https://etherscan.io/address/${walletAddress}`, '_blank')}
            variant="secondary"
            className="w-full"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            View Transaction History
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default BalanceDisplay;
