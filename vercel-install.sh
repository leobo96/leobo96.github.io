#!/usr/bin/env bash
set -euo pipefail

# Install pnpm 12.30.1 locally into the project (no system binary replacement)
if [ ! -d "node_modules/.pnpm/pnpm" ]; then
  pnpm install pnpm@12.30.1 --ignore-scripts
fi

# Export the local pnpm for later steps in this build
export PATH="$PWD/node_modules/.bin:$PATH"
pnpm --version
