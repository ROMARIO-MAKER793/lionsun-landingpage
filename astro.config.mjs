// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import { catalogImageImports } from './src/lib/catalog/image-imports.mjs';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss(), catalogImageImports()]
  }
});
