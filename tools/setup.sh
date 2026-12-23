#!/bin/bash
# Prepares a Linux machine to run Path of Building without its window.
# Safe to run again. Takes about 30 seconds the first time.
set -e
POB_TAG=v2.69.1
LUAJIT=2460b3ff93a1c955de3d62cfc825de7d68dc272e
ROOT=${POB_ROOT:-/opt/aob}
mkdir -p "$ROOT" && cd "$ROOT"
[ -d pob ] || git -c advice.detachedHead=false clone -q --depth 1 --branch $POB_TAG https://github.com/PathOfBuildingCommunity/PathOfBuilding pob
if [ ! -x luajit/src/luajit ]; then
  [ -d luajit ] || git clone -q https://github.com/LuaJIT/LuaJIT luajit
  (cd luajit && git checkout -q $LUAJIT && make -s -j4 >/dev/null 2>&1)
fi
if [ ! -f lib/lua-utf8.so ]; then
  [ -d luautf8 ] || git -c advice.detachedHead=false clone -q --depth 1 --branch 0.1.6 https://github.com/starwing/luautf8 luautf8
  mkdir -p lib && gcc -O2 -shared -fPIC -I luajit/src luautf8/lutf8lib.c -o lib/lua-utf8.so
fi
echo "PoB $POB_TAG ready in $ROOT"
