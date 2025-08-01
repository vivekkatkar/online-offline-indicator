import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import UserList from './UserList';

const Dashboard = ({ token, username, onLogout, apiBaseUrl }) => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isOnline, setIsOnline] = useState(true);

  // Send heartbeat to maintain online status
  const sendHeartbeat = useCallback(async () => {
    try {
      await axios.post(`${apiBaseUrl}/heartbit`, {
        token,
        username
      });
      setIsOnline(true);
      setError('');
    } catch (error) {
      console.error('Heartbeat failed:', error);
      setError('Failed to maintain online status');
      setIsOnline(false);
    }
  }, [apiBaseUrl, token, username]);

  // Fetch online users
  const fetchOnlineUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${apiBaseUrl}/get-online-users`, {
        token
      });
      setOnlineUsers(response.data.users || []);
      setError('');
    } catch (error) {
      console.error('Failed to fetch online users:', error);
      setError('Failed to fetch online users');
      if (error.response?.status === 401) {
        onLogout(); // Token expired
      }
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl, token, onLogout]);

  useEffect(() => {
    // Initial heartbeat and fetch
    sendHeartbeat();
    fetchOnlineUsers();

    // Set up intervals
    const heartbeatInterval = setInterval(sendHeartbeat, 25000); // Every 25 seconds (before 30s expiry)
    const fetchInterval = setInterval(fetchOnlineUsers, 10000); // Every 10 seconds

    return () => {
      clearInterval(heartbeatInterval);
      clearInterval(fetchInterval);
    };
  }, [token, username, apiBaseUrl, sendHeartbeat, fetchOnlineUsers]);

  const handleManualRefresh = () => {
    fetchOnlineUsers();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-gray-900">
                Online Status Dashboard
              </h1>
              <div className="ml-4 flex items-center">
                <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className={`ml-2 text-sm ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <span className="text-gray-700">Welcome, </span>
                <span className="font-semibold text-indigo-600 ml-1">{username}</span>
              </div>
              <button
                onClick={onLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-lg font-medium text-gray-900">
                    Online Users ({onlineUsers.length})
                  </h2>
                  <p className="text-sm text-gray-500">
                    Users currently active in the system
                  </p>
                </div>
                <button
                  onClick={handleManualRefresh}
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>

              <UserList 
                users={onlineUsers} 
                currentUser={username}
                loading={loading}
              />
            </div>
          </div>

          {/* Status Information */}
          <div className="mt-6 bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                System Status
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Heartbeat Interval</div>
                  <div className="text-lg font-semibold text-gray-900">25 seconds</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">User Timeout</div>
                  <div className="text-lg font-semibold text-gray-900">30 seconds</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Refresh Interval</div>
                  <div className="text-lg font-semibold text-gray-900">10 seconds</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-sm text-gray-500">Your Status</div>
                  <div className={`text-lg font-semibold ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
                    {isOnline ? 'Connected' : 'Disconnected'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
