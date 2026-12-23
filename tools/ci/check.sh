#!/bin/bash
# GitHub runs this on every change that reaches main. Run it yourself before a push.
# It leaves the finished site in dist/, or it stops and says why.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 1
stop() { [ -n "$GITHUB_ACTIONS" ] && echo "::error title=Nothing was published::$1"; echo "STOPPED: $1"; exit 1; }

bash tools/setup.sh || stop "tools/setup.sh failed."
bash tools/engine/run.sh tools/engine/first-check.lua | grep "ENGINE READY" || stop "first-check.lua did not print ENGINE READY."
# The case builds, the parts of the site and the lessons do not need each other, so the first two run at the same time.
bash tools/engine/run.sh tools/engine/check-cases.lua > /tmp/aob-cases.txt 2>&1 & cases=$!
npm ci --no-audit --no-fund || stop "npm ci failed. Is package-lock.json in the repo?"
wait $cases; grep "CASES READY" /tmp/aob-cases.txt || { cat /tmp/aob-cases.txt; stop "check-cases.lua did not print CASES READY."; }

rm -rf dist
npm run check || stop "npm run check failed."
npm run build || stop "npm run build failed."
[ -f dist/index.html ] || stop "dist/index.html is missing."
git rev-parse HEAD > dist/version.txt
echo "READY TO PUBLISH $(cat dist/version.txt)"
