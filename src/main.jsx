import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/besley';
import '@fontsource-variable/besley/wght-italic.css';
import '@fontsource-variable/figtree';
import './styles.css';
import App from './App.jsx';
import { aplicarOpciones, opcionesGuardadas } from './opciones.js';

// La textura elegida se aplica antes de pintar, para que el ocre no cambie al cargar.
aplicarOpciones(opcionesGuardadas());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
