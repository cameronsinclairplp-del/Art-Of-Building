#!/bin/bash
# Makes the 14 practice builds, their numbers list and builds/README.md. It takes about 30 seconds.
# One engine makes four builds, so that no engine waits for all of them.
cd "$(dirname "$0")/../.." || exit 1
mkdir -p builds/practice
for part in 0 1 2 3; do PART=$part bash tools/engine/run.sh tools/builds/make.lua | grep -v "^Failed to load" & done; wait
WRITE=1 bash tools/engine/run.sh tools/builds/check.lua | grep -v "^Failed to load"
