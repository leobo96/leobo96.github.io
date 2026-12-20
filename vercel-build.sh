#!/usr/bin/env bash
set -euo pipefail

export CI=true

PROJECT_DIR="$PWD"

# 1. Clone design-system
DS_DIR="$PROJECT_DIR/design-system"
if [ ! -d "$DS_DIR" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system.git "$DS_DIR"
fi

# 2. Install dependencies (remove --frozen-lockfile to allow minor updates)
corepack enable
corepack prepare pnpm@10.x --activate 2>/dev/null || true
pnpm install --no-frozen-lockfile

# 3. Build the website
pnpm build
