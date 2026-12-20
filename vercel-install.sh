#!/usr/bin/env bash
set -euo pipefail
corepack enable
corepack prepare pnpm@12.30.1 --activate
export PNPM_HOME="${PNPM_HOME:-$HOME/.local/share/pnpm}"
export PATH="${PNPM_HOME}/bin:${PATH}"
pnpm install --frozen-lockfile
