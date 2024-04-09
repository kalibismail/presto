import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from '../components/Nav';
import Board from '../components/Board';

const DashboardPage = ({ removeToken }) => {
  const [data, setData] = useState([]);
  const URL = 'http://localhost:5005/store';

  useEffect(() => {
    getUserData();
  }, []);

  const getUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(URL, {
        headers: {
          Authorization: token,
        },
      });
      setData(response.data.store);
      console.log(response.data.store);
    } catch (error) {
      console.log(error);
    }
  }

  const postUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      console.log(token);
      const response = await axios.put(URL, {
        store: {
          data: {},
        },
      }, {
        headers: {
          Authorization: token,
          'Content-Type': 'application/json'
        }
      });
      console.log('Store updated successfully:', response.data);
    } catch (error) {
      console.error('Error updating store:', error);
    }
  };

  return (
    <>
      <NavBar name={'Dashboard'} removeToken={removeToken} postUserData={postUserData}/>
      <Board data={data} />
    </>
  );
}

export default DashboardPage;
