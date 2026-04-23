#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "→ Installing dependencies..."
  npm install
fi

echo "→ Starting BuildConnect dev server on http://localhost:3008"
exec npm run dev
