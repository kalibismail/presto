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
  const [left, setLeft] = useState(0);
  const [top, setTop] = useState(0);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const update = () => {
      if (contentRef.current) {
        setWidth(contentRef.current.offsetWidth);
        setHeight(contentRef.current.offsetHeight);
        setLeft(contentRef.current.offsetLeft);
        setTop(contentRef.current.offsetTop);
      }
    };

    update();
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    let singleClickTimer;
    if (clicks === 1) {
      singleClickTimer = setTimeout(function () {
        doSingleClickThing();
        setClicks(0);
      }, 250);
    } else if (clicks === 2) {
      doDoubleClickThing();
      setClicks(0);
    }
    return () => clearTimeout(singleClickTimer);
  }, [clicks]);

  const doSingleClickThing = () => {
    console.log('Left click');
    setDraggable(true);
    setResizeable(true);
  };

  const doDoubleClickThing = () => {
    console.log('double clicked!');
  };

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'click') {
      setClicks(clicks + 1);
    } else if (e.type === 'contextmenu') {
      console.log('Right click');
    }
  };

  const outFocus = (e) => {
    setDraggable(false);
    setResizeable(false);
  }

  return (
    <Container>
      <Content className='preview' ref={contentRef} onClick={outFocus}>
      <div className='target'
            onClick={handleClick}
            style={{
              left: `${left}px`,
              top: `${top}px`,
              width: '100px',
              height: '100px',
              position: 'absolute',
            }}>
            text1
      </div>
      <div className='target'
            onClick={handleClick}
            style={{
              left: `${left}px`,
              top: `${top}px`,
              width: '100px',
              height: '100px',
              position: 'absolute',
            }}>
            text2
      </div>
      <Moveable
        target={'.target'}
        snapContainer='.preview'
        individualGroupable={true}
        draggable={isDraggable}
        resizable={isResizeable}
        snappable={true}
        renderDirections={['nw', 'ne', 'sw', 'se']}
        bounds={{
          left: 0,
          top: 0,
          right: width,
          bottom: height,
        }}
        // onDrag={(e) => {
        //   e.target.style.transform = e.transform;
        //   // setPosx(e.translate[0]);
        //   // setPosy(e.translate[1]);
        // }}
        // onResize={(e) => {
        //   const newWidth = Math.max(e.width, 2);
        //   const newHeight = Math.max(e.height, 2);
        //   e.target.style.width = `${newWidth}px`;
        //   e.target.style.height = `${newHeight}px`;
        //   e.target.style.transform = e.drag.transform;
        //   // setWidth(newWidth);
        //   // setHeight(newHeight);
        // }}
        onRender={e => {
          e.target.style.cssText += e.cssText;
        }}
      />
      <SlideNumberDisplay>{slide.slide_no}</SlideNumberDisplay>
      </Content>
    </Container>
  )
}

const Container = styled.div`
  width: 100%;
  height: 100%;
  background: white;
`

const Content = styled.div`
  width: 100%;
  height: 100%;
`

const SlideNumberDisplay = styled.div`
  height: 50px;
  width: 50px;
  font-size: 1em;
  color: #333333;
`

export default Slide;
