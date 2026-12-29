import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.tsx';

// Block copying text and dragging images out of the page.
const block = (e: Event) => e.preventDefault();
document.addEventListener('copy', block);
document.addEventListener('cut', block);
document.addEventListener('dragstart', block);

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// the built page arrives prerendered (scripts/prerender.mjs); the dev server serves an empty root
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
