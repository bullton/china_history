import React from 'react';
import { createRoot } from 'react-dom/client';
import MapPage from './MapPage';
import './map.css';

createRoot(document.getElementById('map-root')).render(
  <React.StrictMode>
    <MapPage />
  </React.StrictMode>
);
