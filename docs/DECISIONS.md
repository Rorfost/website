# Decisions

## Static Astro

The site is a static Astro project because public brand content does not need a server, database or account system.

## Typed local content

Company facts and projects are stored in one typed file so future edits remain small and reviewable.

## No invented public claims

Every statement about a product comes from its repository. Client services, user numbers and personal contact details are left out. GitHub is the contact point.

## Plain CSS

The site has three pages and one small visual system. Custom properties and scoped Astro styles cover it, so Tailwind was removed.

## The mark as the design system

The shape of the logo, with two opposite round corners, is also the shape of buttons and picture frames. The large mark on the homepage locks together once when the page loads. There is no other automatic motion, and none at all when a visitor prefers reduced motion.

## Cloudflare Pages

Cloudflare Pages builds the `main` branch and serves the static `dist/` output. GitHub Actions only verifies source quality.
