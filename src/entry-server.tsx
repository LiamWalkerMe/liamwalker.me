import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getRoute, notFoundPath, prerenderPaths } from './routes';

export { notFoundPath, prerenderPaths };

export function renderPage(pathname: string) {
  const { canonicalPath, title, faviconHref } = getRoute(pathname);

  return {
    canonicalPath,
    title,
    faviconHref,
    html: renderToString(
      <StrictMode>
        <App pathname={pathname} />
      </StrictMode>
    ),
  };
}
