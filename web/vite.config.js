import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite config: proxy /api to the local Azure Functions host during development
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:7071',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '/api')
      }
    }
  }
})
