import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  site: 'https://rominarivadeneira.com',
  integrations: [sitemap({ filter: page => !page.includes('/404') })],
  vite: {
    css: {
      postcss: {
        plugins: [
          tailwindcss('./tailwind.config.mjs'),
          autoprefixer(),
        ],
      },
    },
  },
});
