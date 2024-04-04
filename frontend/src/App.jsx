import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import React, { useState, useEffect } from 'react';
import DashboardPage from './pages/DashBoardPage';

function App () {
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken] = useState(null);
  // update token, and store local
  const storeToken = (t) => {
    localStorage.setItem('token', t);
    setToken(t);
  }

  const removeToken = () => {
    localStorage.removeItem('token')
    setToken(null);
  }

  // only working when token updated
  useEffect(() => {
    if (localStorage.getItem('token')) {
      setLoggedIn(true);
    } else {
      setLoggedIn(false);
    }
  }, [token]);

  return (
    <Router>
      <Routes>
      <Route path="/login" element={!loggedIn ? <LoginPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
      <Route path="/register" element={!loggedIn ? <RegisterPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
      <Route path="/dashboard" element={loggedIn ? <DashboardPage removeToken={removeToken}/> : <Navigate replace to="/login" />} />
      <Route path="*" element={<Navigate replace to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
