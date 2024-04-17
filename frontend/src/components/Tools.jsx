import * as React from 'react';
import TextButton from '../components/TextButton';
import ImageButton from '../components/ImageButton';
import VideoButton from '../components/VideoButton';
import CodeBlock from '../components/CodeBlock';
import styled from 'styled-components';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import SpeedDialAction from '@mui/material/SpeedDialAction';

const Tools = ({ createBlock }) => {
  const actions = [
    { icon: <TextButton createBlock={createBlock}/>, name: 'Test' },
    { icon: <ImageButton createBlock={createBlock}/>, name: 'Image' },
    { icon: <CodeBlock createBlock={createBlock}/>, name: 'Code' },
    { icon: <VideoButton createBlock={createBlock}/>, name: 'Video' },
  ];

  return (
    <Container>
      <SpeedDial
          ariaLabel="SpeedDial basic example"
          icon={<SpeedDialIcon />}
      >
          {actions.map((action) => (
              <SpeedDialAction
                  key={action.name}
                  icon={action.icon}
                  tooltipTitle={action.name}
              />
          ))}
      </SpeedDial>
    </Container>
  )
}

export default Tools;

const Container = styled.div`
  magin-top: auto;
  magin-bottom: 0;
`;
