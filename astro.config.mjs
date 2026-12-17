// @ts-check
import { defineConfig } from 'astro/config';

// `site` is used to build absolute URLs for the canonical link and Open Graph tags.
export default defineConfig({
  site: 'https://m-eight-green.vercel.app',
  build: { inlineStylesheets: 'always' },
});
