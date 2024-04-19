import React, { useState } from 'react';
import { FaFileVideo } from 'react-icons/fa6';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

const VideoButton = ({ addVideo }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <>
      <FaFileVideo onClick={handleOpen}/>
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
            const autoplay = formJson.autoplay;
            console.log(autoplay);
            addVideo(width, height, autoplay, content);
          },
        }}
    >
        <DialogTitle>Upload a video</DialogTitle>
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
            label="URL"
            type="text"
            fullWidth
            variant="standard"
        />
        <FormControlLabel
            required
            control={<Checkbox
              id="autoplay"
              name="autoplay"
            />}
            label="Auto-play" />
        </DialogContent>
        <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button type="submit" onClick={handleClose} >Submit</Button>
        </DialogActions>
      </Dialog>
      </>
  )
}

export default VideoButton;
