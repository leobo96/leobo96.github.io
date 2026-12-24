#!/usr/bin/env bash
set -euo pipefail

export CI=true

PROJECT_DIR="$PWD"

# 1. Fetch design-system at a pinned commit; change DS_REF to take a newer one
DS_DIR="$PROJECT_DIR/design-system"
DS_REF=1ff50f0267998ca9fecfd5cbed24743445d81f33
if [ ! -f "$DS_DIR/package.json" ]; then
  rm -rf "$DS_DIR"
  git init -q "$DS_DIR"
  git -C "$DS_DIR" fetch -q --depth 1 https://github.com/leobo96/design-system.git "$DS_REF"
  git -C "$DS_DIR" checkout -q FETCH_HEAD
fi

# 2. Install + build design-system (tsc emits ESM with .js extensions)
corepack enable
corepack prepare pnpm@10.x --activate 2>/dev/null || true
cd "$DS_DIR"
pnpm install --no-frozen-lockfile
pnpm build

# 3. Install + build website
cd "$PROJECT_DIR"
pnpm install --no-frozen-lockfile
pnpm build
