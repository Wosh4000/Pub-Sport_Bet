import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBetting } from '../context/BettingContext';
import Button from './Button';
import Card from './Card';

const WalletStatus = () => {
  const { wallet, user, disconnectMetaMask, updateWalletBalance } = useAuth();
  const { pendingWithdrawal, fetchPendingWithdrawal, withdrawWinningsOnChain } = useBetting();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const handleDisconnect = async () => {
    try {
      await disconnectMetaMask();
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  };

  const handleRefreshBalance = async () => {
    setIsUpdating(true);
    try {
      await updateWalletBalance();
      // refresh pending withdrawals
      if (wallet.address) {
        try {
          await fetchPendingWithdrawal(wallet.address);
        } catch (e) {
          console.error('Failed to fetch pending withdrawals', e);
        }
      }
    } catch (error) {
      console.error('Balance update error:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleWithdraw = async () => {
    setIsWithdrawing(true);
    try {
      await withdrawWinningsOnChain();
      // refresh balance and pending
      await updateWalletBalance();
      if (wallet.address) await fetchPendingWithdrawal(wallet.address);
    } catch (err) {
      console.error('Withdraw failed', err);
    } finally {
      setIsWithdrawing(false);
    }
  };

  // Fetch pending withdrawal on mount / when wallet address changes
  useEffect(() => {
    if (wallet.address) {
      (async () => {
        try {
          await fetchPendingWithdrawal(wallet.address);
        } catch (e) {
          console.error('Failed to fetch pending withdrawal on mount', e);
        }
      })();
    }
  }, [wallet.address]);

  if (!wallet.isConnected) {
    return null;
  }

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Wallet Connected</h3>
        <Button
          onClick={handleDisconnect}
          variant="outline"
          size="sm"
          className="text-red-600 border-red-300 hover:bg-red-50"
        >
          Disconnect
        </Button>
      </div>

      <div className="space-y-3">
        {/* Wallet Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Wallet Address
          </label>
          <div className="flex items-center space-x-2">
            <code className="text-sm bg-gray-100 px-2 py-1 rounded font-mono">
              {wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'N/A'}
            </code>
            <Button
              onClick={() => navigator.clipboard.writeText(wallet.address)}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Copy
            </Button>
          </div>
        </div>

        {/* Pending Withdrawals */}
        {pendingWithdrawal !== null && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Withdrawable</label>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold">{pendingWithdrawal} ETH</span>
              <Button onClick={handleWithdraw} disabled={isWithdrawing} variant="outline" size="sm">
                {isWithdrawing ? 'Withdrawing...' : 'Withdraw'}
              </Button>
            </div>
          </div>
        )}

        {/* Network */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Network
          </label>
          <span className="text-sm text-gray-600">
            {wallet.chainId === '1' ? 'Ethereum Mainnet' :
             wallet.chainId === '11155111' ? 'Sepolia Testnet' :
             wallet.chainId === '137' ? 'Polygon Mainnet' :
             wallet.chainId === '80001' ? 'Polygon Mumbai' :
             `Chain ID: ${wallet.chainId}`}
          </span>
        </div>

        {/* Balance */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700">
              Balance
            </label>
            <Button
              onClick={handleRefreshBalance}
              disabled={isUpdating}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              {isUpdating ? 'Updating...' : 'Refresh'}
            </Button>
          </div>
          <div className="text-lg font-semibold text-gray-900">
            {wallet.balance ? `${parseFloat(wallet.balance).toFixed(4)} ETH` : 'Loading...'}
          </div>
        </div>

        {/* User Info */}
        {user?.isWalletUser && (
          <div className="pt-3 border-t border-gray-200">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Authentication Method
            </label>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
              MetaMask Wallet
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default WalletStatus;
