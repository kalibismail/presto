import React, { useState } from 'react';
import { CiImageOn } from 'react-icons/ci';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

const ImageButton = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <>
      <CiImageOn onClick={handleOpen}/>
      <Dialog
        style={{ zIndex: 9999 }}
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
        <DialogTitle>Upload an image</DialogTitle>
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
            id="url"
            name="url"
            label="URL or base64 string"
            type="url"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="desc"
            name="desc"
            label="Description"
            type="text"
            fullWidth
            variant="standard"
        />
        </DialogContent>
        <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button type="submit" onClick={handleClose} >Submit</Button>
        </DialogActions>
      </Dialog>
      </>
  )
}

export default ImageButton;
