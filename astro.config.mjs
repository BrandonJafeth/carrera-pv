import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL } from './src/data/site-url.mjs'

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [tailwindcss()],
    // MapLibre (~1,1 MB) se carga con import() diferido solo cuando el mapa entra en pantalla
    build: { chunkSizeWarningLimit: 1200 },
  },
})
