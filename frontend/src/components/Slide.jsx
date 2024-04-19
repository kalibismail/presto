import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Moveable from 'react-moveable';
import Editor from '@monaco-editor/react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';

const Slide = ({ slide, editSlide }) => {
  const [elements, setElements] = useState([]);
  const [isDraggable, setDraggable] = useState(false);
  const [isResizeable, setResizeable] = useState(false);
  const contentRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [left, setLeft] = useState(0);
  const [top, setTop] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [selectedBlockIndex, setSelectedBlockIndex] = useState(null);
  const editorRef = useRef(null);
  // const [videoRefs, setVideoRefs] = useState([]);
  // const refs = useRef([]);

  const [language, setLanguage] = React.useState('');

  const handleChange = (event) => {
    setLanguage(event.target.value);
  };

  useEffect(() => {
    setElements(slide.elements);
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
    const newSlide = { ...slide }
    newSlide.elements = elements
    editSlide(newSlide)
  }, [elements])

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
  // const attemptPlay = (ref) => {
  //   ref &&
  //     ref.current &&
  //     ref.current.play().catch(error => {
  //       console.error("Error attempting to play", error);
  //     });
  // };

  // useEffect(() => {
  //   videoRefs &&
  //   videoRefs.forEach((video, index) => {
  //     const ref = refs.current[index];
  //     attemptPlay(ref);
  //   });
  // }, [videoRefs]);

  const doSingleClickThing = () => {
    console.log(elements);
    setDraggable(true);
    setResizeable(true);
  };

  const doDoubleClickThing = () => {
    console.log('double clicked!');
  };

  const handleClick = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'click') {
      setClicks(clicks + 1);
      setSelectedBlockIndex(index);
    } else if (e.type === 'contextmenu') {
      const newElements = elements.filter(element => elements.indexOf(element) !== selectedBlockIndex);
      setSelectedBlockIndex(null);
      setElements(newElements);
      console.log('Right click');
    }
  };

  const outFocus = (e) => {
    setDraggable(false);
    setResizeable(false);
    setSelectedBlockIndex(null);
  }

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  }

  const addElement = (e, contentType) => {
    e.preventDefault();
    const newElements = [...elements];

    if (contentType === 'text') {
      newElements.push({
        left,
        top,
        width: '10',
        height: '10',
        contentType,
        color: '#eb4034',
        content: 'Hello',
        fontSize: '1.25',
      });
    } else if (contentType === 'img') {
      newElements.push({
        left,
        top,
        width: '10',
        height: '10',
        contentType,
        desc: 'unsw',
        content: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8vCGjalXRvCdH4L5kaI0MaQP2N5a0aV5pzZF1UZq0Zw&s',
      });
    } else if (contentType === 'video') {
      newElements.push({
        left,
        top,
        width: '20',
        height: '20',
        contentType,
        autoplay: true,
        content: 'https://stream.mux.com/6fiGM5ChLz8T66ZZiuzk1KZuIKX8zJz00/medium.mp4',
      });
    } else if (contentType === 'code') {
      newElements.push({
        left,
        top,
        width: '50',
        height: '50',
        contentType,
        color: '#eb4034',
        content: 'console.log("hello, world")',
        fontSize: '1.25',
      });
    }
    setElements(newElements);
  }

  return (
    <Container>
      <button onClick={(e) => addElement(e, 'text')}>add text</button>
      <button onClick={(e) => addElement(e, 'img')}>add img</button>
      <button onClick={(e) => addElement(e, 'video')}>add video</button>
      <button onClick={(e) => addElement(e, 'code')}>add code</button>
      <Content className='preview' ref={contentRef} onClick={outFocus}>
        {slide.elements.length > 0 &&
          slide.elements.map((b, index) => (
            <>
              {
              b.contentType === 'text' &&
              <textarea className={`target${index} text`}
                    key={index}
                    onClick={(e) => handleClick(e, index)}
                    onContextMenu={e => handleClick(e, index)}
                    cols={parseInt(b.height)}
                    rows={parseInt(b.width)}
                    defaultValue={b.content}
                    style={{
                      display: 'block',
                      left: `${b.left}px`,
                      top: `${b.top}px`,
                      position: 'absolute',
                      zIndex: `${index}`,
                      color: `${b.color}`,
                      border: '2px solid lightgrey',
                      overflow: 'hidden',
                      textAlign: 'left',
                      fontSize: `${b.fontSize}em`,
                      resize: 'none',
                    }}>
                </textarea>
              }
              {
                b.contentType === 'img' &&
                <img className={`target${index} img`}
                        key={index}
                        onClick={(e) => handleClick(e, index)}
                        onContextMenu={e => handleClick(e, index)}
                        src={`${b.content}`}
                        alt={`${b.desc}`}
                        style={{
                          left: `${b.left}px`,
                          top: `${b.top}px`,
                          width: `${b.width}%`,
                          height: `${b.height}%`,
                          position: 'absolute',
                          zIndex: `${index}`,
                          backgroundRepeat: 'cover',
                        }}
                />
              }
              {
                b.contentType === 'video' &&
                <div className={`target${index} video`}
                      key={index}
                      onClick={(e) => handleClick(e, index)}
                      onContextMenu={e => handleClick(e, index)}
                      style={{
                        left: `${b.left}px`,
                        top: `${b.top}px`,
                        width: `${b.width}%`,
                        height: `${b.height}%`,
                        position: 'absolute',
                        zIndex: `${index}`,
                        padding: '10px',
                        background: 'lightblue',
                      }}>
                  <video
                        muted
                        controls
                        src={`${b.content}`}
                        style={{
                          width: '100%',
                          height: '100%',
                        }}
                  />
                </div>
              }
              {
                b.contentType === 'code' &&
                <div className={`target${index} code`}
                      key={index}
                      onClick={(e) => handleClick(e, index)}
                      onContextMenu={e => handleClick(e, index)}
                      style={{
                        left: `${b.left}px`,
                        top: `${b.top}px`,
                        width: `${b.width}%`,
                        height: `${b.height}%`,
                        position: 'absolute',
                        zIndex: `${index}`,
                        padding: '10px',
                        paddingTop: '0',
                        backgroundColor: 'lightblue',
                        borderRadius: '10px',
                      }}>
                  <div>
                  <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                  <InputLabel id='demo-select-small-label'>Language</InputLabel>
                      <Select
                        labelId="demo-select-small-label"
                        id="demo-select-small"
                        value={language}
                        label="Language"
                        onChange={handleChange}
                      >
                        <MenuItem value={'javascript'}>Javascript</MenuItem>
                        <MenuItem value={'python'}>Python</MenuItem>
                        <MenuItem value={'cpp'}>C++</MenuItem>
                      </Select>
                  </FormControl>
                  </div>
                  <Editor
                      height='85%'
                      width='100%'
                      theme="vs-dark"
                      options={{ readOnly: false }}
                      language={language}
                      defaultValue={b.content}
                      onMount={handleEditorDidMount}
                    />
                </div>
              }
            </>
          ))
        }
        {
          selectedBlockIndex !== null &&
          <Moveable
            target={`.target${selectedBlockIndex}`}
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
            // individualGroupableProps={elements => {
            //   if (elements.classList.contains('text')) {
            //     elements.style.border = '2px solid lightgrey';
            //   }
            // }}
            onDrag={(e) => {
              e.target.style.transform = e.transform;
            }}
            onResize={(e) => {
              const newWidth = Math.max(e.width, 2);
              const newHeight = Math.max(e.height, 2);
              e.target.style.width = `${newWidth}px`;
              e.target.style.height = `${newHeight}px`;
              e.target.style.transform = e.drag.transform;
            }}
          />
        }
      <SlideNumberDisplay>{slide.slide_no}</SlideNumberDisplay>
      </Content>
    </Container>
  )
}

export default Slide;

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
