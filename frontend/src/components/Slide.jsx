import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Moveable from 'react-moveable';

const Slide = ({ slide, editSlide }) => {
  // const [block, setBlocks] = useState([]);
  const [isDraggable, setDraggable] = useState(false);
  const [isResizeable, setResizeable] = useState(false);
  const contentRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      if (contentRef.current) {
        setWidth(contentRef.current.offsetWidth);
        setHeight(contentRef.current.offsetHeight);
        console.log(width);
        console.log(height);
      }
    };

    update();
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  }, []);

  const handleBlockClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDraggable(true);
    setResizeable(true);
  }

  const outFocus = (e) => {
    setDraggable(false);
    setResizeable(false);
  }

  return (
    <Container>
      <Content className='preview' ref={contentRef} onClick={outFocus}>
      <div className='target target1'
            onClick={handleBlockClick}
            style={{
              left: '0px',
              top: '0px',
              transform: 'translate(150px, 100px)',
              width: '100px',
              height: '100px',
              position: 'relative',
            }}>
              <div style={{
                left: '0px',
                top: '0px',
                width: '100%',
                height: '100%'
              }}
                  >Targetdada
              </div>
      </div>

      <div className='target target2'
            onClick={handleBlockClick}
            style={{
              left: '0px',
              top: '0px',
              transform: 'translate(150px, 100px)',
              width: '100px',
              height: '100px',
              position: 'relative',
            }}>
              <div style={{
                left: '0px',
                top: '0px',
                width: '100%',
                height: '100%'
              }}
                  >Targetdada
              </div>
      </div>
      <Moveable
        target={'.target'}
        snapContainer='.preview'
        individualGroupable={true}
        draggable={isDraggable}
        snappable={true}
        resizable={isResizeable}
        keepRatio={false}
        throttleResize={1}
        renderDirections={['nw', 'ne', 'sw', 'se']}
        bounds={{
          left: 0,
          top: 0,
          right: width,
          bottom: height,
        }}
        onDrag={(e) => {
          e.target.style.transform = e.transform;
          // setPosx(e.translate[0]);
          // setPosy(e.translate[1]);
        }}
        onResize={(e) => {
          const newWidth = Math.max(e.width, 2);
          const newHeight = Math.max(e.height, 2);

          e.target.style.width = `${newWidth}px`;
          e.target.style.height = `${newHeight}px`;
          e.target.style.transform = e.drag.transform;
          // setWidth(newWidth);
          // setHeight(newHeight);
        }}
      />
      </Content>
      <SlideNumberDisplay>{slide.slide_no}</SlideNumberDisplay>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  height: 100%;
`

const Content = styled.div`
  width: 100%;
  height: 100%;
  background: white;
  transformOrigin: top left;
`

const SlideNumberDisplay = styled.div`
  height: 50px;
  width: 50px;
  text-align: center;
  font-size: 1em;
  color: #333333;
`

export default Slide;
