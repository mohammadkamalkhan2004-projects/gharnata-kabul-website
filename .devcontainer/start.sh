#!/usr/bin/env bash
# Runs each time you open the Codespace: starts the website unless it is already running.
cd "$(dirname "$0")/.."
if curl -s -o /dev/null --max-time 2 http://localhost:3000; then
  echo "The website is already running. Open the PORTS tab and click the globe next to port 3000."
  exit 0
fi
docker compose up -d >/dev/null
until docker compose exec -T postgres pg_isready -U postgres >/dev/null 2>&1; do sleep 1; done
echo "Starting the website. When you see 'Ready', open the PORTS tab and click the globe next to port 3000."
exec pnpm dev
