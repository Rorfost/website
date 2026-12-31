# Configuration

## Runtime

Use Node.js 24 LTS and npm 11. The exact npm release is declared in `package.json`; `.nvmrc` records the Node major version.

## Public site origin

Canonical links, link previews and the sitemap use `https://rorfost.pages.dev`. When the site moves to its own domain, change the default in `astro.config.mjs`, or set `PUBLIC_SITE_ORIGIN` in the build environment.

Preview builds on Cloudflare Pages tell search engines not to index them. The layout reads `CF_PAGES_BRANCH` for this. No secrets are required.

## Content and branding

Update `src/data/site.ts` for text about products, links and principles. A product needs a screenshot in `src/assets/products/`. Leave out personal data, such as phone numbers and names of students. Astro makes smaller WebP versions during the build.

The logo files come from the Rorfost brand kit. Do not edit them here: change the kit, build it, and copy these files.

| From the kit                                                  | To                          |
| ------------------------------------------------------------- | --------------------------- |
| `logo/svg/logo-color.svg`                                     | `src/assets/brand/logo.svg` |
| `logo/svg/*`, `logo/png/*`                                    | `public/brand/`             |
| `app-icon/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | `public/`                   |
| `social/link-preview.png`                                     | `public/`                   |
