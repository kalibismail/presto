import React from 'react';
import NavBar from '../components/Nav';
import Board from '../components/Board';

const DashboardPage = ({ removeToken }) => {
  return (
    <>
      <NavBar name={'Dashboard'} removeToken={removeToken}/>
      <Board/>
    </>
  );
}

export default DashboardPage;
