import React, { useState } from 'react';
import styled from 'styled-components';
import { FaFileVideo } from 'react-icons/fa6';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

const VideoButton = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <>
      <ToolElement><FaFileVideo onClick={handleOpen}/></ToolElement>
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            // const formData = new FormData(event.currentTarget);
            // const formJson = Object.fromEntries(formData.entries());
          },
        }}
    >
        <DialogTitle>Upload a video</DialogTitle>
        <DialogContent>
        <TextField
            required
            margin="dense"
            id="size"
            name="size"
            label="Size"
            type="text"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="text"
            name="text"
            label="Text"
            type="text"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="font-size"
            name="font-size"
            label="Font-ize"
            type="text"
            fullWidth
            variant="standard"
        />
        </DialogContent>
        <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button type="submit" onClick={handleOpen} >Submit</Button>
        </DialogActions>
      </Dialog>
      </>
  )
}

const ToolElement = styled.div`
  border: 2px solid grey;
  border-radius: 15px;
  text-align: center;
  padding: 10px;
`
export default VideoButton;
