import React, { useState } from 'react';
import axios from 'axios';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';

const API_BASE_URL = 'http://localhost:3000';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [username, setUsername] = useState(localStorage.getItem('username'));
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);

  const handleLogin = async (username, password) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, {
        username,
        password
      });

      if (response.data.token) {
        setToken(response.data.token);
        setUsername(username);
        setIsLoggedIn(true);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('username', username);
        return { success: true };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUsername(null);
    setIsLoggedIn(false);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {!isLoggedIn ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <Dashboard 
          token={token} 
          username={username} 
          onLogout={handleLogout}
          apiBaseUrl={API_BASE_URL}
        />
      )}
    </div>
  );
}

export default App
