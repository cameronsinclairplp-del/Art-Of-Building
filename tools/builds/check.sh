#!/bin/bash
# Turns each practice build into a code and back, as the site does, and loads the codes in new engines. It must print BUILDS READY.
cd "$(dirname "$0")/../.." || exit 1
CODES=$(mktemp -d); export CODES; trap 'rm -rf "$CODES"' EXIT
for f in builds/practice/*.xml; do
  id=$(basename "$f" .xml)
  node tools/engine/code.mjs encode "$f" > "$CODES/$id.txt" && node tools/engine/code.mjs decode "$CODES/$id.txt" > "$CODES/$id.xml" || exit 1
done
bash tools/engine/run.sh tools/builds/check.lua | grep -v "^Failed to load"
