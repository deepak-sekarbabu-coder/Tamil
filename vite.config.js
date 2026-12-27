import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/Tamil/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['tamil-mark.svg', 'audio/ATTRIBUTION.md'],
      workbox: {
        runtimeCaching: [
          {
            urlPattern: ({ url }) =>
              url.origin === 'https://upload.wikimedia.org' &&
              url.pathname.startsWith('/wikipedia/commons/') &&
              url.pathname.endsWith('.ogg'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'tamil-letter-audio',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 31, maxAgeSeconds: 31536000 },
            },
          },
        ],
      },
      manifest: {
        name: 'Tamil — Learn at your own pace',
        short_name: 'Tamil',
        description: 'A gentle, offline-friendly introduction to Tamil letters.',
        lang: 'en',
        start_url: './',
        display: 'standalone',
        background_color: '#f7f6f1',
        theme_color: '#263d39',
        icons: [
          {
            src: './tamil-mark.svg',
            sizes: '192x192',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: './tamil-mark.svg',
            sizes: '512x512',
            type: 'image/svg+xml',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
})
