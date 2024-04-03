import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage = ({ setToken }) => {
  const [email, setEamil] = React.useState('');
  const [name, setName] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [cpassword, setCpassword] = React.useState('');
  const navigate = useNavigate();

  const handleEmail = (e) => {
    setEamil(e.target.value);
  };

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleCpassword = (e) => {
    setCpassword(e.target.value);
  };

  const register = (e) => {
    e.preventDefault();
    console.log('register');
    console.log(email, name, password, cpassword);
    setToken('token');
    navigate('/dashboard')
  };

  return <div style={ { width: '400px', margin: '0 auto' } }>
    <div style={ { textAlign: 'center' } }><h1>Register</h1></div>
    <Form>
  <Form.Group className="mb-3" controlId="formBasicEmail">
    <Form.Label>Email address</Form.Label>
    <Form.Control type="email" placeholder="Enter email" onChange={handleEmail}/>
    <Form.Text className="text-muted">We&apos;ll never share your email with anyone else.</Form.Text>
  </Form.Group>
  <Form.Group className="mb-3" controlId="formBasicEmail">
    <Form.Label>Name</Form.Label>
    <Form.Control type="text" placeholder="Enter enter" onChange={handleName}/>
    <Form.Text className="text-muted">We&apos;ll never share your email with anyone else.</Form.Text>
  </Form.Group>
  <Form.Group className="mb-3" controlId="formBasicPassword">
    <Form.Label>Password</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handlePassword}/>
  </Form.Group>
  <Form.Group className="mb-3" controlId="formBasicPassword">
    <Form.Label>Confirm Password</Form.Label>
    <Form.Control type="password" placeholder="Password" onChange={handleCpassword}/>
  </Form.Group>
  <Button variant="primary" type="submit" onClick={register}>Register</Button>
</Form>
</div>
}

export default RegisterPage;
