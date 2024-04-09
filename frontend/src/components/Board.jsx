import React, { useEffect, useState } from 'react';
import Thumbnail from './Thumbnail';
import Box from '@mui/material/Box';
import styled from 'styled-components';
import { Button } from '@mui/material';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

const Board = ({ data }) => {
  const [open, setOpen] = useState(false);
  const [cards, setCards] = useState([]);
  const Container = styled.div`
      height: 90vh;
      width: 100vw;
  `;

  useEffect(() => {
    convertDataToCards();
  }, [])

  const convertDataToCards = () => {
    console.log('converting data to cards');
  }

  const addThumbnail = (title) => {
    console.log('add thumbnail');
    const newCard = { id: cards.length + 1, title: title, desc: '' };
    setCards([...cards, newCard]);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
      <Container>
          <Box sx={{ height: '100%', transform: 'translateZ(0px)', flexGrow: 1, padding: '20px' }}>
              <div style={{ display: 'flex', gap: '20px', margin: '20px', width: '100vw', flexWrap: 'wrap' }}>

                  <React.Fragment>
                      <Button variant="outlined" onClick={handleClickOpen} sx={{ maxWidth: 300, minHeight: 150, border: '2px solid black' }}>
                          Create new presentation
                      </Button>
                      <Dialog
                          open={open}
                          onClose={handleClose}
                          PaperProps={{
                            component: 'form',
                            onSubmit: (event) => {
                              event.preventDefault();
                              const formData = new FormData(event.currentTarget);
                              const formJson = Object.fromEntries(formData.entries());
                              const title = formJson.title;
                              console.log(title);
                              addThumbnail(title);
                              handleClose();
                            },
                          }}
                      >
                          <DialogTitle>New Presentation</DialogTitle>
                          <DialogContent>
                          <TextField
                              autoFocus
                              required
                              margin="dense"
                              id="name"
                              name="title"
                              label="Title"
                              type="text"
                              fullWidth
                              variant="standard"
                          />
                          </DialogContent>
                          <DialogActions>
                          <Button onClick={handleClose}>Cancel</Button>
                          <Button type="submit">Create</Button>
                          </DialogActions>
                      </Dialog>
                  </React.Fragment>

                  {cards.map((card, index) => (
                    <Thumbnail key={index} id={card.id} title={card.title} desc={card.desc}/>
                  ))}
              </div>
          </Box>
      </Container>
  );
}

export default Board;
