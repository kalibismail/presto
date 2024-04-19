import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Thumbnail = ({ presentation }) => {
  const navigate = useNavigate();
  const [hover, setHover] = useState(false)

  const { id, title, desc } = presentation

  const display = () => {
    navigate(`/presentation/${id}`);
  }

  return (
   <div onClick={display} onMouseOver={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ cursor: 'pointer', background: hover ? '#F6FAFE' : '#fff' }}>
      <div style={{ maxWidth: '300px', height: '150px', display: 'flex', flexDirection: 'row', border: `1px solid ${hover ? '#1976D2' : '#000'}`, borderRadius: '4px' }}>
        <div style={{ width: '140px', height: '140px', margin: '5px', display: 'inline-block' }}>
          <img src={`${presentation.thumbnail}`} style={{ width: '140px', height: '140px', borderRadius: '4px' }}/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
          <div style={{ width: '140px', height: '20px', margin: '5px' }}>
            {title && (title.length > 17 ? `${title.slice(0, 16)}...` : title)}
          </div>
          <div style={{ width: '140px', height: '110px', margin: '5px', overflowWrap: 'anywhere' }}>
            {desc}
          </div>
        </div>
      </div>
   </div>
  );
}

export default Thumbnail;
