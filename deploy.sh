#!/usr/bin/env bash
set -Eeuo pipefail
APP_DIR="/opt/personal-portfolio"
cd "$APP_DIR"
echo "==> Updating source"
git pull --ff-only
echo "==> Installing dependencies"
npm install --no-audit --no-fund
echo "==> Building application"
npm run build
echo "==> Starting/reloading PM2 process"
pm2 startOrReload deploy/ecosystem.config.cjs --update-env
pm2 save
echo "==> Health check"
for i in {1..15}; do
  if curl --fail --silent http://127.0.0.1:3200/ >/dev/null; then
    echo "Portfolio is responding on 127.0.0.1:3200"
    exit 0
  fi
  sleep 2
done
echo "Health check failed. Inspect: pm2 logs personal-portfolio --lines 100"
exit 1
