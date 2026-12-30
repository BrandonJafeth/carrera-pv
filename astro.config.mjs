import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL } from './src/data/site-url.mjs'
import { gallery } from './src/data/gallery'
import { site } from './src/data/site'

// Fotos que el sitemap declara en /galeria/ para Google Imágenes
const galleryImages = gallery
  .filter((g) => g.type === 'image')
  .map((g) => ({ url: g.src.replace('/image/upload/', '/image/upload/f_jpg,q_auto,c_limit,w_1600/') }))

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      // /foto/* va con noindex: se comparte, pero no se lista
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/foto/') &&
        // con las inscripciones cerradas, /inscribete va con noindex
        !(site.event.finished && page.includes('/inscribete')),
      serialize: (item) => (item.url.endsWith('/galeria/') ? { ...item, img: galleryImages } : item),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // MapLibre (~1,1 MB) se carga con import() diferido solo cuando el mapa entra en pantalla
    build: { chunkSizeWarningLimit: 1200 },
  },
})
