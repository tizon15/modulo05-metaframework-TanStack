import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
  ],
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
  },
  envPrefix: 'PUBLIC_',
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
