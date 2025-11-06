import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import dotenv from 'dotenv';
dotenv.config();

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port:5000,
    // Remove problematic CORS headers that cause worker issues
    headers: {},
    fs: {
      allow: ['..']
    }
  },
  optimizeDeps: {
    exclude: ['@thatopen/components', '@thatopen/components-front', '@thatopen/fragments', 'web-ifc'],
    include: [],
    force: true
  },
  // Remove worker configuration to avoid worker-related issues
  assetsInclude: ['**/*.wasm'],
  build: {
    target: 'esnext',
    rollupOptions: {
      external: [],
      output: {
        format: 'es'
      }
    }
  },
  define: {
    'process.env.REACT_APP_API_URL': JSON.stringify(process.env.REACT_APP_API_URL),
    'process.env.REACT_APP_API_TOKEN': JSON.stringify(process.env.REACT_APP_API_TOKEN),
    'process.env.REACT_APP_ORG': JSON.stringify(process.env.REACT_APP_ORG),
    // Force single-threaded mode globally
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
  },
})
