import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jichangshijie.blog',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
