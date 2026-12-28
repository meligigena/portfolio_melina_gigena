import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { clientsMeta } from './src/content/clientsMeta.js';

// /portfolio is the same app with its own title and share preview: apps like WhatsApp read them from the HTML, without running it.
async function writeClientsPage() {
  let html = await readFile('dist/index.html', 'utf8');
  const replace = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`portfolio.html: ${pattern} not found in index.html`);
    html = html.replace(pattern, (_match, before, after) => before + value.replaceAll('&', '&amp;').replaceAll('"', '&quot;') + after);
  };
  const meta = (attribute, value) => replace(new RegExp(`(<meta ${attribute} content=")[^"]*(")`), value);
  replace(/(<title>)[^<]*(<\/title>)/, clientsMeta.title.es);
  meta('name="description"', clientsMeta.description.es);
  meta('property="og:title"', clientsMeta.title.es);
  meta('property="og:description"', clientsMeta.description.es);
  meta('property="og:url"', clientsMeta.url);
  meta('property="og:image"', clientsMeta.image);
  meta('property="og:image:alt"', clientsMeta.imageAlt);
  await writeFile('dist/portfolio.html', html);
}

export default defineConfig({
  plugins: [react(), {
    // Vercel serves dist/404.html for unknown URLs; the app renders its own not-found page there.
    name: 'extra-pages',
    apply: 'build',
    closeBundle: async () => {
      await copyFile('dist/index.html', 'dist/404.html');
      await writeClientsPage();
    },
  }],
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/assets/cvs/**', '**/.agents/**'],
    },
  },
  build: { assetsInlineLimit: 0 },
});
