
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const apiProxy = {
  '/api': {
    target: 'http://127.0.0.1:5000',
    changeOrigin: true,
  },
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    proxy: apiProxy,
  },

  preview: {
    proxy: apiProxy,
  },

  test: {
    environment: 'jsdom',
    include: ['src/test/**/*.test.{js,jsx}'],
    setupFiles: './src/test/setup.js',
  },
})
