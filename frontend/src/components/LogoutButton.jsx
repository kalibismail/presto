import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import React from 'react';
const LogoutButton = ({ removeToken }) => {
  const logout = (e) => {
    e.preventDefault();
    removeToken();
  }

  return <Button onClick={logout} variant="secondary" type="button"> Logout</Button>
}

export default LogoutButton;
