import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ storeToken }) => {
  const [email, setEmail] = React.useState('');
  const [name, setName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [popup, setPopup] = React.useState(null);
  const [errorMsg, setErrorMsg] = React.useState(null);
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
    if (e.target.value !== password) {
      setPopup("password doesn't match");
    } else {
      setPopup(null);
    }
  };

  // compare password with cpassword
  // pop up error msg
  const register = async (e) => {
    if (email === '' || name === '' || password === '') {
      setErrorMsg('Fileds cannot be empty!');
      return;
    }

    try {
      e.preventDefault();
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

  return <div style={ { height: '100vh', display: 'flex', justifyContent: 'center', color: '#333333' } }>
    <Form onSubmit={ register } style={{ width: '75%', minWidth: '300px', maxWidth: '600px', margin: '7vh 0', background: '#BDC4A7', borderRadius: '3vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ height: '14vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h1>Register</h1></div>
  <Form.Group className="mb-3" style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
    <Form.Label style={{ position: 'relative', height: '6vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Email address</Form.Label>
    <Form.Control type="email" placeholder="Enter email" onChange={handleEmail}/>
  </Form.Group>
  <Form.Group className="mb-3" style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
    <Form.Label style={{ position: 'relative', height: '5vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Name</Form.Label>
    <Form.Control type="text" placeholder="Enter enter" onChange={handleName}/>
  </Form.Group>
  <Form.Group className="mb-3" style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
    <Form.Label style={{ position: 'relative', height: '5vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Password</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handlePassword}/>
  </Form.Group>
  <Form.Group className="mb-3" style={{ width: 'calc(100% - 7vh)', flex: 'flex', justifyContent: 'center' }}>
    <Form.Label style={{ position: 'relative', height: '5vh', margin: 'auto', display: 'flex', alignItems: 'center' }}>Confirm Password { popup && <Form.Text style={ { color: 'red' } }>{popup}</Form.Text> }</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handleCpassword}/>
  </Form.Group>
  <div>{ errorMsg && <Form.Text style={{ width: 'calc(100% - 7vh)', display: 'flex', height: '3vh', alignItems: 'center' }}>{errorMsg}</Form.Text> }</div>
  <Button variant="primary" type="submit" style={{ width: 'calc(100% - 7vh)', height: '5vh' }}>Register</Button>
  <Button onClick={() => navigate('/login')} variant="secondary" type="button" style={{ width: 'calc(100% - 7vh)', height: '5vh', marginTop: '4vh', background: '#F56476' }}> Login</Button>
</Form>
</div>
}

export default RegisterPage;
