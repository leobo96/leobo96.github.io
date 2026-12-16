import fs from 'node:fs'
import path from 'node:path'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// Marginalia on TanStack Start (15 Dec 2026): shipping is from main only.
// Static prerender output (dist/client) is copied to the repo root
// (index.html, assets/, stack/, root images) for GitHub Pages.
const repoRoot = import.meta.dirname
const ROOT_ASSETS = [
  'leonardo.jpg',
  'cinema-milano.webp',
  'plannix-logo.webp',
  'cinema-milano-logo.webp',
  '96-toolkit-logo.svg',
  'plannix-tile.webp',
  'cinema-tile.webp',
  'favicon.svg',
  'apple-touch-icon.png',
  'og.png',
]

// Images live in src/assets (binaries already on main); copy them into the
// prerendered client output at the paths the content references
// (/leonardo.jpg, /stack/*.svg, ...).
function copyStaticAssets(): Plugin {
  return {
    name: 'copy-static-assets',
    closeBundle() {
      const clientDir = path.join(repoRoot, 'dist', 'client')
      if (!fs.existsSync(clientDir)) return
      for (const asset of ROOT_ASSETS) {
        const src = path.join(repoRoot, 'src', 'assets', asset)
        if (fs.existsSync(src)) fs.cpSync(src, path.join(clientDir, asset))
      }
      const stackSrc = path.join(repoRoot, 'src', 'assets', 'stack')
      const stackDest = path.join(clientDir, 'stack')
      fs.mkdirSync(stackDest, { recursive: true })
      for (const file of fs.readdirSync(stackSrc)) {
        fs.cpSync(path.join(stackSrc, file), path.join(stackDest, file))
      }
    },
  }
}

const config = defineConfig({
  resolve: { tsconfigPaths: true },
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
    }),
    tailwindcss(),
    viteReact(),
    copyStaticAssets(),
  ],
})

export default config
