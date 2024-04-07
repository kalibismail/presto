import 'bootstrap/dist/css/bootstrap.min.css';
import LogoutButton from '../components/LogoutButton';
import Thumbnail from '../components/Thumbnail';
import React from 'react';
const DashboardPage = ({ removeToken }) => {
  return <>
    <LogoutButton removeToken={removeToken}/>
    Hello dashboard
    <div style={{ display: 'flex', gap: '20px', margin: '20px', width: '100vw', flexWrap: 'wrap' }}>
      <Thumbnail></Thumbnail>
    </div>
  </>
}

export default DashboardPage;
