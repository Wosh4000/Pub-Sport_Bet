import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import bettingService from '../services/bettingService';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'users', name: 'Users', icon: '👥' },
    { id: 'bets', name: 'Bets', icon: '🎯' },
    { id: 'payments', name: 'Payments', icon: '💰' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ];

  const stats = {
    totalUsers: 1250,
    activeUsers: 890,
    totalBets: 15420,
    totalVolume: 1250000,
    pendingWithdrawals: 15,
    totalRevenue: 125000
  };

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', joinDate: '2024-01-15', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joinDate: '2024-01-14', status: 'pending' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', joinDate: '2024-01-13', status: 'active' }
  ];

  const recentBets = [
    { id: 1, user: 'John Doe', match: 'Man Utd vs Liverpool', amount: 50, odds: 180, status: 'pending' },
    { id: 2, user: 'Jane Smith', match: 'Barcelona vs Real Madrid', amount: 25, odds: 200, status: 'won' },
    { id: 3, user: 'Bob Johnson', match: 'Lakers vs Warriors', amount: 100, odds: 170, status: 'lost' }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="text-3xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Users</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-green-600">{stats.activeUsers.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Active Users</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-purple-600">{stats.totalBets.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Bets</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-orange-600">${stats.totalVolume.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Volume</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-red-600">{stats.pendingWithdrawals}</div>
          <div className="text-sm text-gray-600">Pending Withdrawals</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-indigo-600">${stats.totalRevenue.toLocaleString()}</div>
          <div className="text-sm text-gray-600">Total Revenue</div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Users">
          <div className="space-y-3">
            {recentUsers.map((user) => (
              <div key={user.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-gray-600">{user.email}</div>
                </div>
                <div className="text-right">
                  <div className={`text-xs px-2 py-1 rounded ${
                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.status}
                  </div>
                  <div className="text-xs text-gray-500">{user.joinDate}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Bets">
          <div className="space-y-3">
            {recentBets.map((bet) => (
              <div key={bet.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{bet.user}</div>
                  <div className="text-sm text-gray-600">{bet.match}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${bet.amount}</div>
                  <div className={`text-xs px-2 py-1 rounded ${
                    bet.status === 'won' ? 'bg-green-100 text-green-800' :
                    bet.status === 'lost' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {bet.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <Card title="User Management">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Join Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recentUsers.map((user) => (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {user.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {user.joinDate}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</button>
                  <button className="text-red-600 hover:text-red-900">Suspend</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );

  const renderBets = () => (
    <Card title="Bet Management">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Match
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Odds
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recentBets.map((bet) => (
              <tr key={bet.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {bet.user}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {bet.match}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ${bet.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  +{bet.odds}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    bet.status === 'won' ? 'bg-green-100 text-green-800' :
                    bet.status === 'lost' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {bet.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-indigo-600 hover:text-indigo-900 mr-3">View</button>
                  <button className="text-green-600 hover:text-green-900">Settle</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );

  const renderPayments = () => (
    <Card title="Payment Management">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Pending Withdrawals</h3>
          <Button variant="outline" size="sm">Process All</Button>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center p-4 bg-yellow-50 border border-yellow-200 rounded">
            <div>
              <div className="font-medium">John Doe</div>
              <div className="text-sm text-gray-600">Bank Transfer</div>
            </div>
            <div className="text-right">
              <div className="font-bold">$500.00</div>
              <div className="text-sm text-gray-600">2 days ago</div>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="success">Approve</Button>
              <Button size="sm" variant="danger">Reject</Button>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-yellow-50 border border-yellow-200 rounded">
            <div>
              <div className="font-medium">Jane Smith</div>
              <div className="text-sm text-gray-600">Crypto Wallet</div>
            </div>
            <div className="text-right">
              <div className="font-bold">$250.00</div>
              <div className="text-sm text-gray-600">1 day ago</div>
            </div>
            <div className="flex space-x-2">
              <Button size="sm" variant="success">Approve</Button>
              <Button size="sm" variant="danger">Reject</Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <Card title="Site Settings">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
            <input
              type="text"
              defaultValue="Better BetWay"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Mode</label>
            <div className="flex items-center">
              <input
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">
                Enable maintenance mode
              </label>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Bet Amount</label>
            <input
              type="number"
              defaultValue="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Bet Amount</label>
            <input
              type="number"
              defaultValue="10000"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <Button variant="primary">Save Settings</Button>
        </div>
      </Card>
      
      <Card title="On-chain Admin">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contract Address</label>
            <input
              type="text"
              id="adminContractAddress"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contract ABI (JSON)</label>
            <textarea id="adminContractAbi" rows={6} className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-xs" />
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div>
              <label className="block text-sm text-gray-700">Create Game Time (unix sec)</label>
              <input id="createGameTime" type="number" className="w-full p-2 border rounded" placeholder="e.g. 1717036800" />
            </div>
            <div>
              <label className="block text-sm text-gray-700">Home Odds (decimal)</label>
              <input id="createHomeOdds" type="text" className="w-full p-2 border rounded" placeholder="e.g. 1.50" />
            </div>
            <div>
              <label className="block text-sm text-gray-700">Away Odds (decimal)</label>
              <input id="createAwayOdds" type="text" className="w-full p-2 border rounded" placeholder="e.g. 2.20" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-700">Game ID</label>
              <input id="adminGameId" type="number" defaultValue={1} className="w-full p-2 border rounded" />
            </div>
            <div>
              <label className="block text-sm text-gray-700">Result</label>
              <select id="adminResult" defaultValue={1} className="w-full p-2 border rounded">
                <option value="1">Home</option>
                <option value="2">Away</option>
                <option value="3">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700">Amount (ETH)</label>
              <input id="adminAmount" type="text" defaultValue="0.5" className="w-full p-2 border rounded" />
            </div>
          </div>

          <div className="flex space-x-2">
            <Button onClick={async () => {
              try {
                // Create new game onchain
                const ts = Number(document.getElementById('createGameTime').value);
                const home = document.getElementById('createHomeOdds').value;
                const away = document.getElementById('createAwayOdds').value;
                if (!ts || !home || !away) return alert('Provide time and odds');
                await bettingService.createGameOnChain(ts, home, away);
                alert('Game created on-chain');
              } catch (err) {
                console.error(err);
                alert('Create failed: ' + (err.message || err));
              }
            }}>Create Game On-chain</Button>

            <Button onClick={async () => {
              try {
                const addr = document.getElementById('adminContractAddress').value.trim();
                const abiText = document.getElementById('adminContractAbi').value.trim();
                if (!addr || !abiText) return alert('Provide contract address and ABI');
                const abi = JSON.parse(abiText);
                await bettingService.initOnchain(addr, abi);
                alert('On-chain initialized');
              } catch (err) {
                console.error(err);
                alert('Init failed: ' + (err.message || err));
              }
            }}>Init Onchain</Button>

            <Button onClick={async () => {
              try {
                const gid = Number(document.getElementById('adminGameId').value);
                await bettingService.lockGameOnChain(gid);
                alert('Game locked');
              } catch (err) {
                console.error(err);
                alert('Lock failed: ' + (err.message || err));
              }
            }}>Lock Game</Button>

            <Button onClick={async () => {
              try {
                const gid = Number(document.getElementById('adminGameId').value);
                const res = Number(document.getElementById('adminResult').value);
                await bettingService.manualSettleOnChain(gid, res);
                alert('Game settled');
              } catch (err) {
                console.error(err);
                alert('Settle failed: ' + (err.message || err));
              }
            }}>Manual Settle</Button>

            <Button onClick={async () => {
              try {
                const amt = document.getElementById('adminAmount').value;
                await bettingService.addHouseBalanceOnChain(amt);
                alert('House funded');
              } catch (err) {
                console.error(err);
                alert('Fund failed: ' + (err.message || err));
              }
            }}>Add House Balance</Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'users':
        return renderUsers();
      case 'bets':
        return renderBets();
      case 'payments':
        return renderPayments();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-lg text-gray-600">
          Manage your betting platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <div className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full text-left px-4 py-3 rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default Admin;
