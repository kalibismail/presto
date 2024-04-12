import React from 'react';
import { FaLongArrowAltLeft, FaLongArrowAltRight } from 'react-icons/fa';
import styled from 'styled-components';

const Arrows = ({ leftSlide, rightSlide }) => {
  return (
    <>
      <ArrowDiv onClick={leftSlide} style={{ cursor: 'pointer' }}>
        <FaLongArrowAltLeft/>
      </ArrowDiv>
      <ArrowDiv onClick={rightSlide} style={{ cursor: 'pointer' }}>
        <FaLongArrowAltRight/>
      </ArrowDiv>
    </>
  )
}

const ArrowDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  width: 50px;
  border-radius: 5px;
  border: 1px solid black;
  margin: 2px;
`
export default Arrows
