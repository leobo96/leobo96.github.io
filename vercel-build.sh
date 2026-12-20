#!/usr/bin/env bash
set -euo pipefail

# Navigate to design-system (sibling to repo root)
DS_DIR="../design-system-leobo96"
if [ ! -d "$DS_DIR" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system-leobo96.git "$DS_DIR"
fi

# Build design-system
cd "$DS_DIR"
corepack enable
corepack prepare pnpm@12.30.1 --activate
pnpm install --frozen-lockfile
pnpm build

# Return and build website
cd ..
pnpm install --frozen-lockfile
pnpm build
