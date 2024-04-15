import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
const LoginPage = ({ storeToken }) => {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
  const [errorMsg, setErrorMsg] = useState('')
  const navigate = useNavigate();

  const handleEmailChange = (e) => {
    setEmail(e.target.value)
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
  }

  const submit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5005/admin/auth/login', { email, password })
      storeToken(response.data.token);
      navigate('/dashboard')
    } catch (err) {
      setErrorMsg(err.response.data.error)
    }
  }
  return (
    <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', color: '#333333' }}>
      <Form onSubmit={submit} style={{ width: '75%', minWidth: '300px', maxWidth: '600px', margin: '7vh 0', background: '#BDC4A7', borderRadius: '3vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h1 style={{ height: '14vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Login
        </h1>
        <Form.Group style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
          <Form.Label style={{ position: 'relative', height: '7vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Email address</Form.Label>
          <Form.Control onChange={handleEmailChange} type="email" placeholder="Enter email" style={{ height: '7vh' }} />
        </Form.Group>

        <Form.Group style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
          <Form.Label style={{ height: '7vh', display: 'flex', alignItems: 'center' }}>Password</Form.Label>
          <Form.Control onChange={handlePasswordChange} type="password" placeholder="Password" style={{ height: '7vh' }} />
        </Form.Group>
        <Form.Group style={{ width: 'calc(100% - 7vh)', display: 'flex', height: '7vh', alignItems: 'center' }}>
          <Form.Text style={ { color: '#F56476' } }>{errorMsg}</Form.Text>
        </Form.Group>
        <Button variant="primary" type="submit" style={{ width: 'calc(100% - 7vh)', height: '7vh' }}>
          Submit
        </Button>
        <Button onClick={() => navigate('/register')} variant="secondary" type="button" style={{ width: 'calc(100% - 7vh)', height: '7vh', marginTop: '7vh', background: '#F56476' }}>
          Register
        </Button>
      </Form>
    </div>
  )
}

export default LoginPage
