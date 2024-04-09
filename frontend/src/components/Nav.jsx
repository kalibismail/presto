import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import LogoutButton from './LogoutButton';

const NavBar = ({ name, removeToken, postUserData }) => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar variant="dense" sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="h5" color="inherit" component="div">
              {name}
            </Typography>
          </Box>
          <LogoutButton removeToken={removeToken} postUserData={postUserData}/>
        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default NavBar;
