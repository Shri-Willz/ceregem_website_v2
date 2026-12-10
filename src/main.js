import { createElement, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@fontsource/playfair-display/latin-500.css';
import '@fontsource/playfair-display/latin-600.css';
import '@fontsource/playfair-display/latin-700.css';
import './style.css';
import { enhanceSite } from './enhance.js';
import { createSite, getPage } from './site.js';

const page = getPage(window.location.pathname);
const Site = createSite(createElement);
document.title = page.path === '/' ? document.title : `${page.label} | Ambattur Ceragem`;
function App() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) {
      const section = document.getElementById(anchor);
      section?.scrollIntoView();
    }
    return enhanceSite();
  }, []);

  return createElement(Site, { page });
}
createRoot(document.getElementById('root')).render(createElement(App));
