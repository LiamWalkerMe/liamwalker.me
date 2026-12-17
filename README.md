# Your Vite + React + TypeScript starting point

## Run it

1. Install Node.js if you don't already have it.
2. In this folder, run `npm install` once.
3. Run `npm run dev` and open the local URL Vite prints.

## Where to build

- `src/App.tsx` — overall site layout. It places the header, main content, and
  footer in order.
- `src/components/Header.tsx` — build your reusable header and navigation.
- `src/components/Footer.tsx` — build your reusable footer.
- `src/components/Section.tsx` — shared section layout with typed props.
- `src/components/elements/` — reusable controls and small UI components.
- `src/components/sections/` — larger content sections composed from elements.
- `src/pages/` — page components. Register page paths and document titles in `src/routes.ts`.
- `src/styles/global.css` — site-wide styles. Add component-specific CSS next to
  its component, or organize more styles under `src/styles/`.
- `src/main.tsx` — browser entry point for the prerendered pages and local development.
- `index.html` — document title and browser metadata.

Use `.tsx` for React components and `.ts` for utilities, data, and shared types.
The page, element, and section placeholder files are ready for implementation.

## Check and build

- `npm run typecheck` — check TypeScript without generating files.
- `npm run build` — check TypeScript and generate the HTML, scripts, and styles in `dist/`.
- `npm run preview` — preview the production build locally.

TypeScript is configured in `tsconfig.json`. The Vite tooling configuration stays
in `vite.config.js`.

## GitHub Pages

The build writes an `index.html` for each route, including `dist/photography/index.html`.
The legacy `/website` URL serves the This Website page and points its canonical link to `/thiswebsite`.
The build also renders `404.html` with the shared header and footer.
`Favicon.png` is served from the site root, and `public/CNAME` sets the custom domain.

Run `npm run deploy` to rebuild and publish `dist/` to the `gh-pages` branch of
`LiamWalkerMe/liamwalker.me`. This requires Git credentials with permission to push to that repository.
In GitHub's Pages settings, use the `gh-pages` branch and `/(root)` folder as the publishing source.
The custom domain is `liamwalker.me`.
