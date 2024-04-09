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

  const handleKeyDown = (e) => {
    console.log('hello');
    switch (e.key) {
      case 'Enter': {
        register();
      }
    }
  }

  return <div style={ { width: '400px', margin: '0 auto' }} onKeyDown={handleKeyDown}>
    <div style={ { textAlign: 'center' } }><h1>Register</h1></div>
    <Form>
  <Form.Group className="mb-3">
    <Form.Label>Email address</Form.Label>
    <Form.Control type="email" placeholder="Enter email" onChange={handleEmail}/>
    <Form.Text className="text-muted">We&apos;ll never share your email with anyone else.</Form.Text>
  </Form.Group>
  <Form.Group className="mb-3">
    <Form.Label>Name</Form.Label>
    <Form.Control type="text" placeholder="Enter enter" onChange={handleName}/>
    <Form.Text className="text-muted">We&apos;ll never share your email with anyone else.</Form.Text>
  </Form.Group>
  <Form.Group className="mb-3">
    <Form.Label>Password</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handlePassword}/>
  </Form.Group>
  <Form.Group className="mb-3">
    <Form.Label>Confirm Password { popup && <Form.Text style={ { color: 'red' } }>{popup}</Form.Text> }</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handleCpassword}/>
  </Form.Group>
  <div>{ errorMsg && <Form.Text style={ { color: 'red' } }>{errorMsg}</Form.Text> }</div>
  <Button variant="primary" type="submit" onClick={register}>Register</Button>
  <Button onClick={() => navigate('/login')} variant="secondary" type="button"> Login</Button>
</Form>
</div>
}

export default RegisterPage;
