# Handoff

## Learn now
1. The starter lesson, "Choose the core": https://cameronsinclairplp-del.github.io/Art-Of-Building/starter/choose-the-core.html (about 10 minutes)
2. Case study 1, Penance Brand: https://cameronsinclairplp-del.github.io/Art-Of-Building/cases/case-01.html (about 35 minutes)
3. The starter deck, 40 cards, the day after: "Copy for Quizlet" on https://cameronsinclairplp-del.github.io/Art-Of-Building/

## Next session
Step 1: the base.
- Model: Opus 5.6
- Effort: Medium
- Ultracode: off
- Runs on: Cloud, environment "Art of Building"
- Permission mode: Auto
- Paste: `Do the next step in HANDOFF.md.`

## Where the step is
Step 1. Items 1 and 2 are done. Next: item 3, the lesson player.

## Done
- The plan: the spec, the steps, the glossary, five decisions in docs/adr/.
- The PoB engine: setup takes about 30 seconds, and the first check passes.
- The pipeline: a push to main or to a claude/ branch is checked on GitHub, and then published. Both ways were tested on 23/12/2026. GitHub Pages is on, the first version is live, and live.sh printed LIVE.
- A cold start: a fresh clone, a fresh engine (26 seconds) and the parts of the site all work.
- Three pages in public/: the starter lesson, the starter deck and case study 1.
- Three start builds in builds/source/, with account IDs removed.
- Ten case builds in builds/cases/, checked in the engine. tools/cases/case-01.lua works out the answers of case study 1.

## Needs Opus High
Nothing.

## Choices made inside a step
- 23/12/2026, plan review: the page checks numbers and choices, and Claude marks reasons (ADR 0001). A warm-up opens each lesson. The next lesson is always open. The learner report carries his notes into the next session. The check stops only the words listed at the end of GLOSSARY.md, because "tick" and "cast" have a second use.
