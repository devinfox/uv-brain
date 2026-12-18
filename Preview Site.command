#!/bin/bash
# Double-click to preview the UVBrain website locally in Chrome.
cd "$(dirname "$0")" || exit 1
if ! command -v npm >/dev/null 2>&1; then
  echo "Node.js / npm isn't installed or isn't on your PATH."; read -n 1 -s -r -p "Press any key to close."; exit 1
fi
[ -d node_modules ] || npm ci
( sleep 6; open -a "Google Chrome" "http://127.0.0.1:3100" ) &
echo "Starting the UVBrain site at http://127.0.0.1:3100 — close this window or press Ctrl+C to stop."
npm run dev
