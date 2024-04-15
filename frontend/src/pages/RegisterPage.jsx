import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ storeToken }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [cPassword, setCPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState(null);
  const navigate = useNavigate();
  const URL = 'http://localhost:5005/admin/auth/register';

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleCpassword = (e) => {
    setCPassword(e.target.value)
  };

  // compare password with cpassword
  // pop up error msg
  const register = async (e) => {
    e.preventDefault()
    if (email === '' || name === '' || password === '') {
      setErrorMsg('Fields cannot be empty!');
      return;
    } else if (cPassword !== password) {
      alert('Error: passwords do not match. Please re-enter both password and confirm password so that both are the same')
      return;
    }
    try {
      const response = await axios.post(URL, {
        email,
        name,
        password,
      });
      storeToken(response.data.token);
      navigate('/dashboard')
    } catch (error) {
      setErrorMsg(error.response.data.error);
    }
  };

  return (
    <div style={ { height: '100vh', display: 'flex', justifyContent: 'center', color: '#333333' } }>
      <Form onSubmit={ register } style={{ width: '75%', minWidth: '300px', maxWidth: '600px', margin: '7vh 0', background: '#BDC4A7', borderRadius: '3vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Form.Group style={{ height: '14vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Form.Label><h1 style={{ margin: '0' }}>Register</h1></Form.Label>
        </Form.Group>
        <Form.Group style={{ width: 'calc(100% - 7vh)' }}>
          <Form.Label style={{ position: 'relative', height: '4vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>
            Email address
          </Form.Label>
          <Form.Control type="email" placeholder="Enter email" onChange={handleEmail} style={{ height: '7vh' }}/>
      </Form.Group>
      <Form.Group style={{ width: 'calc(100% - 7vh)' }}>
        <Form.Label style={{ position: 'relative', height: '4vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>
          Name
        </Form.Label>
        <Form.Control type="text" placeholder="Enter enter" onChange={handleName} style={{ height: '7vh' }}/>
      </Form.Group>
      <Form.Group style={{ width: 'calc(100% - 7vh)' }}>
        <Form.Label style={{ position: 'relative', height: '4vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>
          Password
        </Form.Label>
        <Form.Control type="password" placeholder="Password" onChange={handlePassword} style={{ height: '7vh' }}/>
      </Form.Group>
      <Form.Group style={{ width: 'calc(100% - 7vh)' }}>
        <Form.Label style={{ position: 'relative', height: '4vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Confirm Password</Form.Label>
        <Form.Control type="password" placeholder="Password" onChange={handleCpassword} style={{ height: '7vh' }}/>
      </Form.Group>
      <Form.Group style={{ width: 'calc(100% - 7vh)', height: '6vh', display: 'flex', alignItems: 'center' }}>
        <Form.Text className='mt-0' style={{ color: '#F56476' }}>{errorMsg}</Form.Text>
      </Form.Group>
      <Button variant="primary" type="submit" style={{ width: 'calc(100% - 7vh)', height: '7vh' }}>Register</Button>
      <Button onClick={() => navigate('/login')} variant="secondary" type="button" style={{ width: 'calc(100% - 7vh)', height: '7vh', marginTop: '3vh', background: '#F56476' }}> Login</Button>
    </Form>
    </div>
  )
}

export default RegisterPage;
