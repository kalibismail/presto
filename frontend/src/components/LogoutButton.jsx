import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import React from 'react';
import { useNavigate } from 'react-router-dom';
// import axios from 'axios'
const LogoutButton = ({ removeToken, postUserData }) => {
  const navigate = useNavigate();

  const logout = async (e) => {
    e.preventDefault();
    postUserData();
    removeToken();
    navigate('/login');
    //   const token = localStorage.getItem('token');
    //   try {
    //     const response = await axios.post('http://localhost:5005/admin/auth/logout', {
    //       headers: {
    //         Authorization: token,
    //       },
    //     })
    //     console.log(response.data);
    //   } catch (err) {
    //     console.log(err);
    //   }
  }

  return <Button onClick={logout} variant='text'> Logout</Button>
}

export default LogoutButton;
