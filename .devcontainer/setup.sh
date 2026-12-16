#!/usr/bin/env bash
# Runs once, when the Codespace is created.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Installing pnpm and the website's packages"
npm install -g pnpm@10
pnpm install

if [ ! -f .env ]; then
  echo "==> Creating .env"
  cp .env.example .env
  secret=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  sed -i "s|^PAYLOAD_SECRET=.*|PAYLOAD_SECRET=${secret}|" .env
  if [ -n "${CODESPACE_NAME:-}" ]; then
    # The admin dashboard calls the API at this address, so it must be the Codespace's own URL.
    url="https://${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
    sed -i "s|^NEXT_PUBLIC_SITE_URL=.*|NEXT_PUBLIC_SITE_URL=${url}|" .env
  fi
fi

echo "==> Starting the database and mail inbox"
for _ in $(seq 1 60); do docker info >/dev/null 2>&1 && break; sleep 2; done
docker compose up -d
until docker compose exec -T postgres pg_isready -U postgres >/dev/null 2>&1; do sleep 1; done

echo "==> Loading the company content"
pnpm seed

echo "==> Setup finished."
