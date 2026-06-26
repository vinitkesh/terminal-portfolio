import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { Analytics } from "@vercel/analytics/react"
import { WindowManagerProvider } from './components/WindowManagerContext';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Analytics />
    <BrowserRouter>
      <WindowManagerProvider>
        <App />
      </WindowManagerProvider>
    </BrowserRouter>
  </React.StrictMode>
);
