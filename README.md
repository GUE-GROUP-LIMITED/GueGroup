# Gue Group Limited Website

Production website for Gue Group Limited, built with React, Vite, and React Router.

## Tech Stack

- React 19
- Vite 7
- React Router 6
- CSS modules/files per page section

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## Production Build

Run a full production build with static SEO generation and validation:

```bash
npm run build
```

The build pipeline performs:

1. Vite production build.
2. Route-level static HTML SEO generation (`scripts/postbuild-seo.mjs`).
3. Static SEO verification (`scripts/verify-seo-routes.mjs`).
4. Robots/sitemap verification (`scripts/verify-sitemap-robots.mjs`).

## SEO Validation Commands

Run all static SEO checks:

```bash
npm run seo:verify
```

Run the live deployment smoke check:

```bash
npm run seo:smoke-live
```

Notes:

- On production/staging domains, `seo:smoke-live` enforces strict metadata assertions per route.
- On localhost (for example `http://localhost:5173`), it runs availability-only checks because dev servers typically serve a single SPA shell for all routes.

Optional environment variables for live smoke checks:

- `SITE_URL` (default: `https://www.guegroup.com`)
- `EXPECTED_CANONICAL_BASE` (default: `https://www.guegroup.com`)

Example:

```bash
SITE_URL=https://www.guegroup.com EXPECTED_CANONICAL_BASE=https://www.guegroup.com npm run seo:smoke-live
```

Localhost example:

```bash
SITE_URL=http://localhost:5173 EXPECTED_CANONICAL_BASE=https://www.guegroup.com npm run seo:smoke-live
```

## Deployment

- Vercel: `vercel.json` configured with filesystem-first routing plus SPA fallback.
- Render: `render.yaml` configured as a static site publishing `dist`.

Compatibility redirects:

- Legacy `/subsidiaries` and `/subsidiaries/` URLs permanently redirect to `/#subsidiaries`.

## CI Workflows

- Static CI build + SEO verification: `.github/workflows/ci-seo.yml`
- Live SEO smoke check (scheduled + manual): `.github/workflows/seo-live-smoke.yml`
