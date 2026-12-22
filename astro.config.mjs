import { defineConfig } from 'astro/config';

export default defineConfig({
  // The GitHub Pages build sets these two to its own address.
  site: process.env.SITE_URL || 'https://dylanholveyfitness.com',
  base: process.env.BASE_PATH || '/',
  // The stylesheet is small, so put it in the page and skip a blocking request.
  build: { inlineStylesheets: 'always' },
});
