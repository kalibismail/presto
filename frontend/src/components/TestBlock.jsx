import * as React from "react";
import Moveable from "react-moveable";

const TestBlock = ({posx, posy, width, height, contentType, content}) => {
    const singleClickTimer = React.useRef(null);
    const spanRef = React.useRef(null);

    const [posx, setPosx] = React.useState(posx);
    const [posy, setPosy] = React.useState(posy);
    const [width, setWidth] = React.useState(width);
    const [height, setHeight] = React.useState(height);
    const [contentType, setContentType] = React.useState(content);
    const [content, setContent] = React.useState(content);

    // const getBlockDetail = () => {
    //   return {
    //     posx: posx, 
    //     posy: posy, 
    //     width: width, 
    //     height: height, 
    //     contentType: contentType,
    //     content: content,
    //   }
    // }

    return (
        <div
            className="target"
            style={{
                left: `${posx}}px`,
                top: `${posy}}px`,
                transform: "translate(150px, 100px)",
                width: `${width}px`,
                height: `${height}px`,
                position: "relative",
            }}
        >
            {contentType === 'text' ? (
                <div style={{ 
                    left: `${posx}}px`,
                    top: `${posy}}px`,
                    width: `${width}}%`, 
                    height: `${height}}%`
                    }}
                >{content}</div>
            ) : contentType === 'img' ? (
                <img style={{ 
                    left: `${posx}}px`,
                    top: `${posy}}px`,
                    width: `${width}}%`, 
                    height: `${height}}%`, 
                    objectFit: "cover" }}
                    src={content} alt="" />
            ) : null}
        </div>
    );
}

export default TestBlock;
