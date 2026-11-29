import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ProgresoProvider } from './lib/progreso.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgresoProvider>
      <App />
    </ProgresoProvider>
  </StrictMode>,
);
