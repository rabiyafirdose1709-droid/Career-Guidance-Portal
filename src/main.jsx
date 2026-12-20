import React from 'react';
import ReactDOM from 'react-dom/client';
import { Capacitor } from '@capacitor/core';
import App from './App';

// Global and page stylesheets
import './styles/global.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/assessment.css';
import './styles/careers.css';
import './styles/about.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Register offline service worker only on the web (Capacitor already bundles assets locally)
if ('serviceWorker' in navigator && !Capacitor.isNativePlatform()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
