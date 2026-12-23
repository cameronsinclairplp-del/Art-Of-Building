# Handoff

## Learn now
1. Lesson 0.0, "How a lesson works": https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/0.0 (about 5 minutes)
2. The starter lesson, "Choose the core": https://cameronsinclairplp-del.github.io/Art-Of-Building/starter/choose-the-core.html (about 10 minutes)
3. Case study 1, Penance Brand: https://cameronsinclairplp-del.github.io/Art-Of-Building/cases/case-01.html (about 35 minutes)
4. The starter deck, 40 cards, the day after: "Copy for Quizlet" on https://cameronsinclairplp-del.github.io/Art-Of-Building/#/decks
Press "Mark as done" on Home for what is already finished.

## Next session
Step 2: the 14 practice builds.
- Model: Opus 5.6
- Effort: High
- Ultracode: off
- Runs on: Cloud, environment "Art of Building"
- Permission mode: Auto
- Paste: `Do the next step in HANDOFF.md.`

## Where the step is
Step 2: items 1, 2 and 3 are finished and pushed. Item 4, the map of the PoB code, is next.

## Done
- The plan: the spec, the steps, the glossary, five decisions in docs/adr/.
- The PoB engine: setup takes about 30 seconds, and the first check passes.
- The pipeline: a push to main or to a claude/ branch is checked on GitHub, and then published. Both ways were tested on 23/12/2026. GitHub Pages is on, the first version is live, and live.sh printed LIVE.
- A cold start: a fresh clone, a fresh engine (26 seconds) and the parts of the site all work.
- Three pages in public/: the starter lesson, the starter deck and case study 1.
- Three start builds in builds/source/, with account IDs removed.
- Ten case builds in builds/cases/, checked in the engine. tools/cases/case-01.lua works out the answers of case study 1.

- Step 1, the base: the site, the lesson file, the check and lesson 0.0. The first page of the site is replaced.

## How the base works
- content/0.0.json is the pattern. content/lesson.schema.json holds the form. content/course.json holds the 102 titles, and content/options.json the 72 Configuration options.
- A question holds its runs: a build and a list of changes. tools/engine/answers.lua lists the changes: main, gemLevel, gemQuality, gemOff, gemOn, swapGem, level, config, equip, takeOff, click. "click" takes or drops a point on the tree. equip, takeOff and click were tried on the level 36 build, and they work.
- Text takes its numbers from the runs, such as {base.hitDps}. shared/numbers.js has the rules. The check stops a number that is typed by hand, unless "facts" names its source.
- npm run check breaks eight copies of lesson 0.0 each time, and it must stop all of them.
- npm run walk does a lesson in a browser, in light and in dark. With SITE= it does the same on the live site.
- src/made/ and dist/ are made by the build. Do not write in them.

## Needs Opus High
Nothing.

## Choices made inside a step
- 23/12/2026, plan review: the page checks numbers and choices, and Claude marks reasons (ADR 0001). A warm-up opens each lesson. The next lesson is always open. The learner report carries his notes into the next session. The check stops only the words listed at the end of GLOSSARY.md, because "tick" and "cast" have a second use.
- 23/12/2026, step 1: lesson 0.0 has topic 0, "Start here", with the colour of topic 1, so it is not in the deck text of topic 1. "Continue" goes: the starter lesson, lesson 0.0, part 1, case study 1, then the rest.
- 23/12/2026, step 1: the Sources page is live too, because lesson 0.0 has sources. Topic checks and Exams come with their content.
- 23/12/2026, step 1: the check also stops a lesson when an earlier screen shows the answer of question 1 or 2.
- 23/12/2026, step 1: tools/ci/check.sh now runs the case builds and the install at the same time. It checks the same things.
