#!/usr/bin/env bash
# Build the website and arrange it as Plesk needs it, in release/.
#   release/httpdocs              public files, including api/feedback.php
#   release/nlp-feedback-private  mail settings, mail library and news updater; never public
set -euo pipefail
cd "$(dirname "$0")/.."
(cd frontend && npm run build)

rm -rf release
mkdir -p release/httpdocs release/nlp-feedback-private
cp -R frontend/dist/. release/httpdocs/
# Windows refuses names with a colon, and notes for editors are not public.
find release/httpdocs \( -name '*:*' -o -name 'README.md' \) -type f -delete
mkdir -p release/httpdocs/api
cp backend/feedback/public/api/feedback.php release/httpdocs/api/

cp backend/feedback/composer.json release/nlp-feedback-private/
cp backend/feedback/config.example.php release/nlp-feedback-private/config.php
mkdir -p release/nlp-feedback-private/news
cp backend/news/update.php release/nlp-feedback-private/news/
cp backend/news/config.example.php release/nlp-feedback-private/news/config.php
if command -v composer >/dev/null; then
  composer install --working-dir=release/nlp-feedback-private --no-dev --no-interaction --optimize-autoloader
else
  printf 'Composer is not installed here. Run "composer install" for nlp-feedback-private in Plesk instead.\n'
fi

if command -v zip >/dev/null; then
  (cd release/httpdocs && zip -qr ../website.zip .)
  (cd release && zip -qr nlp-feedback-private.zip nlp-feedback-private)
fi
printf 'Ready in release/. Follow docs/deployment/PLESK.md.\n'
