import { useParams } from 'react-router-dom';
import NavBar from '../components/Nav';
import React, { useEffect } from 'react';

const PresentationPage = ({ removeToken }) => {
  const { presentationId } = useParams();

  useEffect(() => {
    console.log('"PresentationPage is rendered"');
  }, []);

  return (
    <>
      <NavBar name={'Presentaiton'} removeToken={removeToken} />
      <div>This is the Presentation Board with ID: {presentationId}</div>
    </>
  );
};

export default PresentationPage;
