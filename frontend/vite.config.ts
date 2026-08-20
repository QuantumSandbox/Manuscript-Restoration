import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3009,
    proxy: {
      '/api': {
        target: 'http://localhost:8009',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:8009',
        changeOrigin: true,
      },
      '/enhanced': {
        target: 'http://localhost:8009',
        changeOrigin: true,
      },
      '/patches': {
        target: 'http://localhost:8009',
        changeOrigin: true,
      },
    },
  },
})
