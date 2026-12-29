# Art of Building

An interactive course that teaches Path of Exile 1 through Path of Building (PoB).
Read this file, then HANDOFF.md, then "In every step" and your own step in docs/STEPS.md, then only the parts of docs/SPEC.md that your step names.

## One step in each session
1. Run `git fetch origin '+refs/heads/*:refs/remotes/origin/*'`, then `git branch -r --no-merged origin/main`. If a claude/ branch holds work that main does not have, merge it into your branch first.
2. HANDOFF.md names the next step, and where that step is. docs/STEPS.md has its settings, its work and its finish line.
3. Compare your model with the step. If it is a different model, stop and say which one to choose. Change nothing.
4. Do that step only. Do the work in this session. Start no workflow and no subagent, except in steps 19, 28, 30 to 36 and W1 to W6. Steps 30 to 36 can follow each other in one session, and so can steps W1 to W6: "The phone version" and "The causes of the SSF section" in docs/STEPS.md say how.
5. Commit and push after each numbered item and each lesson, and write its number under "Where the step is". A stopped session then loses nothing.
6. Push to main or to your own claude/ branch. GitHub brings the work into main, checks it and publishes it. Open no pull request.
7. At the finish line, update HANDOFF.md, push, and run `bash tools/ci/live.sh`. End with the short message that "In every step" describes: what is done, then the "Next session" block. Do not wait for the learner's test or approval.

When the user asks for a repair instead of the next step, any model may do it. Make that repair only, run the check, commit and push. Leave the "Next session" block as it was.

## Rules that keep the course right
- Every number comes from the engine. Never write one from memory.
- One lesson is one file in content/, and one case study is one file in content/cases/. A commit changes one of them.
- Copy the gold lesson for the type. docs/PATTERNS.md names it.
- When the same check fails twice for the same reason, stop work on that lesson. Move it to content/held/, write the problem under "Needs Opus High" in HANDOFF.md, and start the next lesson.
- Change a check only when the check is wrong, and say so in HANDOFF.md. Never weaken a check to pass a lesson.
- Words come from GLOSSARY.md. The language rules are in docs/SPEC.md.
- The repo is public. Leave out names, account IDs, personal details and learner reports.
- Do not change .github/workflows/site.yml. Change tools/ci/check.sh.

## Commands
- `bash tools/setup.sh`: prepares the PoB engine, about 30 seconds in a new cloud session
- `bash tools/engine/run.sh tools/engine/first-check.lua`: must print ENGINE READY
- `bash tools/engine/run.sh tools/engine/check-cases.lua`: must print CASES READY (the ten case builds)
- `bash tools/builds/make.sh`: makes the 14 practice builds, their numbers and builds/README.md again, from tools/builds/defs.lua
- `bash tools/builds/check.sh`: loads the 14 codes and the nine SSF stage codes in new engines. It must print STAGES READY and BUILDS READY
- `bash tools/ssf/make.sh`: makes the nine SSF stage builds, their numbers and the SSF part of builds/README.md again, from tools/ssf/defs.lua. It must print STAGES READY
- `bash tools/engine/run.sh tools/builds/exam.lua`: proves the reference build of exam 1. It must print EXAM READY. `WRITE=1` makes it again
- `bash tools/builds/mark.sh 1 code.txt`: reads the marks of exam 1 or 2 from a build code. docs/EXAMS.md says how to mark
- `bash tools/engine/run.sh tools/engine/one-hit.lua`: writes docs/pob-map/one-hit.md. It must print ONE HIT READY
- `bash tools/ssf/prove.sh`: the three proofs of the SSF section (docs/SSF.md). It must print SSF PROOF READY
- `bash tools/ci/check.sh`: the same check that GitHub runs. It must print READY TO PUBLISH
- `bash tools/ci/live.sh`: waits for the live site, 30 minutes at most. It must print LIVE
- `npm run answers`: works out every answer in the engine, and writes marking/ and docs/config-coverage.md
- `npm run check`: the gate for every lesson. It must print LESSONS READY
- `npm run build`, then `npm run walk -- 0.0 C1`: does lessons and case studies in a browser as the learner, and `T1` does the check of topic 1. It must print WALK READY. `SHOTS=folder` saves pictures
- `PHONE=1 npm run walk -- 1.5`: does lessons with the phone panel, at 390 by 844 with touch (every lesson of src/phone/ready.json without a name). It must print WALK READY. `PLACES=1` prints where each "Show me" goes, `FAST=1` leaves out the scroll test
- `node tools/phone/check.mjs`: every run of marking/ in the phone engine. It must print PHONE ENGINE READY. It keeps each result, so only the first time is long
- `node tools/phone/tab.mjs calcs`: the test of one tab of the phone panel. It must print TAB READY
- `node tools/phone/places.mjs 1.5 4.9`: prints where "Show me" goes at each step of these lessons, with no browser, about 20 seconds for each one
- `npm run dev`, `npm run build`
