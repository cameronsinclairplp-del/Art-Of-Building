#!/bin/bash
# Turns each practice build and each SSF stage build into a code and back, as the site does, and loads the codes in new engines.
# It must print STAGES READY and BUILDS READY. The two sets run at the same time.
cd "$(dirname "$0")/../.." || exit 1
CODES=$(mktemp -d); export CODES; trap 'rm -rf "$CODES"' EXIT
one() {
  id=$(basename "$1" .xml)
  node tools/engine/code.mjs encode "$1" > "$CODES/$id.txt" && node tools/engine/code.mjs decode "$CODES/$id.txt" > "$CODES/$id.xml" || { echo "PROBLEM $id: its code does not open"; rm -f "$CODES/$id.xml"; }
}
for f in builds/practice/*.xml builds/ssf/*.xml; do one "$f" & done; wait
bash tools/engine/run.sh tools/ssf/check.lua > "$CODES/ssf.out" 2>&1 &
bash tools/engine/run.sh tools/builds/check.lua > "$CODES/practice.out" 2>&1
wait
grep -h -v "^Failed to load" "$CODES/ssf.out" "$CODES/practice.out"
grep -q "^STAGES READY" "$CODES/ssf.out" && grep -q "^BUILDS READY" "$CODES/practice.out"
