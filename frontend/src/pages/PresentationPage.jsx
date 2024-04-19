import React, { useContext, useEffect, useRef, useState } from 'react';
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
import Arrows from '../components/Arrows';
import Slide from '../components/Slide';

const PresentationPage = ({ removeToken }) => {
  const { presentationId } = useParams();
  const { presentations, setPresentations, setDefaultThemeGlobal } = useContext(PresentationsContext);
  const [presentation, setPresentation] = useState(presentations.filter(p => p.id === Number(presentationId))[0])
  const [slides, setSlides] = useState(presentation.slides);
  const [title, setTitle] = useState(presentation.title);
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [thumbnail, setThumbnail] = useState(presentation.thumbnail);
  const [thumbnailModalOpen, setThumbnailModalOpen] = useState(false);
  const [theme, setTheme] = useState(presentation.theme)
  const [currTheme, setCurrTheme] = useState()
  const [gradTheme, setGradeTheme] = useState()
  const [secTheme, setSecTheme] = useState()
  const [defaultTheme, setDefaultTheme] = useState()
  const [themeModalOpen, setThemeModalOpen] = useState(false)
  const navigate = useNavigate();
  const divRef = useRef(null);

  useEffect(() => {
    const newPresentations = [...presentations]
    const index = newPresentations.indexOf(newPresentations.filter(p => p.id === Number(presentationId))[0])
    newPresentations[index] = presentation
    setPresentations(newPresentations)
    focusDiv()
  }, [presentation])

  useEffect(() => {
    const newPresentation = { ...presentation }
    newPresentation.slides = slides
    const now = new Date()
    newPresentation.modifiedAt = now.toISOString()
    setPresentation(newPresentation)
  }, [slides])

  useEffect(() => {
    if (!slides.length) {
      addSlide()
    }
  }, [])

  useEffect(() => {
    focusDiv()
  }, [editOpen])

  useEffect(() => {
    const newPresentation = { ...presentation }
    newPresentation.title = title
    setPresentation(newPresentation)
  }, [title])

  useEffect(() => {
    const newPresentation = { ...presentation }
    newPresentation.thumbnail = thumbnail
    setPresentation(newPresentation)
  }, [thumbnail])

  useEffect(() => {
    if (!theme) {
      return
    }
    const newSlide = { ...slides[selectedSlideIndex] }
    newSlide.theme = theme
    editSlide(newSlide)
    if (defaultTheme) {
      setDefaultThemeGlobal(theme)
    }
  }, [theme])

  const focusDiv = () => {
    if (editOpen === false && divRef.current) {
      divRef.current.focus()
    }
  }

  const addSlide = () => {
    const newSlide = {
      slide_no: slides.length,
      theme: undefined,
      elements: [],
    }
    setSlides([...slides, newSlide]);
  };

  const deleteSlide = () => {
    if (slides.length > 1) {
      let newSlides = [...slides]
      if (selectedSlideIndex === 0) {
        newSlides.shift()
        newSlides = newSlides.map(slide => {
          return {
            ...slide,
            slide_no: slide.slide_no - 1
          }
        })
      } else {
        newSlides = newSlides.filter(slide => slide.slide_no !== selectedSlideIndex)
        newSlides = newSlides.map(slide => {
          if (slide.slide_no > selectedSlideIndex) {
            return {
              ...slide,
              slide_no: slide.slide_no - 1
            }
          }
          return {
            ...slide
          }
        })
        if (selectedSlideIndex === newSlides.length) {
          setSelectedSlideIndex(selectedSlideIndex - 1)
        }
      }
      setSlides(newSlides)
    } else {
      alert('Error: Cannot delete the last slide. Maybe try deleting the presentation instead.')
    }
  }

  const editSlide = (slide) => {
    const index = slides.indexOf(slides.filter(s => s.slide_no === slide.slide_no)[0])
    const newSlides = [...slides]
    newSlides[index] = slide
    setSlides(newSlides)
  }

  const deletePresentation = () => {
    setOpen(false);
    const newPresentations = presentations.filter(p => p.id !== Number(presentationId));
    setPresentations(newPresentations);
    navigate('/dashboard')
  }

  const canLeft = () => {
    return selectedSlideIndex !== 0
  }

  const leftSlide = () => {
    if (canLeft()) {
      setSelectedSlideIndex(selectedSlideIndex - 1)
    }
  }

  const canRight = () => {
    return selectedSlideIndex !== slides.length - 1
  }

  const rightSlide = () => {
    if (canRight()) {
      setSelectedSlideIndex(selectedSlideIndex + 1)
    }
  }

  const handleKeyDown = (event) => {
    if (event.target.tagName !== 'DIV') {
      return
    }
    if (event.key === 'ArrowLeft') {
      leftSlide()
    } else if (event.key === 'ArrowRight') {
      rightSlide()
    }
  };

  const handleBack = () => {
    navigate('/dashboard')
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

  const handleThumbnailModalOpen = () => {
    setThumbnailModalOpen(true);
  };

  const handleThumbnailModalClose = () => {
    setThumbnailModalOpen(false);
  };

  const handleThemeModalOpen = () => {
    setThemeModalOpen(true)
  }

  const handleThemeModalClose = (e) => {
    setThemeModalOpen(false)
    if (e.target.type !== 'submit') {
      return
    }
    if (gradTheme) {
      if (currTheme && secTheme) {
        setTheme(`linear-gradient(135deg, ${currTheme}, ${secTheme})`)
      } else if (currTheme) {
        setTheme(`linear-gradient(135deg, ${currTheme}, transparent)`)
      } else if (secTheme) {
        setTheme(`linear-gradient(135deg, transparent, ${secTheme})`)
      }
    } else {
      setTheme(currTheme)
    }
  }

  return (
    <div tabIndex={0} ref={divRef} onKeyDown={handleKeyDown} style={{ overflow: 'hidden' }}>
      <NavBar name={'Presentation'} removeToken={removeToken} />
      <Title >
        <label><h1>{title}</h1></label>
        <Button variant='outlined' onClick={handleClickEditOpen} sx={{ maxWidth: 300, minHeight: 150, border: '2px solid black' }}>
            Edit title
        </Button>
        <Button variant='outlined' onClick={handleThumbnailModalOpen}>Edit Thumbnail</Button>
        <Button onClick={addSlide} variant='text'> Add slides</Button>
        <Button onClick={deleteSlide} variant='text'>Delete slide</Button>
        <Button variant='outlined' onClick={handleThemeModalOpen}>Edit Theme</Button>
        <Dialog
            style={{ zIndex: 9999 }}
            open={editOpen}
            onClose={handleEditClose}
            PaperProps={{
              component: 'form',
              onSubmit: (event) => {
                event.preventDefault();
                const formData = new FormData(event.currentTarget);
                const formJson = Object.fromEntries(formData.entries());
                const title = formJson.title;
                setTitle(title);
              },
            }}
        >
          <DialogTitle>Change presentation title</DialogTitle>
          <DialogContent>
            <TextField
                required
                margin='dense'
                id='name'
                name='title'
                label='Title'
                type='text'
                fullWidth
                variant='standard'
                defaultValue={title}
            />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleEditClose}>Cancel</Button>
              <Button type='submit' onClick={handleEditClose}>Submit</Button>
            </DialogActions>
        </Dialog>
        <Dialog
          open={thumbnailModalOpen}
          onClose={handleThumbnailModalClose}
          aria-labelledby='thumbnail-dialog-title'
          PaperProps={{
            onChange: (e) => {
              e.preventDefault()
              const file = e.target.files[0];
              const reader = new FileReader();
              reader.onload = () => {
                setThumbnail(reader.result);
              };
              reader.readAsDataURL(file)
            }
          }}
        >
          <DialogTitle id='thumbnail-dialog-title'>Change Thumbnail</DialogTitle>
          <DialogContent>
            <input
              type='file'
              accept='image/*'
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleThumbnailModalClose}>Cancel</Button>
            <Button type='submit' onClick={handleThumbnailModalClose}>Save</Button>
          </DialogActions>
        </Dialog>
        <Dialog
          open={themeModalOpen}
          onClose={handleThemeModalClose}
          aria-labelledby='theme-dialog-title'
          PaperProps={{
            onChange: e => {
              if (e.target.name === 'currTheme') setCurrTheme(e.target.value)
              else if (e.target.name === 'gradTheme') setGradeTheme(e.target.checked)
              else if (e.target.name === 'secTheme') setSecTheme(e.target.value)
              else if (e.target.name === 'defaultTheme') setDefaultTheme(e.target.checked)
            }
          }}
        >
          <DialogTitle id='thumbnail-dialog-title'>Change Theme</DialogTitle>
          <DialogContent style={{ textAlign: 'center' }}>
            <label htmlFor='currTheme' style={{ padding: '5px' }}>Primary:</label>
            <input
              type='color'
              name='currTheme'
              required
            />
            <br />
            <label htmlFor='currTheme' style={{ padding: '5px' }}>Use Gradient (Secondary colour only applies if this is checked)? </label>
            <input
              type='checkbox'
              name='gradTheme'
            />
            <br />
            <label htmlFor='secTheme' style={{ padding: '5px' }}>Secondary:</label>
            <input
              type='color'
              name='secTheme'
            />
            <br />
            <label htmlFor='currTheme' style={{ padding: '5px' }}>Default? </label>
            <input
              type='checkbox'
              name='defaultTheme'
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleThemeModalClose}>Cancel</Button>
            <Button type='submit' onClick={handleThemeModalClose}>Save</Button>
          </DialogActions>
        </Dialog>
        <BackDelete>
          <Arrows direction={'left'} leftSlide={leftSlide} hidden={!canLeft()}/>
          <Arrows direction={'right'} rightSlide={rightSlide} hidden={!canRight()}/>
          <Button variant='outlined' color='error' onClick={handleClickOpen}>Delete presentation</Button>
          <Button onClick={handleBack} variant='text'> Back</Button>
          <Dialog
            style={{ zIndex: 9999 }}
            open={open}
            onClose={handleClose}
            aria-labelledby='alert-dialog-title'
            aria-describedby='alert-dialog-description'
          >
            <DialogTitle id='alert-dialog-title'>
              {'Delete this presentation'}
            </DialogTitle>
            <DialogContent>
              <DialogContentText id='alert-dialog-description'>
                Are you sure?
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>No</Button>
              <Button onClick={deletePresentation} autoFocus>Yes</Button>
            </DialogActions>
          </Dialog>
        </BackDelete>
      </Title>
      <Container>
        <SlideList>
          {slides.length > 0 && slides.map((slide, index) => {
            return <ListElement key={index} onClick={() => displaySlideContent(index)} >{slide.slide_no}</ListElement>
          })}
        </SlideList>
        {
          slides.length > 0 &&
          <Slide editSlide={editSlide} slide={slides[selectedSlideIndex]}>
            {slides[selectedSlideIndex].slide_no}
          </Slide>
        }
      </Container>
    </div>
  );
};

const Container = styled.div`
  display: flex;
  flex-grow: 1;
  flex-direction: row;
  height: calc(100vh - 66px - 48px);
  gap: 10px;
  padding: 10px;
`;

const Title = styled.div`
  padding: 5px;
  padding-left: 20px;
  border: none;
  outline: none;
  display: flex;
`;

const BackDelete = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-left: auto;
  width: auto;
  padding-right: 20px;
`;

const SlideList = styled.div`
  display: flex;
  overflow-y: auto;
  min-width: 225px;
  align-items: center;
  flex-direction: column;
  gap: 10px;
`;

const ListElement = styled.div`
  flex-shrink: 0;
  width: 200px;
  height: 150px;
  flex-shrink: 0;
  border: 1px solid #000;
  transition: background-color 0.3s ease;
  cursor: pointer;

  &:hover {
    background-color: #F6FAFE;
  }
`;

export default PresentationPage;
