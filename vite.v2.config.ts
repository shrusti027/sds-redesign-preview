import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'serve-v2-entry',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const url = req.url?.split('?')[0] ?? ''
          if (
            url === '/' ||
            (!url.includes('.') &&
              !url.startsWith('/@') &&
              !url.startsWith('/src') &&
              !url.startsWith('/node_modules'))
          ) {
            req.url = '/v2.html'
          }
          next()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: 'v2.html',
      },
    },
  },
})
