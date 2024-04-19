import React from 'react';
import { FaLongArrowAltLeft, FaLongArrowAltRight } from 'react-icons/fa';
import styled from 'styled-components';

const Arrows = ({ direction, leftSlide, rightSlide, hidden }) => {
  if (direction === 'left') {
    return (
      <>
        {
          hidden
            ? <EmptyArrowDiv>
            </EmptyArrowDiv>
            : <ArrowDiv onClick={leftSlide} style={{ cursor: 'pointer', userSelect: 'none' }}>
              <FaLongArrowAltLeft/>
            </ArrowDiv>
        }
      </>
    )
  } else if (direction === 'right') {
    return (
      <>
        {
          hidden
            ? <EmptyArrowDiv>
            </EmptyArrowDiv>
            : <ArrowDiv onClick={rightSlide} style={{ cursor: 'pointer', userSelect: 'none' }}>
              <FaLongArrowAltRight/>
            </ArrowDiv>
        }
      </>
    )
  }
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
const EmptyArrowDiv = styled.div`
height: 50px;
width: 50px;
margin: 2px;
`

export default Arrows
