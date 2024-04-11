import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { PresentationsProvider } from './PresentationsContext';

ReactDOM.render(
  <React.StrictMode>
    <PresentationsProvider>
      <App />
    </PresentationsProvider>
  </React.StrictMode>,
  document.getElementById('root'),
);
