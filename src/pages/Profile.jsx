import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [user, setUser] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-01-15',
    address: '123 Main St, City, State 12345',
    kycStatus: 'verified',
    accountBalance: 1250.75,
    totalBets: 45,
    totalWins: 28,
    totalLosses: 17,
    joinDate: '2023-01-15'
  });

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'personal', name: 'Personal Info', icon: '👤' },
    { id: 'security', name: 'Security', icon: '🔒' },
    { id: 'kyc', name: 'KYC Status', icon: '✅' },
    { id: 'transactions', name: 'Transactions', icon: '💰' }
  ];

  const handleInputChange = (field, value) => {
    setUser(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveProfile = () => {
    console.log('Saving profile:', user);
    // Handle profile save logic
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Account Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-blue-600">${user.accountBalance}</div>
          <div className="text-sm text-gray-600">Account Balance</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-green-600">{user.totalWins}</div>
          <div className="text-sm text-gray-600">Total Wins</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-red-600">{user.totalLosses}</div>
          <div className="text-sm text-gray-600">Total Losses</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-purple-600">{user.totalBets}</div>
          <div className="text-sm text-gray-600">Total Bets</div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card title="Recent Activity">
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <div>
              <div className="font-medium">Bet Placed</div>
              <div className="text-sm text-gray-600">Manchester United vs Liverpool</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">-$50.00</div>
              <div className="text-xs text-gray-500">2 hours ago</div>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <div>
              <div className="font-medium">Deposit</div>
              <div className="text-sm text-gray-600">Bank Transfer</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-600">+$200.00</div>
              <div className="text-xs text-gray-500">1 day ago</div>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <div>
              <div className="font-medium">Bet Won</div>
              <div className="text-sm text-gray-600">Barcelona vs Real Madrid</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-green-600">+$120.00</div>
              <div className="text-xs text-gray-500">3 days ago</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPersonalInfo = () => (
    <Card title="Personal Information">
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input
              type="text"
              value={user.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input
              type="text"
              value={user.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            value={user.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            value={user.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
          <input
            type="date"
            value={user.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <textarea
            value={user.address}
            onChange={(e) => handleInputChange('address', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex justify-end">
          <Button onClick={handleSaveProfile} variant="primary">
            Save Changes
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      <Card title="Change Password">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Button variant="primary">Update Password</Button>
        </div>
      </Card>
      
      <Card title="Two-Factor Authentication">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">SMS Authentication</h4>
              <p className="text-sm text-gray-600">Receive codes via SMS</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Authenticator App</h4>
              <p className="text-sm text-gray-600">Use Google Authenticator or similar</p>
            </div>
            <Button variant="outline" size="sm">Enable</Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderKYC = () => (
    <Card title="KYC Verification Status">
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            user.kycStatus === 'verified' ? 'bg-green-100' : 'bg-yellow-100'
          }`}>
            <span className={`text-xl ${
              user.kycStatus === 'verified' ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {user.kycStatus === 'verified' ? '✓' : '⏳'}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {user.kycStatus === 'verified' ? 'Verified' : 'Pending Verification'}
            </h3>
            <p className="text-sm text-gray-600">
              {user.kycStatus === 'verified' 
                ? 'Your identity has been successfully verified'
                : 'Your documents are being reviewed'
              }
            </p>
          </div>
        </div>
        
        {user.kycStatus !== 'verified' && (
          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
            <h4 className="font-medium text-blue-800 mb-2">Verification Required</h4>
            <p className="text-sm text-blue-700 mb-4">
              To comply with regulations and ensure account security, please complete your identity verification.
            </p>
            <Button variant="primary" size="sm">Complete Verification</Button>
          </div>
        )}
        
        <div className="space-y-3">
          <h4 className="font-medium text-gray-900">Required Documents</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span className="text-sm">Government ID</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span className="text-sm">Proof of Address</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-green-600">✓</span>
              <span className="text-sm">Selfie with ID</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );

  const renderTransactions = () => (
    <Card title="Transaction History">
      <div className="space-y-4">
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
          <div>
            <div className="font-medium">Deposit</div>
            <div className="text-sm text-gray-600">Bank Transfer</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-green-600">+$200.00</div>
            <div className="text-xs text-gray-500">2024-01-15</div>
          </div>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
          <div>
            <div className="font-medium">Withdrawal</div>
            <div className="text-sm text-gray-600">Bank Transfer</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-red-600">-$100.00</div>
            <div className="text-xs text-gray-500">2024-01-10</div>
          </div>
        </div>
        
        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
          <div>
            <div className="font-medium">Bet Payout</div>
            <div className="text-sm text-gray-600">Manchester United vs Liverpool</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-green-600">+$150.00</div>
            <div className="text-xs text-gray-500">2024-01-08</div>
          </div>
        </div>
      </div>
    </Card>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'personal':
        return renderPersonalInfo();
      case 'security':
        return renderSecurity();
      case 'kyc':
        return renderKYC();
      case 'transactions':
        return renderTransactions();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-lg text-gray-600">
          Manage your account settings and preferences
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

export default Profile;
