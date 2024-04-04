import 'bootstrap/dist/css/bootstrap.min.css';
import LogoutButton from '../components/LogoutButton';
import React from 'react';
const DashboardPage = ({ removeToken }) => {
  return <>Hello dashboard<LogoutButton removeToken={removeToken}/></>
}

export default DashboardPage;
