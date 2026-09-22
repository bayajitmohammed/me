import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Custom domain, served from GitHub Pages via public/CNAME.
export default defineConfig({
  site: 'https://bayajitmohammed.com',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
