#!/usr/bin/env bash
set -euo pipefail

export CI=true

PROJECT_DIR="$PWD"

# 1. Clone design-system into the project so file:./design-system resolves
DS_DIR="$PROJECT_DIR/design-system"
if [ ! -d "$DS_DIR" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system.git "$DS_DIR"
fi

# 2. Install dependencies (resolves file:./design-system from the clone)
corepack enable
corepack prepare pnpm@10.9.0 --activate 2>/dev/null || true
pnpm install --frozen-lockfile --confirm-modules-purge=false 2>/dev/null || pnpm install --confirm-modules-purge=false 2>/dev/null || true

# 3. Build the website
pnpm build
