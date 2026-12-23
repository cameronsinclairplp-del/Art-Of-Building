#!/bin/bash
# GitHub runs this on every change that reaches main. Run it yourself before a push.
# It leaves the finished site in dist/, or it stops and says why.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 1
stop() { [ -n "$GITHUB_ACTIONS" ] && echo "::error title=Nothing was published::$1"; echo "STOPPED: $1"; exit 1; }

bash tools/setup.sh || stop "tools/setup.sh failed."
bash tools/engine/run.sh tools/engine/first-check.lua | grep "ENGINE READY" || stop "first-check.lua did not print ENGINE READY."
bash tools/engine/run.sh tools/engine/check-cases.lua | grep "CASES READY" || stop "check-cases.lua did not print CASES READY."

rm -rf dist
# Until the site has both scripts, "check" and "build", the first page stays live.
if [ -f package.json ] && node -e 's=require("./package.json").scripts||{};process.exit(s.check&&s.build?0:1)'; then
  npm ci || stop "npm ci failed. Is package-lock.json in the repo?"
  npm run check || stop "npm run check failed."
  npm run build || stop "npm run build failed."
else
  mkdir dist && cp -r public/. dist/ && cp tools/ci/first-page.html dist/index.html || stop "The first page is missing."
fi
[ -f dist/index.html ] || stop "dist/index.html is missing."
git rev-parse HEAD > dist/version.txt
echo "READY TO PUBLISH $(cat dist/version.txt)"
