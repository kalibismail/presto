import React, { useState } from 'react';
import styled from 'styled-components';
import { CiText } from 'react-icons/ci';
import Dialog from '@mui/material/Dialog';
import Button from 'react-bootstrap/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';

const TextButton = ({ createBlock }) => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <>
      <ToolElement onClick={handleOpen}><CiText/></ToolElement>
      <Dialog
        open={open}
        onClose={handleClose}
        PaperProps={{
          component: 'form',
          onSubmit: (event) => {
            event.preventDefault();
            const formData = new FormData(event.currentTarget);
            const formJson = Object.fromEntries(formData.entries());
            const rows = parseInt(formJson.rows);
            const cols = parseInt(formJson.cols);
            const text = formJson.content;
            const fontSize = parseInt(formJson.fontSize);
            const color = formJson.color;
            const type = 'text'
            const content = ''
            createBlock(rows, cols, text, fontSize, color, type, content);
          },
        }}
    >
        <DialogTitle>Crate a Textfiled</DialogTitle>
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
            id="content"
            name="content"
            label="Text"
            type="text"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="fontSize"
            name="fontSize"
            label="Font-size (Only numbers))"
            type="number"
            fullWidth
            variant="standard"
        />
        <TextField
            required
            margin="dense"
            id="color"
            name="color"
            label="Color (HEX)"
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

const ToolElement = styled.div`
  border: 2px solid grey;
  border-radius: 15px;
  text-align: center;
  padding: 10px;
`
export default TextButton;
