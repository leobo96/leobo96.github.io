import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// Marginalia (15 Dec 2026): plain React + plain CSS, no Tailwind.
// Shipping is from main root: build output is copied to the repo root
// (index.html, assets/, stack/, root images) for GitHub Pages.
const repoRoot = import.meta.dirname;
const ROOT_ASSETS = ['leonardo.jpg', 'cinema-milano.webp', 'favicon.svg', 'apple-touch-icon.png', 'og.png'];

function copyStaticAssets(): Plugin {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const distDir = path.join(repoRoot, 'dist');
      for (const asset of ROOT_ASSETS) {
        const src = path.join(repoRoot, 'src', 'assets', asset);
        if (fs.existsSync(src)) fs.cpSync(src, path.join(distDir, asset));
      }
      const stackSrc = path.join(repoRoot, 'src', 'assets', 'stack');
      const stackDest = path.join(distDir, 'stack');
      fs.mkdirSync(stackDest, { recursive: true });
      for (const file of fs.readdirSync(stackSrc)) {
        fs.cpSync(path.join(stackSrc, file), path.join(stackDest, file));
      }
    },
  };
}

export default defineConfig({
  root: path.join(repoRoot, 'src'),
  publicDir: false,
  plugins: [react(), copyStaticAssets()],
  build: {
    outDir: path.join(repoRoot, 'dist'),
    emptyOutDir: true,
    rollupOptions: { input: path.join(repoRoot, 'src/index.html') },
  },
});
