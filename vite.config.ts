import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const repoRoot = import.meta.dirname;
const staticFiles = new Set([
  '/leonardo.jpg',
  '/cinema-milano.webp',
  '/favicon.svg',
  '/apple-touch-icon.png',
  '/og.png',
]);

function serveRootAssets(): Plugin {
  return {
    name: 'serve-root-assets',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url ?? '').split('?')[0];
        if (!urlPath.startsWith('/assets/stack/') && !staticFiles.has(urlPath)) {
          return next();
        }
        const target = path.join(repoRoot, urlPath.slice(1));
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
        const src = path.join(repoRoot, asset);
        const dest = path.join(distDir, asset);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest);
        }
      }
      const stackSrc = path.join(repoRoot, 'stack');
      const stackDest = path.join(distDir, 'stack');
      if (fs.existsSync(stackSrc)) {
        fs.rmSync(stackDest, { recursive: true, force: true });
        fs.cpSync(stackSrc, stackDest, { recursive: true });
      }
    },
  };
}

export default defineConfig({
  root: path.join(repoRoot, 'src'),
  publicDir: false,
  plugins: [react(), serveRootAssets(), copyStaticAssets()],
  build: {
    outDir: path.join(repoRoot, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: path.join(repoRoot, 'src/index.html'),
    },
  },
});
