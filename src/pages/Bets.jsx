import React from 'react';
import Payouts from '../features/betting/Payouts';

const Bets = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bets</h1>
        <p className="text-lg text-gray-600">
          Track your betting history and payouts
        </p>
      </div>

      <Payouts userId="current-user" />
    </div>
  );
};

export default Bets;
