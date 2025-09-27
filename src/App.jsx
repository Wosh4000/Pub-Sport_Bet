import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { BettingProvider } from './context/BettingContext';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Home from './pages/Home';
import Sports from './pages/Sports';
import Casino from './pages/Casino';
import Profile from './pages/Profile';
import Bets from './pages/Bets';
import Admin from './pages/Admin';

// Auth Pages
import LoginForm from './features/auth/LoginForm';
import SignupForm from './features/auth/SignupForm';
import KYCUpload from './features/auth/KYCUpload';

// Wallet Pages
import WalletConnect from './features/wallet/WalletConnect';
import BalanceDisplay from './features/wallet/BalanceDisplay';

// Betting Pages
import MatchList from './features/betting/MatchList';
import MatchDetails from './features/betting/MatchDetails';
import BetForm from './features/betting/BetForm';
import Payouts from './features/betting/Payouts';

function App() {
  return (
    <AuthProvider>
      <BettingProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={
                <MainLayout>
                  <Home />
                </MainLayout>
              } />
              
              <Route path="/sports" element={
                <MainLayout>
                  <Sports />
                </MainLayout>
              } />
              
              <Route path="/casino" element={
                <MainLayout>
                  <Casino />
                </MainLayout>
              } />
              
              {/* Auth Routes */}
              <Route path="/login" element={
                <MainLayout>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                    <LoginForm />
                  </div>
                </MainLayout>
              } />
              
              <Route path="/signup" element={
                <MainLayout>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                    <SignupForm />
                  </div>
                </MainLayout>
              } />
              
              <Route path="/kyc" element={
                <MainLayout>
                  <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                    <KYCUpload />
                  </div>
                </MainLayout>
              } />
              
              {/* Dashboard Routes */}
              <Route path="/profile" element={
                <DashboardLayout>
                  <Profile />
                </DashboardLayout>
              } />
              
              <Route path="/bets" element={
                <DashboardLayout>
                  <Bets />
                </DashboardLayout>
              } />
              
              <Route path="/wallet" element={
                <DashboardLayout>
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
                </DashboardLayout>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin" element={
                <DashboardLayout>
                  <Admin />
                </DashboardLayout>
              } />
              
              {/* Match Detail Routes */}
              <Route path="/match/:id" element={
                <MainLayout>
                  <MatchDetails />
                </MainLayout>
              } />
              
              {/* Place Bet Route */}
              <Route path="/bet/:matchId" element={
                <MainLayout>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
                    <BetForm />
                  </div>
                </MainLayout>
              } />
              
              {/* 404 Route */}
              <Route path="*" element={
                <MainLayout>
                  <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
                      <p className="text-xl text-gray-600 mb-8">Page not found</p>
                      <a href="/" className="text-blue-600 hover:text-blue-500 font-medium">
                        Go back home
                      </a>
                    </div>
                  </div>
                </MainLayout>
              } />
            </Routes>
          </div>
        </Router>
      </BettingProvider>
    </AuthProvider>
  );
}

export default App;
