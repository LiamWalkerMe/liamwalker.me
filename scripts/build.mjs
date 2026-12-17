import {
  mkdir,
  mkdtemp,
  readFile,
  rename,
  rm,
  writeFile,
} from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const rootMarker = '<div id="root"></div>';

function escapeMarkup(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pageDocument(template, { pathname, title, canonicalUrl, html }) {
  const resourceLinks = html.match(/^(?:<link\b[^>]*\/>)+/)?.[0] ?? '';
  const body = html.slice(resourceLinks.length);

  return template
    .replace(
      /<title>.*?<\/title>/s,
      () => `<title>${escapeMarkup(title)}</title>`
    )
    .replace(
      '</head>',
      () =>
        `<link rel="canonical" href="${escapeMarkup(canonicalUrl)}" />${resourceLinks}\n  </head>`
    )
    .replace(
      rootMarker,
      () =>
        `<div id="root" data-prerendered-path="${escapeMarkup(pathname)}">${body}</div>`
    );
}

function sitemap(urls) {
  const entries = [...urls].map(
    (url) => `  <url><loc>${escapeMarkup(url)}</loc></url>`
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

const staging = await mkdtemp(join(root, '.site-build-'));
const clientDir = join(staging, 'client');
const serverDir = join(staging, 'server');

try {
  await build({ root, build: { outDir: clientDir } });
  await build({
    root,
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: serverDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  });

  const { prerenderPaths, renderPage } = await import(
    pathToFileURL(join(serverDir, 'entry-server.mjs')).href
  );
  const [template, domain] = await Promise.all([
    readFile(join(clientDir, 'index.html'), 'utf8'),
    readFile(join(clientDir, 'CNAME'), 'utf8'),
  ]);

  if (!template.includes(rootMarker)) {
    throw new Error('The Vite HTML template is missing the React root.');
  }

  const siteUrl = new URL(`https://${domain.trim()}/`);
  const canonicalUrls = new Set();

  for (const pathname of prerenderPaths) {
    const { canonicalPath, title, html } = renderPage(pathname);
    const canonicalUrl = new URL(canonicalPath, siteUrl).href;
    const pageDir = join(clientDir, pathname.slice(1));
    const document = pageDocument(template, {
      pathname,
      title,
      canonicalUrl,
      html,
    });

    canonicalUrls.add(canonicalUrl);
    await mkdir(pageDir, { recursive: true });
    await writeFile(join(pageDir, 'index.html'), document);
  }

  await Promise.all([
    writeFile(join(clientDir, 'sitemap.xml'), sitemap(canonicalUrls)),
    writeFile(
      join(clientDir, 'robots.txt'),
      `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', siteUrl)}\n`
    ),
  ]);

  // Finished build
  await rm(dist, { recursive: true, force: true });
  await rename(clientDir, dist);
  console.log(`Generated ${prerenderPaths.length} pages in dist/.`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
