import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const proxy = {
  '/api': process.env.API_PROXY_TARGET || 'http://127.0.0.1:3001',
};

export default defineConfig({
  root: fileURLToPath(new URL('./', import.meta.url)),
  plugins: [tailwindcss()],
  server: { proxy },
  preview: { proxy },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
