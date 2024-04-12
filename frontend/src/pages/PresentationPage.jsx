import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NavBar from '../components/Nav';
import styled from 'styled-components';
import Button from 'react-bootstrap/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContentText from '@mui/material/DialogContentText';
import TextField from '@mui/material/TextField';
import { PresentationsContext } from '../PresentationsContext';
import TextButton from '../components/TextButton';
import ImageButton from '../components/ImageButton';
import VideoButton from '../components/VideoButton';
import CodeBloack from '../components/CodeBloack';

const PresentationPage = ({ removeToken }) => {
  const { presentationId } = useParams();
  const { presentations, setPresentations } = useContext(PresentationsContext);
  const [presentation, setPresentation] = useState(presentations.filter(p => p.id === Number(presentationId))[0])
  const [slides, setSlides] = useState(presentation.slides);
  const [count, setCount] = useState(slides.length);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(presentation.title);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(null);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const newPresentations = [...presentations]
    const index = newPresentations.indexOf(newPresentations.filter(p => p.id === Number(presentationId))[0])
    newPresentations[index] = presentation
    setPresentations(newPresentations)
  }, [presentation])

  useEffect(() => {
    if (!slides.length) {
      addSlide()
    }
    setSelectedSlideIndex(0)
  }, [])

  useEffect(() => {
    const newPresentation = { ...presentation }
    newPresentation.title = title
    setPresentation(newPresentation)
  }, [title])

  const addSlide = () => {
    const newSlide = {
      slide_no: count,
      elements: {},
    }
    const newSlides = [...slides, newSlide]
    setCount(count + 1);
    setSlides([...slides, newSlide]);
    const newPresentation = { ...presentation }
    newPresentation.slides = newSlides
    const now = new Date()
    newPresentation.modifiedAt = now.toISOString()
    setPresentation(newPresentation)
  };

  const deletePresentation = () => {
    console.log('deleting presentation')
    const newPresentations = presentations.filter(p => p.id !== Number(presentationId));
    setPresentations(newPresentations);
    navigate('/dashboard')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      toggleEdit();
    }
  };

  const handleBack = (event) => {
    navigate('/dashboard')
  };

  const toggleEdit = () => {
    if (isEditing) {
      const newPresentation = { ...presentation }
      newPresentation.title = title;
      const now = new Date()
      newPresentation.modifiedAt = now.toISOString()
      setPresentation(newPresentation)
    }
    setIsEditing(!isEditing);
  };

  const displaySlideContent = (index) => {
    setSelectedSlideIndex(index);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickEditOpen = () => {
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
  };

  return (
    <>
      <div onKeyDown={handleKeyDown}>
      <NavBar name={'Presentation'} removeToken={removeToken} />
      <Title >
        <label><h1>{title}</h1></label>
      <Button variant="outlined" onClick={handleClickEditOpen} sx={{ maxWidth: 300, minHeight: 150, border: '2px solid black' }}>
          Edit title
      </Button>
      <Button onClick={addSlide} variant='text'> Add slides</Button>
      <Tools>
        <TextButton></TextButton>
        <ImageButton></ImageButton>
        <CodeBloack></CodeBloack>
        <VideoButton></VideoButton>
      </Tools>
      <BackDelete>
      <Dialog
          open={editOpen}
          onClose={handleClose}
          PaperProps={{
            component: 'form',
            onSubmit: (event) => {
              event.preventDefault();
              const formData = new FormData(event.currentTarget);
              const formJson = Object.fromEntries(formData.entries());
              const title = formJson.title;
              setTitle(title);
              handleEditClose();
            },
          }}
      >
          <DialogTitle>Change presentation title</DialogTitle>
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
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button type="submit" >Submit</Button>
          </DialogActions>
        </Dialog>
        <Dialog
          open={open}
          onClose={handleClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
            {'Delete this presentation'}
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              Are you sure?
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>No</Button>
            <Button onClick={deletePresentation} autoFocus>Yes</Button>
          </DialogActions>
        </Dialog>
        <Button variant="outlined" color="error" onClick={handleClickOpen}>Delete presentation</Button>
        <Button onClick={handleBack} variant='text'> Back</Button>
      </BackDelete>
      </Title>
      <Container>
        <SlideList>
          {slides.length > 0 && slides.map((slides, index) => {
            return <ListElement key={index} onClick={() => displaySlideContent(index)} >{slides.slide_no}</ListElement>
          })}
        </SlideList>

        {selectedSlideIndex !== null && (
          <Content>
            Content for slides {slides[selectedSlideIndex].slide_no}
          </Content>
        )}
      </Container>
      </div>
    </>
  );
};

const Container = styled.div`
  display: flex;
  flex-grow: 1;
  flex-direction: row;
  height: calc(100vh - 38px - 48px);
  gap: 10px;
  padding: 10px;
  background-color: black;
  height: 84vh;
`;

const Title = styled.div`
  padding: 5px;
  padding-left: 20px;
  border: none;
  outline: none;
  display: flex;
`;

const Tools = styled.div`
  margin-left: 20px;
  display: flex;
  gap: 10px;
`

const BackDelete = styled.div`
  display: flex;            // Keeps inner items aligned as needed
  justify-content: flex-end;  // Aligns children to the right
  margin-left: auto;       // Pushes the div itself to the right
  width: auto;             // Adjust width as necessary
  padding-right: 20px;
`;

const SlideList = styled.div`
  display: flex;
  overflow-y: auto;
  flex-direction: column;
  gap: 20px;
`;

const ListElement = styled.div`
  flex-shrink: 0;
  width: 200px;
  height: 150px;
  flex-shrink: 0;
  background-color: pink;
  transition: background-color 0.3s ease;  // Smooth transition for the background color change
  cursor: pointer;  // Changes the cursor to a pointer when the mouse hovers over this element

  &:hover {
    background-color: lightblue;  // Change to lightblue when hovered
  }
`;
const Content = styled.div`
  width: 100%;
  background-color: white;
`

export default PresentationPage;
