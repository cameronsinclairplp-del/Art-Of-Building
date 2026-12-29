# The phone engine

Path of Building in a web page, with no program and no server. These files come from a test on 29/12/2026. Steps 30 to 36 in docs/STEPS.md build the phone version from them. Nothing here is on the site yet, and tools/ci/check.sh does not run it.

| File | What it is |
| - | - |
| engine/lean.wasm, lean.js | Lua 5.2 with luautf8, compiled with emscripten 3.1.6. A rebuild is not needed |
| engine/main.c, lua52-source.tgz | Its source. Lua 5.2 is the copy of pob-web, which keeps `goto` |
| engine/shim52.lua | What PoB needs from LuaJIT, in Lua 5.2 |
| engine/pack.py | Makes the source pack of PoB, and the sample page, in a folder |
| engine/files-pob-opened.txt | The files that PoB opened in the test. pack.py reads it |
| engine/jobs.mjs, wasmjobs.mjs, compare.mjs | Run tools/engine/answers.lua in WebAssembly and compare with marking/ |
| sample/index.html, worker.js, bridge.lua | Lesson 1.5 with the phone panel: side bar, Calcs, Configuration, Skills, Items |
| sample/harness.mjs, calcs.mjs, ui.mjs | Its tests. ui.mjs needs the package jsdom, which this repo does not have |

## Try it
1. `bash tools/setup.sh`
2. `python3 tools/phone/engine/pack.py /tmp/phone` prints PHONE PACK READY.
3. `cd /tmp/phone/page && python3 -m http.server 8000` serves the sample.
4. `cd /tmp/phone`, then `node REPO/tools/phone/engine/jobs.mjs`, then `node REPO/tools/phone/engine/wasmjobs.mjs 7 60` for one part of 60, then `node REPO/tools/phone/engine/compare.mjs '^out[0-9]+[.]json$'`. One part takes about 45 seconds and 1 GB of memory.

## What the test showed
- 3,537 runs of the course: 3,531 give the same numbers as marking/, and none stops with an error. The other six are in lessons 1.7, 6.1 and 6.2. Two routes to a tree point cost the same there, and this engine takes the other one. Step 33 repairs it.
- 250 boxes of Calcs open on each of two builds, with no error.
- The sample ran well on an iPhone, with an earlier Calcs tab. The learner liked the new Calcs with tiles and a back button, and asked for the same look in every tab. ui.mjs opens all 254 numbers of Calcs and uses every tab. It has no screen, so it cannot see a layout fault or test scrolling.

## Licences
Path of Building Community, pob-web, Lua and luautf8 are under the MIT licence. Their texts are in licences/. The site must carry them too when it serves this engine.
