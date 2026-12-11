import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from '@/App';
import { registerWebMcpTools } from '@/lib/webmcp';
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import '@fontsource/playfair-display/latin-400.css';
import '@fontsource/playfair-display/latin-700.css';
import '@fontsource/playfair-display/latin-400-italic.css';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import '@fontsource/cormorant-garamond/latin-600-italic.css';
import '@/index.css';

// #root holds prerendered HTML for crawlers and agents. Hydrate it (reuse the existing HTML)
// instead of throwing it away and rebuilding, so the page shows instantly and doesn't repaint.
const container = document.getElementById('root');
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, app);
else ReactDOM.createRoot(container).render(app);

registerWebMcpTools();
