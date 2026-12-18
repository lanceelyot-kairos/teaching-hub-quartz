#!/bin/sh
# Local preview: builds the site from the vault exactly as GitHub Actions does
# (only files git tracks, so .gitignore'd files stay out) and serves it on :8080.
# Usage: scripts/preview.sh [path-to-vault]
set -e
VAULT="${1:-$HOME/Library/Mobile Documents/com~apple~CloudDocs/Teaching Hub}"
cd "$(dirname "$0")/.."
rm -rf content && mkdir content
git -C "$VAULT" ls-files -z | (cd "$VAULT" && xargs -0 tar -cf - --) | tar -xf - -C content
cp content/Home.md content/index.md
npx quartz build --serve
