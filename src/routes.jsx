import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import all pages
import Home from '../pages/Home';
import Sports from '../pages/Sports';
import Casino from '../pages/Casino';
import Profile from '../pages/Profile';
import Bets from '../pages/Bets';
import Admin from '../pages/Admin';
import LoginForm from '../features/auth/LoginForm';
import SignupForm from '../features/auth/SignupForm';
import KYCUpload from '../features/auth/KYCUpload';
import WalletConnect from '../features/wallet/WalletConnect';
import BalanceDisplay from '../features/wallet/BalanceDisplay';
import MatchDetails from '../features/betting/MatchDetails';
import BetForm from '../features/betting/BetForm';

// Route configuration
export const routes = [
  {
    path: '/',
    element: <Home />,
    title: 'Home',
    public: true
  },
  {
    path: '/sports',
    element: <Sports />,
    title: 'Sports',
    public: true
  },
  {
    path: '/casino',
    element: <Casino />,
    title: 'Casino',
    public: true
  },
  {
    path: '/login',
    element: <LoginForm />,
    title: 'Login',
    public: true,
    auth: false
  },
  {
    path: '/signup',
    element: <SignupForm />,
    title: 'Sign Up',
    public: true,
    auth: false
  },
  {
    path: '/kyc',
    element: <KYCUpload />,
    title: 'KYC Verification',
    auth: true
  },
  {
    path: '/profile',
    element: <Profile />,
    title: 'Profile',
    auth: true
  },
  {
    path: '/bets',
    element: <Bets />,
    title: 'My Bets',
    auth: true
  },
  {
    path: '/wallet',
    element: (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Wallet</h1>
          <p className="text-lg text-gray-600">
            Manage your cryptocurrency wallet and balances
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <WalletConnect />
          <BalanceDisplay />
        </div>
      </div>
    ),
    title: 'Wallet',
    auth: true
  },
  {
    path: '/admin',
    element: <Admin />,
    title: 'Admin',
    auth: true,
    admin: true
  },
  {
    path: '/match/:id',
    element: <MatchDetails />,
    title: 'Match Details',
    public: true
  },
  {
    path: '/bet/:matchId',
    element: <BetForm />,
    title: 'Place Bet',
    auth: true
  }
];

// Navigation routes (for navbar)
export const navigationRoutes = routes.filter(route => 
  route.public && !route.auth && route.path !== '/login' && route.path !== '/signup'
);

// Auth routes (for authenticated users)
export const authRoutes = routes.filter(route => route.auth && !route.admin);

// Admin routes
export const adminRoutes = routes.filter(route => route.admin);

// Route component for rendering all routes
const AppRoutes = () => {
  return (
    <Routes>
      {routes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={route.element}
        />
      ))}
      
      {/* 404 Route */}
      <Route path="*" element={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-xl text-gray-600 mb-8">Page not found</p>
            <a href="/" className="text-blue-600 hover:text-blue-500 font-medium">
              Go back home
            </a>
          </div>
        </div>
      } />
    </Routes>
  );
};

export default AppRoutes;
