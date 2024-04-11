import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const PresentationsContext = createContext()

export const PresentationsProvider = ({ children }) => {
  const [presentations, setPresentations] = useState([])
  const url = 'http://localhost:5005/store';

  useEffect(() => {
    getUserData()
  }, [])

  useEffect(() => {
    updateUserData()
  }, [presentations])

  const getUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(url, {
        headers: {
          Authorization: token,
        },
      });
      if (response.data.store.presentations) {
        setPresentations(response.data.store.presentations);
      }
    } catch (error) {
      console.error(error);
    }
  }

  const updateUserData = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(url, {
        store: {
          presentations,
        },
      }, {
        headers: {
          Authorization: token,
        }
      })
    } catch (e) {
      console.error(`Error updating store: ${e}`);
    }
  }

  return (
    <PresentationsContext.Provider value={{ presentations, setPresentations }}>
      {children}
    </ PresentationsContext.Provider>
  )
}
