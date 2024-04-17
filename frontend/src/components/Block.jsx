import * as React from "react";
import Moveable from "react-moveable";

const Block = ({posx, posy, width, height, contentType, content}) => {
    const [isDraggable, setDraggable] = React.useState(false);
    const [isResizeable, setResizeable] = React.useState(false);
    const singleClickTimer = React.useRef(null);
    const spanRef = React.useRef(null);

    const [posx, setPosx] = React.useState(posx);
    const [posy, setPosy] = React.useState(posy);
    const [width, setWidth] = React.useState(width);
    const [height, setHeight] = React.useState(height);
    const [contentType, setContentType] = React.useState(content);
    const [content, setContent] = React.useState(content);

    const getBlockDetail = () => {
      return {
        posx: posx, 
        posy: posy, 
        width: width, 
        height: height, 
        contentType: contentType,
        content: content,
      }
    }

    const handleClick = (e) => {
      if (e.detail === 1) {
        if (singleClickTimer.current) {
          clearTimeout(singleClickTimer.current);
        }
        singleClickTimer.current = setTimeout(() => {
          console.log("click");
          e.stopPropagation();
          e.preventDefault();
          setDraggable(true);
          setResizeable(true);
          console.log(getBlockDetail());
        }, 200);
      }
    }

    const handleDoubleClick = (e) => {
      if (singleClickTimer.current) {
        clearTimeout(singleClickTimer.current);
      }
      console.log("double click");
      e.preventDefault();
    }

    const out_focus = (e) => {
      setDraggable(false);
      setResizeable(false);
    }

    return (
        <div className="container" style={{}}>
          <span ref={spanRef}>position: x = {posx}, y = {posy}, widht = {width}, height = {height}</span>
            <div
                className="preview"
                onClick={out_focus}
                style={{
                    position: "absolute",
                    width: "600px",
                    height: "600px",
                    background: "#eee",
                    transformOrigin: "top left",
                }}
            >
                <div
                    className="target"
                    onClick={handleClick}
                    onDoubleClick={handleDoubleClick}
                    style={{
                        left: `${posx}}px`,
                        top: `${posy}}px`,
                        transform: "translate(150px, 100px)",
                        width: `${width}px`,
                        height: `${height}px`,
                        position: "relative",
                    }}
                >
                    {type === 'text' ? (
                        <div style={{ 
                            left: `${posx}}px`,
                            top: `${posy}}px`,
                            width: `${width}}%`, 
                            height: `${height}}%`
                         }}
                        >{content}</div>
                    ) : type === 'img' ? (
                        <img style={{ 
                            left: `${posx}}px`,
                            top: `${posy}}px`,
                            width: `${width}}%`, 
                            height: `${height}}%`, 
                            objectFit: "cover" }}
                            src={content} alt="" />
                    ) : null}
                </div>
            </div>
            <Moveable
                target={".target"}
                snapContainer=".preview"
                draggable={isDraggable}
                snappable={true}
                resizable={isResizeable}
                keepRatio={false}
                throttleResize={1}
                renderDirections={["nw", "ne", "sw", "se"]}
                bounds={{
                    left: 0,
                    top: 0,
                    right: 600,
                    bottom: 600,
                }}
                onDrag={(e) => {
                    e.target.style.transform = e.transform;
                    setPosx(e.translate[0]);
                    setPosy(e.translate[1]);
                }}
                onResize={(e) => {
                  const newWidth = Math.max(e.width, 2);
                  const newHeight = Math.max(e.height, 2);

                  e.target.style.width = `${newWidth}px`;
                  e.target.style.height = `${newHeight}px`;
                  e.target.style.transform = e.drag.transform;
                  setWidth(newWidth);
                  setHeight(newHeight);
                }}
            />
        </div>
    );
}

export default Block;
