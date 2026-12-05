import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// Set VITE_BASE="/sentinel-prototype/" when deploying to GitHub Pages subpath.
const base = process.env.VITE_BASE || '/';

export default defineConfig({
  base,
  worker: {
    format: 'es',
  },
  optimizeDeps: {
    exclude: ['onnxruntime-web'],
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['qr.png', 'icon.svg'],
      manifest: {
        name: 'SENTINEL — Silence-First AI Co-Pilot',
        short_name: 'SENTINEL',
        description: 'Silence-first, because attention is the scarce resource. On-device AI pitch deck & Dark Room Simulator.',
        theme_color: '#0b0d10',
        background_color: '#070b15',
        display: 'standalone',
        orientation: 'any',
        start_url: '.',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /\.(?:onnx|wasm|json|bin)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'sentinel-ml-models',
              expiration: {
                maxEntries: 24,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
  ],
});
