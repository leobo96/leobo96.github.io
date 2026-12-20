#!/usr/bin/env bash
set -euo pipefail

# Navigate to parent directory to checkout design-system as sibling
cd ..

# Checkout design-system if not present
if [ ! -d "design-system-leobo96" ]; then
  git clone --depth 1 https://github.com/leobo96/design-system-leobo96.git
else
  cd design-system-leobo96 && git pull origin main && cd ..
fi

# Install and build design-system
cd design-system-leobo96
pnpm install --frozen-lockfile
pnpm build
cd ..

# Install and build website
cd leobo96.github.io
pnpm install --frozen-lockfile
pnpm build
