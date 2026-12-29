#!/bin/sh
# tools/plates/build.sh: joins the drawing files into plates.js
cd "$(dirname "$0")" && { cat 0-kit.js; for f in [1-9]*.js; do cat "$f"; done; echo "}"; } > ../../plates.js && node --check ../../plates.js && wc -c ../../plates.js
