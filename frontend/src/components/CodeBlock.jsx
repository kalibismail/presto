import React, { useState } from 'react';
import { VscCode } from 'react-icons/vsc';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

const CodeBlock = ({ addCode }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <>
      <VscCode onClick={handleOpen}/>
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
            const rows = formJson.rows;
            const cols = formJson.cols;
            const content = formJson.code;
            const fontSize = formJson.fontSize;
            addCode(rows, cols, content, fontSize);
          },
        }}
    >
        <DialogTitle>Create a code block</DialogTitle>
        <DialogContent>
        <TextField
            required
            margin="dense"
            id="rows"
            name="rows"
            label="Rows (Only numbers)"
            type="number"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="cols"
            name="cols"
            label="Cols (Only numbers)"
            type="number"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="code"
            name="code"
            label="Code"
            type="text"
            fullWidth
            rows={4}
            multiline
            variant="standard"
            sx={{ border: '2px solid black', padding: '10px' }}
        />
        <TextField
            required
            margin="dense"
            id="fontSize"
            name="fontSize"
            label="fontSize"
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

export default CodeBlock;
