#!/bin/bash
# GitHub runs this on every change that reaches main. Run it yourself before a push.
# It leaves the finished site in dist/, or it stops and says why.
set -o pipefail
cd "$(dirname "$0")/../.." || exit 1
stop() { [ -n "$GITHUB_ACTIONS" ] && echo "::error title=Nothing was published::$1"; echo "STOPPED: $1"; exit 1; }

bash tools/setup.sh || stop "tools/setup.sh failed."
bash tools/engine/run.sh tools/engine/first-check.lua | grep "ENGINE READY" || stop "first-check.lua did not print ENGINE READY."
# The case builds, the practice builds, the proofs of the SSF section and the parts of the site do not need each other, so they run at the same time.
bash tools/engine/run.sh tools/engine/check-cases.lua > /tmp/aob-cases.txt 2>&1 & cases=$!
bash tools/builds/check.sh > /tmp/aob-builds.txt 2>&1 & builds=$!
bash tools/ssf/prove.sh > /tmp/aob-ssf.txt 2>&1 & ssf=$!
npm ci --no-audit --no-fund || stop "npm ci failed. Is package-lock.json in the repo?"
wait $cases; grep "CASES READY" /tmp/aob-cases.txt || { cat /tmp/aob-cases.txt; stop "check-cases.lua did not print CASES READY."; }
wait $builds; grep "BUILDS READY" /tmp/aob-builds.txt || { cat /tmp/aob-builds.txt; stop "tools/builds/check.sh did not print BUILDS READY."; }
grep "STAGES READY" /tmp/aob-builds.txt || { cat /tmp/aob-builds.txt; stop "tools/builds/check.sh did not print STAGES READY."; }
wait $ssf; grep "SSF PROOF READY" /tmp/aob-ssf.txt || { cat /tmp/aob-ssf.txt; stop "tools/ssf/prove.sh did not print SSF PROOF READY."; }

bash tools/engine/run.sh tools/builds/exam.lua 2>&1 | tee /tmp/aob-exam.txt | grep "EXAM READY" || { cat /tmp/aob-exam.txt; stop "tools/builds/exam.lua did not print EXAM READY."; }

# Two of the 60 shards of the phone engine. A session runs them all before a step ends: node tools/phone/check.mjs
node tools/phone/check.mjs 2 > /tmp/aob-phone.txt 2>&1 & phone=$!
rm -rf dist
npm run check || stop "npm run check failed."
npm run build || stop "npm run build failed."
[ -f dist/index.html ] || stop "dist/index.html is missing."
wait $phone; grep "PHONE ENGINE READY" /tmp/aob-phone.txt || { cat /tmp/aob-phone.txt; stop "tools/phone/check.mjs did not print PHONE ENGINE READY."; }
# Nine of the 33 builds in the pack that the build made. A session runs them all: node tools/phone/pack.mjs
node tools/phone/pack.mjs few | grep "PACK READY" || stop "tools/phone/pack.mjs did not print PACK READY."
git rev-parse HEAD > dist/version.txt
echo "READY TO PUBLISH $(cat dist/version.txt)"
