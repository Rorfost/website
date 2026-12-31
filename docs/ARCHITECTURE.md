# Architecture

The site is a static Astro build deployed through Cloudflare Pages. It has no server-side adapter, database or runtime API.

| Area      | Location                       | Purpose                                 |
| --------- | ------------------------------ | --------------------------------------- |
| Routes    | `src/pages/`                   | Homepage, brand page and `404` page     |
| Shared UI | `src/components/`              | Header, footer, logo and mark           |
| Layout    | `src/layouts/BaseLayout.astro` | Metadata, skip link and global CSS      |
| Content   | `src/data/site.ts`             | Typed public facts, products and colors |
| Mark      | `src/lib/mark.ts`              | Geometry of the brand mark              |
| Styles    | `src/styles/global.css`        | Brand tokens and responsive layout      |
| Delivery  | `public/_headers`              | Security and cache headers              |

Use the typed configuration for company details, external links and products. Components render the data without duplicating it.
