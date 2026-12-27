import fs from "node:fs";
import path from "node:path";
import { IncomingMessage, ServerResponse } from "node:http";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Marginalia on TanStack Start (15 Dec 2026): shipping is from main only.
// Static prerender output (dist/client) is copied to the repo root
// (index.html, assets/, stack/, root images) for GitHub Pages.
const repoRoot = import.meta.dirname;
const ROOT_ASSETS = [
  "leonardo.jpg",
  "cinema-milano.webp",
  "plannix-logo.webp",
  "cinema-milano-logo.webp",
  "96-toolkit-logo.svg",
  "plannix-tile.webp",
  "cinema-tile.webp",
  "favicon.svg",
  "apple-touch-icon.png",
  "og.png",
];

// Images live in src/assets (binaries already on main); copy them into the
// prerendered client output at the paths the content references
// (/leonardo.jpg, /stack/*.svg, ...).
function copyStaticAssets(): Plugin {
  return {
    name: "copy-static-assets",
    closeBundle() {
      const clientDir = path.join(repoRoot, "dist", "client");
      if (!fs.existsSync(clientDir)) return;
      for (const asset of ROOT_ASSETS) {
        const src = path.join(repoRoot, "src", "assets", asset);
        if (fs.existsSync(src)) fs.cpSync(src, path.join(clientDir, asset));
      }
      const stackSrc = path.join(repoRoot, "src", "assets", "stack");
      const stackDest = path.join(clientDir, "stack");
      fs.mkdirSync(stackDest, { recursive: true });
      for (const file of fs.readdirSync(stackSrc)) {
        fs.cpSync(path.join(stackSrc, file), path.join(stackDest, file));
      }
    },
  };
}

// Dev only: publicDir is false (binaries are copied at build, never emitted
// through Vite), so root image paths (/leonardo.jpg, /stack/*, /favicon.svg,
// …) 404 under `pnpm dev`. Serve them straight from src/assets/.
const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
  ico: "image/x-icon",
};
function serveFile(res: ServerResponse, filePath: string) {
  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  const ext = filePath.slice(filePath.lastIndexOf(".") + 1);
  res.setHeader("Content-Type", MIME[ext] ?? "application/octet-stream");
  fs.createReadStream(filePath).pipe(res);
}
function serveStaticAssetsInDev(): Plugin {
  return {
    name: "serve-static-assets",
    configureServer(server) {
      server.middlewares.use(
        (req: IncomingMessage, res: ServerResponse, next) => {
          const url = req.url ?? "";
          const rootFile = ROOT_ASSETS.find((a) => url === "/" + a);
          if (rootFile) {
            serveFile(res, path.join(repoRoot, "src", "assets", rootFile));
            return;
          }
          const m = url.match(/^\/stack\/([^?]+)$/);
          if (m) {
            serveFile(res, path.join(repoRoot, "src", "assets", "stack", m[1]));
            return;
          }
          next();
        },
      );
    },
  };
}

const config = defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      // `motion`'s react entry imports `framer-motion`; resolve it from the
      // real package (hoisted via the design-system's node_modules) so
      // Rolldown doesn't fail on the bare specifier. Also alias the `/async`
      // subpath, otherwise Rolldown treats `dist/es/index.mjs` as a directory.
      "framer-motion/async": path.resolve(
        repoRoot,
        "node_modules/framer-motion/async",
      ),
      "framer-motion": path.resolve(
        repoRoot,
        "node_modules/framer-motion/dist/es/index.mjs",
      ),
    },
  },
  publicDir: false,
  // Deploy goes through the GitHub connector, which only accepts UTF-8
  // text files — no binary. Inline small assets (fonts are already base64
  // in fonts.css) instead of emitting binary files.
  build: { assetsInlineLimit: 100_000 },
  plugins: [
    tanstackStart({
      // Static output for GitHub Pages: every route is prerendered to
      // HTML at build time; no server is needed at runtime.
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
      // One prerendered page per language; "/" is found by the crawl.
      pages: [{ path: "/it" }],
    }),
    tailwindcss(),
    viteReact(),
    copyStaticAssets(),
    serveStaticAssetsInDev(),
  ],
});

export default config;
