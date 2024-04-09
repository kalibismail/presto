import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import React, { useState, useEffect } from 'react';
import DashboardPage from './pages/DashBoardPage';
import PresentationPage from './pages/PresentationPage';

function App () {
  const [loggedIn, setLoggedIn] = useState(false);
  // update token, and store local
  const storeToken = (t) => {
    localStorage.setItem('token', t);
    setLoggedIn(true);
  }

  const removeToken = () => {
    localStorage.removeItem('token')
    setLoggedIn(false);
  }

  // only working when token updated
  useEffect(() => {
    if (localStorage.getItem('token')) {
      setLoggedIn(true);
    }
  }, []);

  return (
      <Router>
        <Routes>
          <Route path="*" element={loggedIn ? <DashboardPage removeToken={removeToken}/> : <Navigate replace to="/login" />} />
          <Route path="/presentation/:presentationId" element={loggedIn ? <PresentationPage removeToken={removeToken}/> : <Navigate replace to="/login"/>} />
          <Route path="/dashboard" element={loggedIn ? <DashboardPage removeToken={removeToken}/> : <Navigate replace to="/login" />} />
          <Route path="/login" element={!loggedIn ? <LoginPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
          <Route path="/register" element={!loggedIn ? <RegisterPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
        </Routes>
      </Router>
  );
}

export default App;
