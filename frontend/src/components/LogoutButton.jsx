import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import React from 'react';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios'
const LogoutButton = ({ removeToken }) => {
  const navigate = useNavigate();

  const logout = async (e) => {
    e.preventDefault();
    removeToken();
    navigate('/login');
  }

  return <Button onClick={logout} variant='text'> Logout</Button>
}

export default LogoutButton;
