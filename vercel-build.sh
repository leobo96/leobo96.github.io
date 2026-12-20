#!/usr/bin/env bash
set -euo pipefail

# Ensure pnpm 12.30.1 is available in this step too
corepack enable
corepack prepare pnpm@12.30.1 --activate 2>/dev/null || true

# Navigate to design-system (sibling to repo root)
DS_DIR="../design-system-leobo96"
if [ ! -d "$DS_DIR" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system-leobo96.git "$DS_DIR"
fi

# Build design-system with pnpm 12
cd "$DS_DIR"
pnpm install --frozen-lockfile
pnpm build

# Return and build website
cd ..
pnpm install --frozen-lockfile
pnpm build
