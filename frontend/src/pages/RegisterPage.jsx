import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ storeToken }) => {
  const [email, setEamil] = React.useState('');
  const [name, setName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const navigate = useNavigate();
  // const [cpassword, setCpassword] = React.useState('');
  const URL = 'http://localhost:5005/admin/auth/register';

  const handleEmail = (e) => {
    setEamil(e.target.value);
  };

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  // const handleCpassword = (e) => {
  //   setCpassword(e.target.value);
  // };

  const register = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(URL, {
        email,
        name,
        password,
      });
      storeToken(response.data.token);
    } catch (error) {
      alert(error.response.data.error);
    }
  };

  return <div style={ { width: '400px', margin: '0 auto' } }>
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
    <Form.Label>Confirm Password</Form.Label>
    <Form.Control type="password" placeholder="Password"/>
  </Form.Group>
  <Button variant="primary" type="submit" onClick={register}>Register</Button>
  <Button onClick={() => navigate('/login')} variant="secondary" type="button"> Login</Button>
</Form>
</div>
}

export default RegisterPage;
