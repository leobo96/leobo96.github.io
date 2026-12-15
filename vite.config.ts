import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const repoRoot = import.meta.dirname;
const staticAssets = new Set([
  '/assets/leonardo.jpg',
  '/assets/cinema-milano.webp',
  '/assets/favicon.svg',
  '/assets/apple-touch-icon.png',
  '/assets/og.png',
]);

function serveRootAssets(): Plugin {
  return {
    name: 'serve-root-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url ?? '').split('?')[0];
        if (!staticAssets.has(urlPath)) {
          return next();
        }
        const diskPath = 'src/' + urlPath.slice(1);
        const target = path.join(repoRoot, diskPath);
        if (!target.startsWith(repoRoot) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
          return next();
        }
        const ext = path.extname(target).toLowerCase();
        const mime =
          ext === '.svg'
            ? 'image/svg+xml'
            : ext === '.png'
              ? 'image/png'
              : ext === '.jpg' || ext === '.jpeg'
                ? 'image/jpeg'
                : ext === '.webp'
                  ? 'image/webp'
                  : 'application/octet-stream';
        res.setHeader('Content-Type', mime);
        fs.createReadStream(target).pipe(res);
      });
    },
  };
}

function copyStaticAssets(): Plugin {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const distDir = path.join(repoRoot, 'dist');
      const assets = ['leonardo.jpg', 'cinema-milano.webp', 'favicon.svg', 'apple-touch-icon.png', 'og.png'];
      for (const asset of assets) {
        const src = path.join(repoRoot, 'src', 'assets', asset);
        const dest = path.join(distDir, 'assets', asset);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest);
        }
      }
    },
  };
}

export default defineConfig({
  root: path.join(repoRoot, 'src'),
  publicDir: false,
  plugins: [react(), tailwindcss(), serveRootAssets(), copyStaticAssets()],
  build: {
    outDir: path.join(repoRoot, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.join(repoRoot, 'src/index.html'),
    },
  },
});
