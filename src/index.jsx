import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { init as initFullstory } from '@fullstory/browser';

initFullstory({
  orgId: 'o-25JZ3N-na1',
  devMode: !import.meta.env.PROD,
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
