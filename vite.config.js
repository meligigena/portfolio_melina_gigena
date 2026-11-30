import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), {
    // Vercel serves dist/404.html for unknown URLs; the app renders its own not-found page there.
    name: 'not-found-page',
    apply: 'build',
    closeBundle: () => copyFile('dist/index.html', 'dist/404.html'),
  }],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/assets/cvs/**', '**/.agents/**'],
    },
  },
  build: { assetsInlineLimit: 0 },
});
