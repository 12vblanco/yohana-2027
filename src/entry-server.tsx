import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { resolveMedia, site } from './content';

/** Build-time render of the whole page (see scripts/prerender.mjs). */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

export { resolveMedia, site };
