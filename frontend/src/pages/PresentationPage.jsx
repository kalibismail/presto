import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import NavBar from '../components/Nav';
import styled from 'styled-components';
import Button from 'react-bootstrap/Button';

const PresentationPage = ({ removeToken }) => {
  const { presentationId } = useParams();
  const location = useLocation();
  const { presentation } = location.state;
  const [slides, setSlide] = useState([]);
  const [count, setCount] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [selectedSlideIndex, setSelectedSlideIndex] = useState(null);

  useEffect(() => {
    console.log(presentation);
    setCount(slides.length);
    setTitle(presentation.title);
    if (presentation.slides) {
      setSlide(presentation.slides);
    }
  }, []);

  const addSlide = () => {
    const newSlide = [...slides];
    newSlide.push({
      slide_no: count,
      elements: {},
    });
    setCount(count + 1);
    setSlide(newSlide);
    presentation.slides = slides;
  };

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
  };

  const toggleEdit = () => {
    if (isEditing) {
      presentation.title = title;
    }
    setIsEditing(!isEditing);
  };

  const displaySlideContent = (index) => {
    setSelectedSlideIndex(index);
  };

  return (
    <>
      <NavBar name={'Presentation'} removeToken={removeToken} />
      <Title>
        <input
          type='text'
          value={title}
          onChange={handleTitleChange}
          disabled={!isEditing}
        />
        <Button onClick={toggleEdit} variant='text'>
          {isEditing ? 'Save' : 'Change title'}
        </Button>
        <Button onClick={addSlide} variant='text'> Add slides</Button>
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
    </>
  );
};

const Container = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  padding: 10px;
  background-color: black;
`;

const Title = styled.div`
  padding-left: 10px;
  border: none;
  outline: none;
`;

const SlideList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 10px;
`;

const ListElement = styled.div`
  width: 200px;
  height: 150px;
  background-color: pink;
`

const Content = styled.div`
  width: 1200px;
  height: 600px;
  background-color: white;
`

export default PresentationPage;
