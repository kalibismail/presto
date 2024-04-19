import React, { useState } from 'react';
import { CiImageOn } from 'react-icons/ci';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

const ImageButton = ({ addImg }) => {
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
            const formData = new FormData(event.currentTarget);
            const formJson = Object.fromEntries(formData.entries());
            const width = formJson.width;
            const height = formJson.height;
            const content = formJson.url;
            const desc = formJson.desc;
            addImg(width, height, content, desc);
          },
        }}
    >
        <DialogTitle>Upload an image</DialogTitle>
        <DialogContent>
        <TextField
            required
            margin="dense"
            id="width"
            name="width"
            label="Width"
            type="number"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="height"
            name="height"
            label="Height"
            type="number"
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
