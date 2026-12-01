// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project page. When the site moves to its own domain, set `site` to that
// domain and `base` to '/'.
export default defineConfig({
  site: 'https://theabhaychopra.github.io',
  base: '/strangers-for-now',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
