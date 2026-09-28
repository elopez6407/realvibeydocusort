#!/bin/sh
set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
WORKSPACE_DIR="/workspace"

if [ -d "$WORKSPACE_DIR" ]; then
  cd "$WORKSPACE_DIR"
else
  cd "$SCRIPT_DIR"
fi

node scripts/preview.mjs stop || true
if node -e "fetch('http://127.0.0.1:8080/').then(()=>process.exit(0)).catch(()=>process.exit(1))" >/dev/null 2>&1; then
  exit 0
fi
npm run dev >>/tmp/app-startup.log 2>&1 &
