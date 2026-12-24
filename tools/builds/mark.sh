#!/bin/bash
# Reads the marks of an exam from a PoB build code.
# bash tools/builds/mark.sh 1 code.txt      1 or 2 is the exam. code.txt holds the build code that the learner pasted.
cd "$(dirname "$0")/../.." || exit 1
[ -f "$2" ] || { echo "Use: bash tools/builds/mark.sh 1 code.txt"; exit 1; }
XML=$(mktemp); trap 'rm -f "$XML"' EXIT
node tools/engine/code.mjs decode "$2" > "$XML" || { echo "This is not a build code."; exit 1; }
EXAM=$1 CODES=$XML bash tools/engine/run.sh tools/builds/mark.lua | grep -v "^Failed to load"
