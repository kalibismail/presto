import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from '../components/Nav';
import Board from '../components/Board';

const DashboardPage = ({ removeToken }) => {
  const [data, setData] = useState({ presentations: [] });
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
      setData(response.data.store.store);
    } catch (error) {
      console.error(error);
    }
  }

  const postUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(URL, {
        store: {
          presentations: data.presentations,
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

  const appendPresentation = async (presentation) => {
    if (!data.presentations) {
      data.presentations = []
    }
    data.presentations.push(presentation)
    setData(data)
    postUserData(data)
  }

  return (
    <>
      <NavBar name={'Dashboard'} removeToken={removeToken} postUserData={postUserData}/>
      <Board data={data} appendPresentation={appendPresentation} />
    </>
  );
}

export default DashboardPage;
