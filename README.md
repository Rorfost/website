<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-reverse.svg">
    <img src="public/brand/logo-color.svg" alt="Rorfost" width="320">
  </picture>
</p>

# Rorfost website

The public website of Rorfost, a small, independent software studio. Live at [rorfost.pages.dev](https://rorfost.pages.dev).

## Stack

- Astro static site generator
- TypeScript in strict mode
- Plain CSS, with the brand colors as custom properties
- Playwright smoke tests
- Cloudflare Pages for hosting

## Local development

Use Node.js 24 LTS and npm 11 or newer.

```bash
npm ci
npm run dev
```

## Checks

```bash
npm run format:check
npm run lint
npm run check
npm run build
npm run preview:production
npm test
```

## Project structure

- `src/data/site.ts` — public facts, links, products and brand colors
- `src/lib/mark.ts` — geometry of the brand mark
- `src/components/` — header, footer, logo and mark
- `src/layouts/` — shared document metadata and base layout
- `src/pages/` — homepage, brand page and 404 page
- `public/brand/` — logo files that visitors can download
- `tests/` — browser smoke tests
- `docs/` — architecture, configuration, deployment and decisions

See [deployment instructions](docs/DEPLOYMENT.md) for how a change goes live.
