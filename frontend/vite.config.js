// vite.config.js - configure dev server proxy so frontend can call /api/... locally
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    // Proxy API requests to backend running on port 5000
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path // keep same path
      }
    }
  }
});
