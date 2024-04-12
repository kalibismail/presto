import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashBoardPage';
import PresentationPage from './pages/PresentationPage';
import { PresentationsProvider } from './PresentationsContext';

function App () {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(localStorage.getItem('token') !== null);
  }, []);

  const storeToken = (token) => {
    localStorage.setItem('token', token);
    setLoggedIn(true);
  }

  const removeToken = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
  }

  const renderRoutes = () => (
    <Routes>
      <Route path="*" element={<DashboardPage removeToken={removeToken} />} />
      <Route path="/presentation/:presentationId" element={<PresentationPage removeToken={removeToken} />} />
      <Route path="/dashboard" element={<DashboardPage removeToken={removeToken} />} />
      <Route path="/login" element={!loggedIn ? <LoginPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
      <Route path="/register" element={!loggedIn ? <RegisterPage storeToken={storeToken} /> : <Navigate replace to="/dashboard" />} />
    </Routes>
  );

  return (
    <Router>
      {loggedIn
        ? (
        <PresentationsProvider>
          {renderRoutes()}
        </PresentationsProvider>
          )
        : (
        <Routes>
          <Route path="*" element={<Navigate replace to="/login" />} />
          <Route path="/login" element={<LoginPage storeToken={storeToken} />} />
          <Route path="/register" element={<RegisterPage storeToken={storeToken} />} />
          <Route path="/dashboard" element={loggedIn ? <DashboardPage /> : <Navigate replace to="/login" />} />
        </Routes>
          )}
    </Router>
  );
}

export default App;
