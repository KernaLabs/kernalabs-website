import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    // Keep CRA's output layout: Netlify publishes build/, and public/_headers
    // marks /static/* (content-hashed bundles) as immutable.
    outDir: 'build',
    assetsDir: 'static',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
