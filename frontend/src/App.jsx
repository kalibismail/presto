import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import React, { useState } from 'react';
import DashboardPage from './pages/DashBoardPage';

function App () {
  const [loggedIn, setLoggedIn] = useState(false);

  const setToken = (token) => {
    if (token) {
      setLoggedIn(true);
    }
  }

  return (
    <Router>
      <Routes>
      <Route path="/dashboard" element={loggedIn ? <DashboardPage /> : <Navigate replace to="/login" />} />
      <Route path="/login" element={<LoginPage setToken={setToken} />} />
      <Route path="/register" element={<RegisterPage setToken={setToken} />} />
        {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
        {/* Redirect all other routes to home */}
        <Route path="*" element={<Navigate replace to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
