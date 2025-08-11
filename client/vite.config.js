import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          swiper: ['swiper']
        }
      }
    },
    target: 'es2015',
    minify: 'terser'
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'swiper']
  },
  resolve: {
    dedupe: ['react', 'react-dom', 'swiper']
  },
  server: {
    port: 3000
  }
})
