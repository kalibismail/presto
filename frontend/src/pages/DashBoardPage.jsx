import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import React from 'react';
const DashboardPage = ({ removeToken }) => {
  const logout = (e) => {
    e.preventDefault();
    removeToken();
  }

  return <>Hello dashboard
  <Button onClick={logout} variant="secondary" type="button"> Logout</Button>
  </>
}

export default DashboardPage;
