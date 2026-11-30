#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
(cd frontend && npm run build)
mkdir -p frontend/dist/api
cp backend/feedback/public/api/feedback.php frontend/dist/api/feedback.php
printf 'Built frontend/dist with public API entry. Private config and vendor must stay outside document root.\n'
