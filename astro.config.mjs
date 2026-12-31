import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_ORIGIN ?? 'https://rorfost.pages.dev',
  integrations: [sitemap()],
});
