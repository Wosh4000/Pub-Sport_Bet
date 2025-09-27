import React, { createContext, useContext, useReducer, useEffect } from 'react';
import authService from '../services/authService';
import metaMaskService from '../services/walletService';

// Initial state
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  wallet: {
    address: null,
    chainId: null,
    balance: null,
    isConnected: false
  }
};

// Action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  CLEAR_ERROR: 'CLEAR_ERROR',
  UPDATE_USER: 'UPDATE_USER',
  WALLET_CONNECT: 'WALLET_CONNECT',
  WALLET_DISCONNECT: 'WALLET_DISCONNECT',
  WALLET_UPDATE: 'WALLET_UPDATE'
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
      return {
        ...state,
        isLoading: true,
        error: null
      };
    
    case AUTH_ACTIONS.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null
      };
    
    case AUTH_ACTIONS.LOGIN_FAILURE:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload
      };
    
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null
      };
    
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload
      };
    
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null
      };
    
    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    
    case AUTH_ACTIONS.WALLET_CONNECT:
      return {
        ...state,
        wallet: {
          ...state.wallet,
          address: action.payload.address,
          chainId: action.payload.chainId,
          isConnected: true
        }
      };
    
    case AUTH_ACTIONS.WALLET_DISCONNECT:
      return {
        ...state,
        wallet: {
          address: null,
          chainId: null,
          balance: null,
          isConnected: false
        }
      };
    
    case AUTH_ACTIONS.WALLET_UPDATE:
      return {
        ...state,
        wallet: {
          ...state.wallet,
          ...action.payload
        }
      };
    
    default:
      return state;
  }
};

