import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://me.rythamo.com',
  output: 'static',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
