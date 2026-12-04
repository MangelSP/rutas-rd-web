// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rutas.corewavesolutionstech.lat',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Three.js (~137 KB gzip) va en un módulo diferido que no bloquea el texto.
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
