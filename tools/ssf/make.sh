#!/bin/bash
# Makes the nine SSF stage builds, their numbers list and the SSF part of builds/README.md. It takes about 15 seconds.
# Three engines make three builds each, so that no engine waits for all of them.
cd "$(dirname "$0")/../.." || exit 1
mkdir -p builds/ssf
for part in "ssf-12 ssf-24 ssf-36" "ssf-48 ssf-60 ssf-70" "ssf-80 ssf-92 ssf-95"; do STAGES=$part bash tools/engine/run.sh tools/ssf/make.lua | grep -v "^Failed to load" & done; wait
WRITE=1 bash tools/engine/run.sh tools/ssf/check.lua | grep -v "^Failed to load"
