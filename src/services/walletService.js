import { ethers } from 'ethers';
import detectEthereumProvider from '@metamask/detect-provider';

// MetaMask Wallet Service
export class MetaMaskService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
  }

  // Check if MetaMask is installed
  async isMetaMaskInstalled() {
    const provider = await detectEthereumProvider();
    return !!provider;
  }

  // Connect to MetaMask
  async connect() {
    try {
      const provider = await detectEthereumProvider();
      
      if (!provider) {
        throw new Error('MetaMask is not installed. Please install MetaMask to continue.');
      }

      // Request account access
      const accounts = await provider.request({ 
        method: 'eth_requestAccounts' 
      });

      if (accounts.length === 0) {
        throw new Error('No accounts found. Please connect your MetaMask wallet.');
      }

      // Set up ethers provider and signer
      this.provider = new ethers.BrowserProvider(provider);
      this.signer = await this.provider.getSigner();
      this.account = accounts[0];
      
      // Get chain ID
      const network = await this.provider.getNetwork();
      this.chainId = network.chainId.toString();

      // Set up event listeners
      this.setupEventListeners(provider);

      return {
        account: this.account,
        chainId: this.chainId,
        provider: this.provider,
        signer: this.signer
      };

    } catch (error) {
      console.error('MetaMask connection error:', error);
      throw error;
    }
  }

  // Disconnect from MetaMask
  async disconnect() {
    this.provider = null;
    this.signer = null;
    this.account = null;
    this.chainId = null;
  }

  // Get current account
  async getCurrentAccount() {
    if (!this.provider) {
      throw new Error('Not connected to MetaMask');
    }
    
    const accounts = await this.provider.listAccounts();
    if (accounts.length === 0) {
      throw new Error('No accounts found');
    }
    
    // accounts returned by BrowserProvider.listAccounts() are strings (addresses)
    // but keep a safe check in case a provider returns objects with `.address`.
    const first = accounts[0];
    if (typeof first === 'string') {
      this.account = first;
    } else if (first && typeof first.address === 'string') {
      this.account = first.address;
    } else {
      throw new Error('Unable to determine account address');
    }
    
    return this.account;
  }

  // Get account balance
  async getBalance(address = null) {
    if (!this.provider) {
      throw new Error('Not connected to MetaMask');
    }

    const targetAddress = address || this.account;
    const balance = await this.provider.getBalance(targetAddress);
    
    return {
      wei: balance.toString(),
      eth: ethers.formatEther(balance)
    };
  }

  // Sign a message
  async signMessage(message) {
    if (!this.signer) {
      throw new Error('Not connected to MetaMask');
    }

    try {
      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error) {
      console.error('Message signing error:', error);
      throw error;
    }
  }

  // Send a transaction
  async sendTransaction(transaction) {
    if (!this.signer) {
      throw new Error('Not connected to MetaMask');
    }

    try {
      const tx = await this.signer.sendTransaction(transaction);
      return tx;
    } catch (error) {
      console.error('Transaction error:', error);
      throw error;
    }
  }

  // Switch to a specific network
  async switchNetwork(chainId) {
    if (!this.provider) {
      throw new Error('Not connected to MetaMask');
    }

    try {
      await this.provider.send('wallet_switchEthereumChain', [
        { chainId: `0x${chainId.toString(16)}` }
      ]);
    } catch (error) {
      // If the network doesn't exist, add it
      if (error.code === 4902) {
        await this.addNetwork(chainId);
      } else {
        throw error;
      }
    }
  }

  // Add a new network
  async addNetwork(chainId) {
    const networkConfig = this.getNetworkConfig(chainId);
    
    await this.provider.send('wallet_addEthereumChain', [networkConfig]);
  }

  // Get network configuration
  getNetworkConfig(chainId) {
    const networks = {
      1: {
        chainId: '0x1',
        chainName: 'Ethereum Mainnet',
        rpcUrls: ['https://mainnet.infura.io/v3/YOUR_INFURA_KEY'],
        blockExplorerUrls: ['https://etherscan.io'],
        nativeCurrency: {
          name: 'Ether',
          symbol: 'ETH',
          decimals: 18
        }
      },
      11155111: {
        chainId: '0xaa36a7',
        chainName: 'Sepolia Testnet',
        rpcUrls: ['https://sepolia.infura.io/v3/YOUR_INFURA_KEY'],
        blockExplorerUrls: ['https://sepolia.etherscan.io'],
        nativeCurrency: {
          name: 'Sepolia Ether',
          symbol: 'SepoliaETH',
          decimals: 18
        }
      },
      137: {
        chainId: '0x89',
        chainName: 'Polygon Mainnet',
        rpcUrls: ['https://polygon-rpc.com'],
        blockExplorerUrls: ['https://polygonscan.com'],
        nativeCurrency: {
          name: 'MATIC',
          symbol: 'MATIC',
          decimals: 18
        }
      },
      80001: {
        chainId: '0x13881',
        chainName: 'Polygon Mumbai Testnet',
        rpcUrls: ['https://rpc-mumbai.maticvigil.com'],
        blockExplorerUrls: ['https://mumbai.polygonscan.com'],
        nativeCurrency: {
          name: 'MATIC',
          symbol: 'MATIC',
          decimals: 18
        }
      }
    };

    return networks[chainId] || networks[11155111]; // Default to Sepolia
  }

  // Set up event listeners
  setupEventListeners(provider) {
    // Account changed
    provider.on('accountsChanged', (accounts) => {
      if (accounts.length === 0) {
        this.disconnect();
        window.dispatchEvent(new CustomEvent('metamask:disconnected'));
      } else {
        this.account = accounts[0];
        window.dispatchEvent(new CustomEvent('metamask:accountChanged', {
          detail: { account: this.account }
        }));
      }
    });

    // Chain changed
    provider.on('chainChanged', (chainId) => {
      this.chainId = parseInt(chainId, 16).toString();
      window.dispatchEvent(new CustomEvent('metamask:chainChanged', {
        detail: { chainId: this.chainId }
      }));
    });

    // Disconnect
    provider.on('disconnect', () => {
      this.disconnect();
      window.dispatchEvent(new CustomEvent('metamask:disconnected'));
    });
  }

  // Get connection status
  isConnected() {
    return !!(this.provider && this.account);
  }

  // Get formatted address
  getFormattedAddress(address = null) {
    const addr = address || this.account;
    if (!addr) return '';
    
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  }
}

// Create singleton instance
export const metaMaskService = new MetaMaskService();

// Utility functions
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatBalance = (balance, decimals = 4) => {
  if (!balance) return '0.0000';
  return parseFloat(balance).toFixed(decimals);
};

export const isValidAddress = (address) => {
  return ethers.isAddress(address);
};

export default metaMaskService;