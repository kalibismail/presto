import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const PresentationsContext = createContext()

export const PresentationsProvider = ({ children }) => {
  const [presentations, setPresentations] = useState([])
  const [defaultThemeGlobal, setDefaultThemeGlobal] = useState(undefined)
  const url = 'http://localhost:5005/store';

  useEffect(() => {
    getUserData()
  }, [])

  useEffect(() => {
    updateUserData()
  }, [presentations, defaultThemeGlobal])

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
        setDefaultThemeGlobal(response.data.store.defaultThemeGlobal)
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
          defaultThemeGlobal,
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
    <PresentationsContext.Provider value={{ presentations, setPresentations, defaultThemeGlobal, setDefaultThemeGlobal }}>
      {children}
    </ PresentationsContext.Provider>
  )
}
