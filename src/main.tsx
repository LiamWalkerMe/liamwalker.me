import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { normalizePathname } from './routes';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const pathname = normalizePathname(window.location.pathname);
const app = (
  <StrictMode>
    <App pathname={pathname} />
  </StrictMode>
);

if (rootElement.dataset.prerenderedPath === pathname && rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
