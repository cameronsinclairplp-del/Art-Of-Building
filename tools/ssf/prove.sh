#!/bin/bash
# The three proofs of the SSF section: a stage build made by script, minion numbers read in a new engine, and craft odds from PoB's weights.
# It must print SSF PROOF READY. It writes only in /tmp. The proofs use the readings minion and odds of tools/engine/engine.lua, and tools/ci/check.sh runs this script.
cd "$(dirname "$0")/../.." || exit 1
a=$(bash tools/engine/run.sh tools/ssf/proof-stage.lua | grep -v "^Failed to load"); echo "$a"
b=$(bash tools/engine/run.sh tools/ssf/proof-read.lua | grep -v "^Failed to load"); echo "$b"
c=$(bash tools/engine/run.sh tools/ssf/proof-odds.lua | grep -v "^Failed to load"); echo "$c"
if echo "$a" | grep -q "^STAGE SAVED" && echo "$b" | grep -q "^READ READY" && echo "$c" | grep -q "^ODDS READY"; then echo "SSF PROOF READY"; else echo "SSF PROOF NOT READY"; exit 1; fi
