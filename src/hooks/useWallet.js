import { useState, useEffect } from 'react';

// Custom hook for wallet functionality
export const useWallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [balances, setBalances] = useState({
    eth: 0,
    usdc: 0,
    usdt: 0
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return typeof window.ethereum !== 'undefined';
  };

  // Connect to MetaMask wallet
  const connectWallet = async () => {
    if (!isMetaMaskInstalled()) {
      throw new Error('MetaMask is not installed. Please install MetaMask to continue.');
    }

    setIsLoading(true);
    setError(null);

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found. Please unlock your MetaMask wallet.');
      }

      const address = accounts[0];
      setWalletAddress(address);
      setIsConnected(true);
      
      // Fetch balances after connecting
      await fetchBalances(address);
      
      return address;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setWalletAddress(null);
    setIsConnected(false);
    setBalances({ eth: 0, usdc: 0, usdt: 0 });
  };

  // Fetch wallet balances
  const fetchBalances = async (address = walletAddress) => {
    if (!address) return;

    setIsLoading(true);
    setError(null);

    try {
      // Mock balances - replace with actual blockchain calls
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
      setIsLoading(false);
    }
  };

  // Get ETH balance
  const getEthBalance = async (address) => {
    if (!isMetaMaskInstalled()) return 0;

    try {
      const balance = await window.ethereum.request({
        method: 'eth_getBalance',
        params: [address, 'latest']
      });
      
      // Convert from wei to ETH
      return parseInt(balance, 16) / Math.pow(10, 18);
    } catch (err) {
      console.error('Error fetching ETH balance:', err);
      return 0;
    }
  };

  // Send transaction
  const sendTransaction = async (to, amount, currency = 'ETH') => {
    if (!isConnected || !walletAddress) {
      throw new Error('Wallet not connected');
    }

    setIsLoading(true);
    setError(null);

    try {
      let transactionParams;

      if (currency === 'ETH') {
        transactionParams = {
          from: walletAddress,
          to: to,
          value: `0x${(amount * Math.pow(10, 18)).toString(16)}` // Convert to wei
        };
      } else {
        // For ERC-20 tokens, you would need to call the token contract
        throw new Error('ERC-20 token transactions not implemented yet');
      }

      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [transactionParams]
      });

      return txHash;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // Listen for account changes
  useEffect(() => {
    if (!isMetaMaskInstalled()) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (accounts[0] !== walletAddress) {
        setWalletAddress(accounts[0]);
        fetchBalances(accounts[0]);
      }
    };

    const handleChainChanged = (chainId) => {
      // Reload the page when chain changes
      window.location.reload();
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, [walletAddress]);

  // Check connection status on mount
  useEffect(() => {
    const checkConnection = async () => {
      if (!isMetaMaskInstalled()) return;

      try {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts'
        });

        if (accounts.length > 0) {
          setWalletAddress(accounts[0]);
          setIsConnected(true);
          await fetchBalances(accounts[0]);
        }
      } catch (err) {
        console.error('Error checking connection:', err);
      }
    };

    checkConnection();
  }, []);

  return {
    isConnected,
    walletAddress,
    balances,
    isLoading,
    error,
    isMetaMaskInstalled,
    connectWallet,
    disconnectWallet,
    fetchBalances,
    sendTransaction,
    getEthBalance
  };
};

export default useWallet;
