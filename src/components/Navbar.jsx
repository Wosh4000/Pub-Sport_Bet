import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.svg';
import WalletStatus from './WalletStatus';

const Navbar = () => {
  const { isAuthenticated, user, wallet, logout, disconnectMetaMask } = useAuth();
  const navigate = useNavigate();
  const [showWalletDropdown, setShowWalletDropdown] = useState(false);

  const handleLogout = async () => {
    try {
      if (wallet.isConnected) {
        await disconnectMetaMask();
      } else {
        await logout();
      }
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const toggleWalletDropdown = () => {
    setShowWalletDropdown(!showWalletDropdown);
  };

  return (
    <nav className="bg-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={logo} alt="Better BetWay" className="h-8 w-auto mr-2" />
              <span className="text-xl font-bold">Better BetWay</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
              <Link to="/sports" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                Sports
              </Link>
              <Link to="/casino" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                Casino
              </Link>
              <Link to="/bets" className="hover:bg-blue-800 px-3 py-2 rounded-md text-sm font-medium">
                My Bets
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {/* Wallet Status */}
                {wallet.isConnected && (
                  <div className="relative">
                    <button
                      onClick={toggleWalletDropdown}
                      className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 px-3 py-2 rounded-md text-sm font-medium"
                    >
                      <div className="w-2 h-2 bg-green-300 rounded-full"></div>
                      <span>{wallet.address ? `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}` : 'Wallet'}</span>
                    </button>
                    
                    {showWalletDropdown && (
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                        <div className="p-4">
                          <WalletStatus />
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {/* User Menu */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-300">
                    {user?.isWalletUser ? 'Wallet User' : user?.email || 'User'}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
