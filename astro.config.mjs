import { defineConfig } from 'astro/config';
import { site } from './src/config/site.mjs';

export default defineConfig({
  site: site.url ?? 'http://localhost:4321',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: false,
  redirects: {
    '/funcionalidades/': '/aplicaciones/g-era/#funcionalidades',
    '/como-funciona/': '/aplicaciones/g-era/#como-funciona',
  },
  devToolbar: { enabled: false },
  build: {
    format: 'directory',
    inlineStylesheets: 'never', // CSS externo: permite CSP sin 'unsafe-inline'
  },
  vite: {
    build: { assetsInlineLimit: 0 }, // scripts y assets siempre externos (CSP)
  },
});
