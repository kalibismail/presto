import React from 'react';
import { useNavigate } from 'react-router-dom';

const Thumbnail = ({ id, title, desc, presentation }) => {
  const navigate = useNavigate();

  const display = () => {
    navigate(`/presentation/${id}`, { state: { presentation } });
  }

  return (
   <div onClick={display}>
      <div style={{ background: 'red', maxWidth: '300px', height: '150px', display: 'flex', flexDirection: 'row' }}>
        <div style={{ background: 'blue', width: '140px', height: '140px', margin: '5px', display: 'inline-block' }}>
          Thumbnail {id}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: '1' }}>
          <div style={{ background: 'green', width: '140px', height: '20px', margin: '5px' }}>
            {title}
          </div>
          <div style={{ background: 'yellow', width: '140px', height: '110px', margin: '5px' }}>
            {desc}
          </div>
        </div>
      </div>
   </div>
  );
}

export default Thumbnail;
