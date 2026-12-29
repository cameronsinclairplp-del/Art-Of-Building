# The phone engine

Path of Building in a web page, with no program and no server. `npm run build` puts it in dist/phone/ (5.6 MB), and the panel of the site loads it when the learner opens it. docs/STEPS.md has the plan, "The phone version".

| File | What it is |
| - | - |
| engine/lean.wasm, lean.js | Lua 5.2 with luautf8, compiled with emscripten 3.1.6. A rebuild is not needed |
| engine/main.c, lua52-source.tgz | Its source. Lua 5.2 is the copy of pob-web, which keeps `goto` |
| engine/shim52.lua | What PoB needs from LuaJIT, in Lua 5.2 |
| engine/pack.py | `pack.py site` makes public/phone/ and src/made/phone.json. `pack.py check FILE.tar` makes the files for check.mjs |
| engine/files-pob-opened.txt | The files that PoB opened in the test. pack.py reads it |
| engine.mjs | The worker of the panel with no browser, for tests |
| check.mjs, known.json | Every run of marking/ in this engine, and the runs with a known difference |
| pack.mjs | Opens the 33 builds of the course in the pack that the site serves. It finds a file that pack.py left out |
| tab.mjs, tabs/ | The test of one tab: its bridge file on three builds |
| places.mjs | Where "Show me" goes at each step of a lesson, with no browser: `node tools/phone/places.mjs 1.5 4.9` |
| walk.mjs | Lessons with the panel in a browser, at 390 by 844 with touch. `PHONE=1 npm run walk` starts it |
| sample/index.html | The first test page. It is the approved look, and it does not run any more |

The code of the panel is in src/phone/: worker.js, bridge/ (Lua, one file for each tab), tabs/, controls/ and parts.tsx.

## Commands
- `bash tools/setup.sh` first, then `python3 tools/phone/engine/pack.py site`. It must print PHONE PACK READY.
- `node tools/phone/check.mjs`: all runs. It must print PHONE ENGINE READY. The first time takes about an hour with PARTS=3, and it keeps each result. `node tools/phone/check.mjs 2` runs two shards of 60, as tools/ci/check.sh does.
- `node tools/phone/pack.mjs`: about a minute. It must print PACK READY. `few` takes every fourth build, as tools/ci/check.sh does.
- `node tools/phone/tab.mjs calcs`: the test of one tab, about 40 seconds. It must print TAB READY.
- `npm run build`, then `PHONE=1 npm run walk -- 1.5`: the lesson with the panel, in both themes, about two minutes. It must print WALK READY. `FAST=1` leaves out the scroll test, `PLACES=1` prints where each "Show me" goes, `LANES=4` walks four lessons at the same time, and `SHOTS=folder` saves pictures.

## What the check showed
- 3,537 runs of the course: 3,531 give the same numbers as marking/, and none stops with an error. The other six are in lessons 1.7, 6.1 and 6.2. Two routes to a tree point cost the same there, and this engine takes the other one. Step 33 repairs it.

## Licences
Path of Building Community, pob-web, Lua and luautf8 are under the MIT licence. Their texts are in licences/, and pack.py puts them beside the engine on the site.
