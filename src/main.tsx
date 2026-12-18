import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { getRoute } from './routes';
import './styles/global.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element "#root" was not found.');
}

const pathname = window.location.pathname;
const prerenderedPath = rootElement.dataset.prerenderedPath;
const canHydrate =
  prerenderedPath !== undefined &&
  getRoute(prerenderedPath).canonicalPath ===
    getRoute(pathname).canonicalPath &&
  rootElement.hasChildNodes();

const app = (
  <StrictMode>
    <App pathname={pathname} />
  </StrictMode>
);

if (canHydrate) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
