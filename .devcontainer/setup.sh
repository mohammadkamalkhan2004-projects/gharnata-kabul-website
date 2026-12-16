#!/usr/bin/env bash
# Runs once, when the codespace is created.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Installing the database (PostgreSQL)"
# A broken third-party package list (e.g. Yarn's) must not stop the install.
sudo rm -f /etc/apt/sources.list.d/yarn.list
sudo apt-get update -qq || true
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq postgresql > /dev/null

echo "==> Installing the email inbox (Mailpit)"
if ! command -v mailpit >/dev/null; then
  arch=$(uname -m); case "$arch" in x86_64) arch=amd64 ;; aarch64) arch=arm64 ;; esac
  curl -sfL "https://github.com/axllent/mailpit/releases/latest/download/mailpit-linux-${arch}.tar.gz" \
    | sudo tar -xz -C /usr/local/bin mailpit \
    || echo "    Mailpit could not be installed: the site still works, its emails are just not shown."
fi

echo "==> Starting the database"
bash .devcontainer/services.sh
sudo runuser -u postgres -- psql -qc "ALTER USER postgres PASSWORD 'postgres';"
sudo runuser -u postgres -- createdb gharnata 2>/dev/null || true

echo "==> Installing pnpm and the website's packages"
npm install -g pnpm@10 > /dev/null
pnpm install

if [ ! -f .env ]; then
  echo "==> Creating .env"
  cp .env.example .env
  secret=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
  sed -i "s|^PAYLOAD_SECRET=.*|PAYLOAD_SECRET=${secret}|" .env
  if [ -n "${CODESPACE_NAME:-}" ]; then
    # The admin dashboard calls the API at this address, so it must be the codespace's own URL.
    url="https://${CODESPACE_NAME}-3000.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
    sed -i "s|^NEXT_PUBLIC_SITE_URL=.*|NEXT_PUBLIC_SITE_URL=${url}|" .env
  fi
fi

echo "==> Loading the company content"
pnpm seed

echo "==> Setup finished. The website starts next."