// Create context
const AuthContext = createContext();

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Check for existing token on app load
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('authToken');
      const user = localStorage.getItem('user');

      if (token && user) {
        try {
          // Verify token is still valid
          const userData = await authService.getCurrentUser();
          dispatch({
            type: AUTH_ACTIONS.LOGIN_SUCCESS,
            payload: {
              user: userData,
              token
            }
          });
        } catch (error) {
          // Token is invalid, clear storage
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          dispatch({ type: AUTH_ACTIONS.LOGOUT });
        }
      } else {
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false });
      }
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = async (credentials) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });
    
    try {
      const response = await authService.login(credentials);
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: response
      });
      return response;
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  // Signup function
  const signup = async (userData) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });
    
    try {
      const response = await authService.signup(userData);
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: response
      });
      return response;
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    }
  };

  // Update user profile
  const updateUser = async (userData) => {
    try {
      const updatedUser = await authService.updateProfile(userData);
      dispatch({
        type: AUTH_ACTIONS.UPDATE_USER,
        payload: updatedUser
      });
      return updatedUser;
    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR });
  };

  // Change password
  const changePassword = async (passwordData) => {
    try {
      await authService.changePassword(passwordData);
    } catch (error) {
      throw error;
    }
  };

  // Request password reset
  const requestPasswordReset = async (email) => {
    try {
      await authService.requestPasswordReset(email);
    } catch (error) {
      throw error;
    }
  };

  // Reset password
  const resetPassword = async (token, newPassword) => {
    try {
      await authService.resetPassword(token, newPassword);
    } catch (error) {
      throw error;
    }
  };

  // MetaMask login
  const loginWithMetaMask = async () => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START });
    
    try {
      // Check if MetaMask is installed
      const isInstalled = await metaMaskService.isMetaMaskInstalled();
      if (!isInstalled) {
        throw new Error('MetaMask is not installed. Please install MetaMask to continue.');
      }

      // Connect to MetaMask
      const walletData = await metaMaskService.connect();
      
      // Get wallet balance
      const balance = await metaMaskService.getBalance();
      
      // Create a message to sign for authentication
      const message = `Welcome to Better BetWay! Please sign this message to authenticate your wallet.\n\nWallet: ${walletData.account}\nTimestamp: ${Date.now()}`;
      
      // Sign the message
      const signature = await metaMaskService.signMessage(message);
      
      // Update wallet state
      dispatch({
        type: AUTH_ACTIONS.WALLET_CONNECT,
        payload: {
          address: walletData.account,
          chainId: walletData.chainId
        }
      });

      // Create user object for wallet-based authentication
      const walletUser = {
        id: walletData.account,
        address: walletData.account,
        balance: balance.eth,
        chainId: walletData.chainId,
        // Do NOT persist raw signatures. Keep in-memory only if needed.
        // signature: signature,
        authMethod: 'metamask',
        isWalletUser: true
      };

      // Store wallet data in localStorage
      localStorage.setItem('walletAddress', walletData.account);
      // Persist wallet user WITHOUT the raw signature
      localStorage.setItem('walletUser', JSON.stringify(walletUser));

      // Treat signature as ephemeral. Do not use it as a long-lived token.
      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: {
          user: walletUser,
          token: null
        }
      });

      return { user: walletUser, signature };

    } catch (error) {
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: error.message
      });
      throw error;
    }
  };

  // Disconnect MetaMask
  const disconnectMetaMask = async () => {
    try {
      await metaMaskService.disconnect();
      localStorage.removeItem('walletAddress');
      localStorage.removeItem('walletUser');
      
      dispatch({ type: AUTH_ACTIONS.WALLET_DISCONNECT });
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    } catch (error) {
      console.error('MetaMask disconnect error:', error);
    }
  };

  // Update wallet balance
  const updateWalletBalance = async () => {
    if (!metaMaskService.isConnected()) return;
    
    try {
      const balance = await metaMaskService.getBalance();
      dispatch({
        type: AUTH_ACTIONS.WALLET_UPDATE,
        payload: { balance: balance.eth }
      });
    } catch (error) {
      console.error('Failed to update wallet balance:', error);
    }
  };

  // Check for existing wallet connection on app load
  useEffect(() => {
    const checkWalletConnection = async () => {
      const walletAddress = localStorage.getItem('walletAddress');
      const walletUser = localStorage.getItem('walletUser');
      
      if (walletAddress && walletUser) {
        try {
          const userData = JSON.parse(walletUser);
          
          // Check if MetaMask is still connected
          if (await metaMaskService.isMetaMaskInstalled()) {
            const currentAccount = await metaMaskService.getCurrentAccount();
            
            if (currentAccount.toLowerCase() === walletAddress.toLowerCase()) {
              // Wallet is still connected, restore session
              dispatch({
                type: AUTH_ACTIONS.WALLET_CONNECT,
                payload: {
                  address: walletAddress,
                  chainId: userData.chainId
                }
              });
              
              // Restore user state but do NOT restore a raw signature token
              dispatch({
                type: AUTH_ACTIONS.LOGIN_SUCCESS,
                payload: {
                  user: userData,
                  token: null
                }
              });
              
              // Update balance
              await updateWalletBalance();
            } else {
              // Account changed, clear storage
              localStorage.removeItem('walletAddress');
              localStorage.removeItem('walletSignature');
              localStorage.removeItem('walletUser');
            }
          }
        } catch (error) {
          console.error('Wallet connection check error:', error);
          localStorage.removeItem('walletAddress');
          localStorage.removeItem('walletSignature');
          localStorage.removeItem('walletUser');
        }
      }
    };

    checkWalletConnection();
  }, []);

  // Set up MetaMask event listeners
  useEffect(() => {
    const handleAccountChange = (event) => {
      if (event.detail.account !== state.wallet.address) {
        disconnectMetaMask();
      }
    };

    const handleChainChange = (event) => {
      dispatch({
        type: AUTH_ACTIONS.WALLET_UPDATE,
        payload: { chainId: event.detail.chainId }
      });
    };

    const handleDisconnect = () => {
      disconnectMetaMask();
    };

    window.addEventListener('metamask:accountChanged', handleAccountChange);
    window.addEventListener('metamask:chainChanged', handleChainChange);
    window.addEventListener('metamask:disconnected', handleDisconnect);

    return () => {
      window.removeEventListener('metamask:accountChanged', handleAccountChange);
      window.removeEventListener('metamask:chainChanged', handleChainChange);
      window.removeEventListener('metamask:disconnected', handleDisconnect);
    };
  }, [state.wallet.address]);

  const value = {
    ...state,
    login,
    signup,
    logout,
    updateUser,
    clearError,
    changePassword,
    requestPasswordReset,
    resetPassword,
    loginWithMetaMask,
    disconnectMetaMask,
    updateWalletBalance
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
