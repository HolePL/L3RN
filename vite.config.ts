import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    preact(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: { globPatterns: ['**/*.{js,css,html,woff2,svg,png,json}'], maximumFileSizeToCacheInBytes: 5_000_000 },
      manifest: {
        name: 'L3RN – matura', short_name: 'L3RN', lang: 'pl', display: 'standalone',
        background_color: '#0F1218', theme_color: '#0F1218', start_url: './', scope: './',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
    }),
  ],
});
