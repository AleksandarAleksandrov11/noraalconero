import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, PENAL_ACTIVO } from './src/config/despacho';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  // Mantiene los espacios entre elementos en línea (en Astro 7 el valor por defecto los quita).
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') && (PENAL_ACTIVO || !page.includes('/servicios/derecho-penal/')),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-titular',
      // Respaldos propios con medidas ajustadas: src/styles/respaldos.css
      fallbacks: ['Playfair respaldo', 'Playfair respaldo android', 'serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { weight: '400 900', style: 'normal', src: ['./src/assets/fonts/playfair-display-latin-wght-normal.woff2'] },
          { weight: '400 900', style: 'italic', src: ['./src/assets/fonts/playfair-display-latin-wght-italic.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Poppins',
      cssVariable: '--font-texto',
      fallbacks: ['Poppins respaldo', 'Poppins respaldo android', 'sans-serif'],
      optimizedFallbacks: false,
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/poppins-latin-400-normal.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/poppins-latin-500-normal.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/poppins-latin-600-normal.woff2'] },
        ],
      },
    },
  ],
  vite: {
    build: {
      // Ningún script en línea: la política de seguridad sólo deja scripts propios.
      assetsInlineLimit: 0,
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
