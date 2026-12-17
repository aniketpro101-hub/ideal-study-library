import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 7070,
    strictPort: true,
    host: true
  },
  preview: {
    port: 7070,
    strictPort: true,
    host: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        career: resolve(__dirname, 'career-360.html'),
        admin: resolve(__dirname, 'admin.html')
      }
    }
  }
});
