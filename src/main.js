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

const Site = createSite(createElement);
const root = createRoot(document.getElementById('root'));
const homeTitle = document.title;

function App({ page, anchor }) {
  useEffect(() => {
    document.title = page.path === '/' ? homeTitle : `${page.label} | Ambattur Ceragem`;
    const cleanup = enhanceSite();
    if (anchor) {
      const section = document.getElementById(anchor);
      const details = section?.querySelector('.product-details');
      if (details) details.open = true;
      section?.scrollIntoView({ behavior: 'instant' });
    }
    return cleanup;
  }, [page, anchor]);

  return createElement(Site, { page });
}

function renderPage(path, anchor) {
  root.render(createElement(App, { key: path, page: getPage(path), anchor }));
}

if (document.documentElement.hasAttribute('data-standalone')) {
  // A file viewer may have no address to reload. Keep routes inside this document.
  const navigate = () => {
    const [path, anchor] = location.hash.slice(1).split('#');
    renderPage(path || '/', anchor || 'top');
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="/"], a[href^="#"]');
    if (!link || event.defaultPrevented || link.hasAttribute('data-photo')) return;
    event.preventDefault();
    const href = link.getAttribute('href');
    const path = location.hash.slice(1).split('#')[0] || '/';
    const route = href.startsWith('#') ? path + href : href;
    if (location.hash === '#' + route) {
      document.getElementById(route.split('#')[1] || 'top')?.scrollIntoView();
    } else {
      location.hash = route;
    }
    link.closest('.mobile-menu')?.removeAttribute('open');
  });
  window.addEventListener('hashchange', navigate);
  navigate();
} else {
  renderPage(location.pathname, location.hash.slice(1));
}
