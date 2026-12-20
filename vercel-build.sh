#!/usr/bin/env bash
set -euo pipefail

# Force pnpm 12.30.1 (project packageManager) via corepack
corepack enable
corepack prepare pnpm@12.30.1 --activate
export PNPM_HOME="${PNPM_HOME:-$HOME/.local/share/pnpm}"
export PATH="$PNPM_HOME/bin:$PATH"

# Navigate to parent directory to checkout design-system as sibling
cd ..

# Checkout design-system if not present
if [ ! -d "design-system-leobo96" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system-leobo96.git
fi

# Install and build design-system
cd design-system-leobo96
corepack enable
corepack prepare pnpm@12.30.1 --activate
pnpm install --frozen-lockfile
pnpm build
cd ..

# Install and build website
cd leobo96.github.io
corepack enable
corepack prepare pnpm@12.30.1 --activate
pnpm install --frozen-lockfile
pnpm build
