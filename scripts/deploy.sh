#!/usr/bin/env bash
# Build the static site and publish it to vps-produccion.
set -euo pipefail

HOST="vps-produccion"
APP_DIR="/home/mateo/apps/matdev"

cd "$(dirname "$0")/.."

npm run check

ssh "$HOST" "test -f $APP_DIR/secrets/cloudflare_credentials && test -f $APP_DIR/cloudflared.yaml" || {
  echo "Missing tunnel config on $HOST:$APP_DIR. Follow deploy/README.md first." >&2
  exit 1
}

ssh "$HOST" "mkdir -p $APP_DIR/site"
rsync -az --delete out/ "$HOST:$APP_DIR/site/"
rsync -az deploy/compose.yaml deploy/Caddyfile "$HOST:$APP_DIR/"
ssh "$HOST" "cd $APP_DIR && docker compose --profile tunnel up -d"

echo "Deployed to https://matdev.site"
