import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/employee-api': {
        target: 'http://127.0.0.1:5001',
        rewrite: path => path.replace(/^\/employee-api/, '')
      },
      '/library-api': {
        target: 'http://127.0.0.1:5002',
        rewrite: path => path.replace(/^\/library-api/, '')
      },
      '/rest-lab': {
        target: 'http://127.0.0.1:5000',
        rewrite: path => path.replace(/^\/rest-lab/, '') || '/'
      }
    }
  }
});
