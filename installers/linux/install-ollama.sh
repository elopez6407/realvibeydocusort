#!/bin/sh
set -eu

if [ "$(id -u)" -eq 0 ]; then
  printf '%s\n' "Run this installer as your regular user; Ollama's official script will request elevation if needed." >&2
  exit 1
fi

if ! command -v curl >/dev/null 2>&1; then
  if ! command -v apt-get >/dev/null 2>&1 || ! command -v sudo >/dev/null 2>&1; then
    printf '%s\n' "Ollama's official installer requires curl. Install curl, then rerun this helper." >&2
    exit 1
  fi
  sudo apt-get update
  sudo apt-get install -y curl
fi

exec sh -c 'curl -fsSL https://ollama.com/install.sh | sh'