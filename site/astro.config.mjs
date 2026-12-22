// jahwarhar.com in Astro.
// PREVIEW=1 builds a copy that lives at /astro-preview/ and is hidden from search engines.
import { defineConfig } from 'astro/config';

const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://jahwarhar.com',
  base: preview ? '/astro-preview' : '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: false,
});
