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

const Board = ({ data, appendPresentation }) => {
  const [open, setOpen] = useState(false);
  const [presentations, setPresentations] = useState([]);
  const Container = styled.div`
      height: 90vh;
      width: 100vw;
  `;

  useEffect(() => {
    convertDataToCards();
  }, [data])

  const convertDataToCards = () => {
    if (!data.presentations || (data.presentations && !data.presentations.length)) return
    console.log('converting data to presentations');
    setPresentations(data.presentations)
  }

  const addPresentation = (title) => {
    const now = new Date()
    const newPresentation = {
      id: presentations.length + 1,
      title,
      desc: '',
      createdAt: now,
      modifiedAt: now,
      slides: [],
    };
    appendPresentation(newPresentation)
  };

  // const updateSlides = (id, slides) => {
  //   const newPresentation = [];

  //   setPresentations(newPresentation);
  // }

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
                              addPresentation(title);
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

                  {presentations.length > 0 && presentations.map((presentation, index) => (
                    <Thumbnail key={index} id={presentation.id} title={presentation.title} desc={presentation.desc} presentation={presentation}/>
                  ))}
              </div>
          </Box>
      </Container>
  );
}

export default Board;
