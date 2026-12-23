#!/bin/bash
# Runs a Lua script inside the PoB engine. PoB replaces the "arg" table, so pass inputs as environment variables.
set -o pipefail
HERE=$(cd "$(dirname "$0")" && pwd); export AOB=$(cd "$HERE/../.." && pwd); export POB_ROOT=${POB_ROOT:-/opt/aob}
SCRIPT=$(realpath "$1"); cd "$POB_ROOT/pob/src" || { echo "Run tools/setup.sh first"; exit 2; }
timeout "${AOB_TIMEOUT:-300}" "$POB_ROOT/luajit/src/luajit" "$SCRIPT" </dev/null 2>&1 | grep -v "^Missing LUT\|^Loading\|^LOADING\|^Processing\|^Removing"
