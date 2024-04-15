import React from 'react';
import styled from 'styled-components';

const Slide = ({ slide, editSlide }) => {
  console.log(slide)
  return (
    <Content>
      content for slide {slide.slide_no}
      <SlideNumberDisplay>{slide.slide_no}</SlideNumberDisplay>
    </Content>
  )
}

const Content = styled.div`
  position: relative;
  width: 100%;
  background-color: white;
`

const SlideNumberDisplay = styled.div`
  position: absolute;
  height: 50px;
  width: 50px;
  text-align: center;
  bottom: 0px;
  left: 0px;
  font-size: 1em;
  color: #333333;
`

export default Slide
