import React from 'react';

const Thumbnail = () => {
  return (
    <div style={{ background: 'red', maxWidth: '300px', height: '150px', display: 'flex', flex: '1' }}>
    <div style={{ background: 'blue', width: '140px', height: '140px', margin: '5px', display: 'inline-block', flex: '1' }}>
     thumbnail
    </div>
    <div style={{ flex: '1' }}>
     <div style={{ background: 'green', width: '140px', height: '20px', margin: '5px', display: 'block' }}>
      title
     </div>
     <div style={{ background: 'yellow', width: '140px', height: '110px', margin: '5px', display: 'inline-block' }}>
      desc
     </div>
    </div>
   </div>
  )
}

export default Thumbnail
