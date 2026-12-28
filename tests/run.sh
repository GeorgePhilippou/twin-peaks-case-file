#!/bin/sh
# tests/run.sh [shots dir]: page and layout check in WebKit. Needs the page served on port 8947.
cd "$(dirname "$0")/.." && node tests/check.mjs ~/Developer/GitHub/Signals-Systems-Lab/node_modules/playwright ~/Library/Caches/ms-playwright/webkit-2336/pw_run.sh "$1" && node tests/labels.mjs ~/Developer/GitHub/Signals-Systems-Lab/node_modules/playwright ~/Library/Caches/ms-playwright/webkit-2336/pw_run.sh "$1"
