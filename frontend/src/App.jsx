import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import DashboardPage from './pages/DashboardPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import React from 'react';
import DashboardPage from './pages/DashBoardPage';

function App () {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        {/* <Route path="/dashboard" element={loggedIn ? <DashboardPage /> : <Navigate replace to="/register" />} /> */}
        {/* Redirect all other routes to home */}
        <Route path="*" element={<Navigate replace to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
