import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import Moveable from 'react-moveable';
import Editor from '@monaco-editor/react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Button from 'react-bootstrap/Button';
import Tools from './Tools';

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
  const [textOpen, setTextOpen] = useState(false);
  const [imgOpen, setImgOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [codeOpen, setCodeOpen] = useState(false);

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
      }, 500);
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
    setDraggable(true);
    setResizeable(true);
  };

  const doDoubleClickThing = () => {
    console.log(elements[selectedBlockIndex].contentType);
    if (elements[selectedBlockIndex].contentType === 'text') {
      setTextOpen(true);
    } else if (elements[selectedBlockIndex].contentType === 'img') {
      setImgOpen(true);
    } else if (elements[selectedBlockIndex].contentType === 'video') {
      setVideoOpen(true);
    } else if (elements[selectedBlockIndex].contentType === 'code') {
      setCodeOpen(true);
    }
    console.log('double clicked!');
  };

  const handleClick = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedBlockIndex(index);
    if (e.type === 'click') {
      setClicks(clicks + 1);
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

  const handleTextClose = () => {
    setTextOpen(false);
  };

  const handleImgClose = () => {
    setImgOpen(false);
  };

  const handleVideoClose = () => {
    setVideoOpen(false);
  };

  const handleCodeClose = () => {
    setCodeOpen(false);
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
  }

  // const addElement = (e, contentType) => {
  //   e.preventDefault();
  //   const newElements = [...elements];

  //   if (contentType === 'text') {
  //     newElements.push({
  //       left,
  //       top,
  //       rows: '10',
  //       cols: '10',
  //       contentType,
  //       color: '#eb4034',
  //       content: 'Hello',
  //       fontSize: '2',
  //     });
  //   } else if (contentType === 'img') {
  //     newElements.push({
  //       left,
  //       top,
  //       width: '10',
  //       height: '10',
  //       contentType,
  //       desc: 'unsw',
  //       content: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8vCGjalXRvCdH4L5kaI0MaQP2N5a0aV5pzZF1UZq0Zw&s',
  //     });
  //   } else if (contentType === 'video') {
  //     newElements.push({
  //       left,
  //       top,
  //       width: '20',
  //       height: '20',
  //       contentType,
  //       autoplay: true,
  //       content: 'https://stream.mux.com/6fiGM5ChLz8T66ZZiuzk1KZuIKX8zJz00/medium.mp4',
  //     });
  //   } else if (contentType === 'code') {
  //     newElements.push({
  //       left,
  //       top,
  //       rows: '50',
  //       cols: '50',
  //       contentType,
  //       content: 'console.log("hello, world")',
  //       fontSize: '1',
  //     });
  //   }
  //   setElements(newElements);
  // }

  const addText = (rows, cols, color, content, fontSize) => {
    const newElements = [...elements];
    newElements.push({
      left,
      top,
      rows,
      cols,
      contentType: 'text',
      color,
      content,
      fontSize,
    });
    setElements(newElements);
  }

  const addImg = (width, height, content, desc) => {
    const newElements = [...elements];
    newElements.push({
      left,
      top,
      width,
      height,
      contentType: 'img',
      desc,
      content
    });
    setElements(newElements);
  }

  const addVideo = (width, height, autoplay, content) => {
    const newElements = [...elements];
    newElements.push({
      left,
      top,
      width,
      height,
      contentType: 'video',
      autoplay,
      content
    });
    setElements(newElements);
  }

  const addCode = (rows, cols, content, fontSize) => {
    const newElements = [...elements];
    newElements.push({
      left,
      top,
      rows,
      cols,
      contentType: 'code',
      content,
      fontSize,
    });
    setElements(newElements);
  }

  return (
    <Container>
      {/* <button onClick={(e) => addElement(e, 'text')}>add text</button>
      <button onClick={(e) => addElement(e, 'img')}>add img</button>
      <button onClick={(e) => addElement(e, 'video')}>add video</button>
      <button onClick={(e) => addElement(e, 'code')}>add code</button> */}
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
                    cols={parseInt(b.cols)}
                    rows={parseInt(b.rows)}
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
                        width: `${b.rows}%`,
                        height: `${b.cols}%`,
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
                      options={{ readOnly: false, fontSize: `${parseInt(b.fontSize) * 16}px` }}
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
      <ToolBar>
        <Tools addText={addText} addImg={addImg} addVideo={addVideo} addCode={addCode}></Tools>
      </ToolBar>
      </Content>
      {
        selectedBlockIndex !== null &&
          <>
            <>
              {
                <Dialog
                  style={{ zIndex: 9999 }}
                  open={textOpen}
                  onClose={handleTextClose}
                  PaperProps={{
                    component: 'form',
                    onSubmit: (event) => {
                      event.preventDefault();
                      const formData = new FormData(event.currentTarget);
                      const formJson = Object.fromEntries(formData.entries());
                      const newElements = [...elements];
                      const newElement = newElements[selectedBlockIndex];
                      newElement.content = formJson.content;
                      newElement.fontSize = formJson.fontSize;
                      newElement.color = formJson.color;
                      setElements(newElements);
                    },
                  }}
                >
                  <DialogTitle>Edit a Textfiled</DialogTitle>
                  <DialogContent>
                  <TextField
                      autoFocus
                      margin="dense"
                      id="content"
                      name="content"
                      label="Text"
                      type="text"
                      rows={4}
                      multiline
                      defaultValue={elements[selectedBlockIndex].content}
                      fullWidth
                      variant="standard"
                      sx={{ border: '2px solid black', padding: '10px' }}
                  />
                  <TextField
                      required
                      margin="dense"
                      id="fontSize"
                      name="fontSize"
                      label="Font-size (Only numbers))"
                      type="number"
                      defaultValue={elements[selectedBlockIndex].fontSize}
                      fullWidth
                      variant="standard"
                  />
                  <TextField
                      required
                      margin="dense"
                      id="color"
                      name="color"
                      label="Color (HEX)"
                      type="text"
                      defaultValue={elements[selectedBlockIndex].color}
                      fullWidth
                      variant="standard"
                  />
                  </DialogContent>
                  <DialogActions>
                  <Button onClick={handleTextClose}>Cancel</Button>
                  <Button type="submit" onClick={handleTextClose} >Submit</Button>
                  </DialogActions>
                </Dialog>
              }
            </>

            <>
              <Dialog
                style={{ zIndex: 9999 }}
                open={imgOpen}
                onClose={handleImgClose}
                PaperProps={{
                  component: 'form',
                  onSubmit: (event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const formJson = Object.fromEntries(formData.entries());
                    const newElements = [...elements];
                    const newElement = newElements[selectedBlockIndex];
                    newElement.content = formJson.url;
                    newElement.desc = formJson.desc;
                    setElements(newElements);
                  },
                }}
              >
                <DialogTitle>Edit an image</DialogTitle>
                <DialogContent>
                <TextField
                    required
                    margin="dense"
                    id="url"
                    name="url"
                    label="URL or base64 string"
                    type="url"
                    defaultValue={elements[selectedBlockIndex].content}
                    fullWidth
                    variant="standard"
                />
                <TextField
                    required
                    margin="dense"
                    id="desc"
                    name="desc"
                    label="Description"
                    type="text"
                    defaultValue={elements[selectedBlockIndex].desc}
                    fullWidth
                    variant="standard"
                />
                </DialogContent>
                <DialogActions>
                <Button onClick={handleImgClose}>Cancel</Button>
                <Button type="submit" onClick={handleImgClose} >Submit</Button>
                </DialogActions>
              </Dialog>
            </>

            <>
              <Dialog
                  style={{ zIndex: 9999 }}
                  open={videoOpen}
                  onClose={handleVideoClose}
                  PaperProps={{
                    component: 'form',
                    onSubmit: (event) => {
                      event.preventDefault();
                      const formData = new FormData(event.currentTarget);
                      const formJson = Object.fromEntries(formData.entries());
                      const newElements = [...elements];
                      const newElement = newElements[selectedBlockIndex];
                      newElement.content = formJson.url;
                      newElement.autoplay = formJson.autoplay;
                      setElements(newElements);
                    },
                  }}
              >
                  <DialogTitle>Edit a video</DialogTitle>
                  <DialogContent>
                  <TextField
                      required
                      margin="dense"
                      id="url"
                      name="url"
                      label="URL"
                      type="text"
                      defaultValue={elements[selectedBlockIndex].content}
                      fullWidth
                      variant="standard"
                  />
                  <FormControlLabel
                    required
                    control={<Checkbox
                      id="autoplay"
                      name="autoplay"
                      defaultChecked={elements[selectedBlockIndex].autoplay}
                      />}
                    label="Auto-play"
                    />
                  </DialogContent>
                  <DialogActions>
                  <Button onClick={handleVideoClose}>Cancel</Button>
                  <Button type="submit" onClick={handleVideoClose} >Submit</Button>
                  </DialogActions>
              </Dialog>
            </>

            <>
              <Dialog
                style={{ zIndex: 9999 }}
                open={codeOpen}
                onClose={handleCodeClose}
                PaperProps={{
                  component: 'form',
                  onSubmit: (event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    const formJson = Object.fromEntries(formData.entries());
                    const newElements = [...elements];
                    const newElement = newElements[selectedBlockIndex];
                    newElement.content = formJson.code;
                    newElement.fontSize = formJson.fontSize;
                    console.log(formJson.code);
                    setElements(newElements);
                  },
                }}
              >
                <DialogTitle>Edit a code block</DialogTitle>
                <DialogContent>
                <TextField
                    required
                    margin="dense"
                    id="code"
                    name="code"
                    label="Code"
                    type="text"
                    defaultValue={elements[selectedBlockIndex].content}
                    fullWidth
                    rows={4}
                    multiline
                    variant="standard"
                    sx={{ border: '2px solid black', padding: '10px' }}
                />
                <TextField
                    required
                    margin="dense"
                    id="fontSize"
                    name="fontSize"
                    label="Font-size"
                    type="number"
                    defaultValue={elements[selectedBlockIndex].fontSize}
                    fullWidth
                    variant="standard"
                />
                </DialogContent>
                <DialogActions>
                <Button onClick={handleCodeClose}>Cancel</Button>
                <Button type="submit" onClick={handleCodeClose} >Submit</Button>
                </DialogActions>
              </Dialog>
            </>

          </>
        }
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
  right: 0;
  position: absolute;
  bottom: 0;
  padding: 10px;
`
const ToolBar = styled.div`
  position: absolute;
  right: 0;
  padding-right: 15px;
`
