import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import alpinejs from '@astrojs/alpinejs';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.rigsofrods.org',
  integrations: [mdx(), alpinejs(), icon()],
  vite: {
    plugins: [tailwindcss()],
    css: {
      preprocessorOptions: {
        scss: {
          // Legacy Sass @import/global-builtin usage in remaining .scss files — silence warnings
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
        },
      },
    },
  },
});
