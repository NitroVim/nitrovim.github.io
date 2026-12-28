// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://nitrovim.github.io/',
  outDir: 'dist',
  integrations: [tailwind(), react()],
});
