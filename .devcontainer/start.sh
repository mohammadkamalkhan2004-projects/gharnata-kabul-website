#!/usr/bin/env bash
# Runs each time you open the codespace: starts the website unless it is already running.
cd "$(dirname "$0")/.."
if curl -s -o /dev/null --max-time 2 http://localhost:3000; then
  echo "The website is already running. Open the PORTS tab and click the globe next to port 3000."
  exit 0
fi
bash .devcontainer/services.sh
echo "Starting the website. When you see 'Ready', open the PORTS tab and click the globe next to port 3000."
exec pnpm dev
