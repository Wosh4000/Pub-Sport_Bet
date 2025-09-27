import React, { useState, useEffect } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';

const Payouts = ({ userId }) => {
  const [payouts, setPayouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPayouts();
  }, [userId, filter]);

  const fetchPayouts = async () => {
    setLoading(true);
    try {
      // Mock data - replace with actual API call
      const mockPayouts = [
        {
          id: 1,
          betId: 'BET001',
          match: 'Manchester United vs Liverpool',
          selection: 'Manchester United',
          odds: 180,
          stake: 50,
          status: 'won',
          payout: 140,
          profit: 90,
          placedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          settledAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          betId: 'BET002',
          match: 'Barcelona vs Real Madrid',
          selection: 'Draw',
          odds: 240,
          stake: 25,
          status: 'lost',
          payout: 0,
          profit: -25,
          placedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          settledAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 3,
          betId: 'BET003',
          match: 'Bayern Munich vs Borussia Dortmund',
          selection: 'Bayern Munich',
          odds: 170,
          stake: 100,
          status: 'pending',
          payout: 0,
          profit: 0,
          placedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          settledAt: null
        }
      ];

      let filteredPayouts = mockPayouts;
      if (filter !== 'all') {
        filteredPayouts = mockPayouts.filter(payout => payout.status === filter);
      }

      setPayouts(filteredPayouts);
    } catch (error) {
      console.error('Error fetching payouts:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'won':
        return 'text-green-600 bg-green-100';
      case 'lost':
        return 'text-red-600 bg-red-100';
      case 'pending':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'won':
        return '✓';
      case 'lost':
        return '✗';
      case 'pending':
        return '⏳';
      default:
        return '?';
    }
  };

  const totalStats = payouts.reduce((acc, payout) => {
    if (payout.status === 'won') {
      acc.wins++;
      acc.totalProfit += payout.profit;
    } else if (payout.status === 'lost') {
      acc.losses++;
      acc.totalLoss += Math.abs(payout.profit);
    }
    acc.totalStaked += payout.stake;
    return acc;
  }, { wins: 0, losses: 0, totalProfit: 0, totalLoss: 0, totalStaked: 0 });

  if (loading) {
    return (
      <Card className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading payouts...</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-green-600">{totalStats.wins}</div>
          <div className="text-sm text-gray-600">Wins</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-red-600">{totalStats.losses}</div>
          <div className="text-sm text-gray-600">Losses</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-blue-600">${totalStats.totalStaked.toFixed(2)}</div>
          <div className="text-sm text-gray-600">Total Staked</div>
        </Card>
        <Card className="text-center">
          <div className={`text-2xl font-bold ${totalStats.totalProfit - totalStats.totalLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${(totalStats.totalProfit - totalStats.totalLoss).toFixed(2)}
          </div>
          <div className="text-sm text-gray-600">Net Profit/Loss</div>
        </Card>
      </div>

      {/* Filter Buttons */}
      <Card>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All Bets
          </Button>
          <Button
            variant={filter === 'won' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('won')}
          >
            Won
          </Button>
          <Button
            variant={filter === 'lost' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('lost')}
          >
            Lost
          </Button>
          <Button
            variant={filter === 'pending' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('pending')}
          >
            Pending
          </Button>
        </div>
      </Card>

      {/* Payouts Table */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Betting History</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bet ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Match
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Selection
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Odds
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stake
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payout
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Profit/Loss
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Placed
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {payouts.map((payout) => (
                <tr key={payout.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {payout.betId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payout.match}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payout.selection}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                    +{payout.odds}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-gray-900">
                    ${payout.stake.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payout.status)}`}>
                      {getStatusIcon(payout.status)} {payout.status.charAt(0).toUpperCase() + payout.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                    {payout.payout > 0 ? `$${payout.payout.toFixed(2)}` : '-'}
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-center text-sm font-medium ${
                    payout.profit > 0 ? 'text-green-600' : payout.profit < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {payout.profit > 0 ? '+' : ''}${payout.profit.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(payout.placedAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {payouts.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No bets found for the selected filter.
          </div>
        )}
      </Card>
    </div>
  );
};

export default Payouts;
