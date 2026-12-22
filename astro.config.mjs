import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dylanholveyfitness.com',
  // The stylesheet is small, so put it in the page and skip a blocking request.
  build: { inlineStylesheets: 'always' },
});
