# Art of Building

An interactive course that teaches Path of Exile 1 through Path of Building (PoB).
Read this file, then HANDOFF.md, then only the parts of docs/SPEC.md that your step names.

## One step in each session
1. HANDOFF.md names the next step. docs/STEPS.md has its settings, its work and its finish line.
2. Compare your model with the step. If it is a different model, stop and say which one to choose. Change nothing.
3. Do that step only. Do the work in this session. Start no workflow and no subagent, except in step 19.
4. Commit and push after each lesson, so that a stopped session loses nothing.
5. At the finish line, update HANDOFF.md, push, and end with its "Next session" block.

When the user asks for a repair instead of the next step, any model may do it. Make that repair only, run the check, commit and push. Leave the "Next session" block as it was.

## Rules that keep the course right
- Every number comes from the engine. Never write one from memory.
- One lesson is one file in content/. A commit changes one lesson.
- Copy the gold lesson for the type. docs/PATTERNS.md names it.
- When the same check fails twice for the same reason, stop work on that lesson. Move it to content/held/, write the problem under "Needs Opus High" in HANDOFF.md, and start the next lesson.
- Change a check only when the check is wrong, and say so in HANDOFF.md. Never weaken a check to pass a lesson.
- Words come from GLOSSARY.md. The language rules are in docs/SPEC.md.
- The repo is public. Leave out names, account IDs and personal details.

## Commands
- `bash tools/setup.sh`: prepares the PoB engine, about 30 seconds in a new cloud session
- `bash tools/engine/run.sh tools/engine/first-check.lua`: must print ENGINE READY
- `bash tools/engine/run.sh tools/engine/check-cases.lua`: must print CASES READY (the ten case builds)
- `npm run answers`: works out every answer again (made in step 1)
- `npm run check`: the gate for every lesson (made in step 1)
- `npm run dev`, `npm run build`
