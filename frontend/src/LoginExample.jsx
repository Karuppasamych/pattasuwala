import React, { useState } from 'react';
import { Login } from './components/auth';
import './components/auth/Login.css';

const LoginExample = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    // Here you would typically make an API call to authenticate
    console.log('Login attempt with:', userData);
    
    // For demo purposes, we'll just simulate a successful login
    setIsLoggedIn(true);
    setUser({
      username: userData.username,
      // Other user data would come from your API
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <div className="app">
      {isLoggedIn ? (
        <div className="welcome-container">
          <h2>Welcome, {user.username}!</h2>
          <p>You are now logged in.</p>
          <button className="btn" onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
};

export default LoginExample;