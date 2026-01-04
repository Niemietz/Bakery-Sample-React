import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    }
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
        // não reescreve o caminho (mantém /api)
      },
      '/ws': {  // se usares WebSocket/STOMP
        target: 'ws://localhost:3001',
        ws: true,
      }
    }
  }
})
