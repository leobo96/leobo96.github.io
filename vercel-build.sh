#!/usr/bin/env bash
set -euo pipefail

export CI=true

PROJECT_DIR="$PWD"

# 1. Clone design-system (contains the ESM extension fix)
DS_DIR="$PROJECT_DIR/design-system"
if [ ! -d "$DS_DIR" ] || [ -z "$(ls -A "$DS_DIR" 2>/dev/null)" ]; then
  rm -rf "$DS_DIR"
  git clone --depth 1 https://github.com/leobo96/design-system.git "$DS_DIR"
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
