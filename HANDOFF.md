# Handoff

## Learn now
1. Lesson 0.0, "How a lesson works": https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/0.0 (about 5 minutes)
2. The starter lesson, "Choose the core": https://cameronsinclairplp-del.github.io/Art-Of-Building/starter/choose-the-core.html (about 10 minutes)
3. Case study 1, Penance Brand: https://cameronsinclairplp-del.github.io/Art-Of-Building/cases/case-01.html (about 35 minutes)
4. The starter deck, 40 cards, the day after: "Copy for Quizlet" on https://cameronsinclairplp-del.github.io/Art-Of-Building/#/decks
Press "Mark as done" on Home for what is already finished.

## Next session
Step 4: the look and the gold lessons.
- Model: Fable 5.2
- Effort: High
- Ultracode: off
- Runs on: Cloud, environment "Art of Building"
- Permission mode: Auto
- Paste: `Do the next step in HANDOFF.md.`

## Where the step is
Step 4 has started. Item 1, the design, is in: the diagram with controls, two columns for a question, the screen count. Item 2 is next: lessons 4.9, 3.2, 1.5, 9.1 and 11.1, in this order. Then item 3, docs/PATTERNS.md.

## Done
- The plan: the spec, the steps, the glossary, five decisions in docs/adr/.
- The PoB engine: setup takes about 30 seconds, and the first check passes.
- The pipeline: a push to main or to a claude/ branch is checked on GitHub, and then published. Both ways were tested on 23/12/2026. GitHub Pages is on, the first version is live, and live.sh printed LIVE.
- A cold start: a fresh clone, a fresh engine (26 seconds) and the parts of the site all work.
- Three pages in public/: the starter lesson, the starter deck and case study 1.
- Three start builds in builds/source/, with account IDs removed.
- Ten case builds in builds/cases/, checked in the engine. tools/cases/case-01.lua works out the answers of case study 1.

- Step 1, the base: the site, the lesson file, the check and lesson 0.0. The first page of the site is replaced.
- Step 2, the practice builds: 14 builds in builds/practice/, their table in builds/README.md, the three repairs in marking/repairs.md, and the map of the PoB code in docs/pob-map/.
- Step 3, the teaching plan: docs/plan/topic-01.md to topic-14.md hold 102 lessons, and docs/plan/cases.md holds case studies 2 to 10. Each of the 72 options has a lesson. docs/plan/README.md says how to read the plan, and what the builders must add to the engine.

## How the plan works
- Read docs/plan/README.md first, then the topic file of your lesson. A lesson there has at most 200 words. It gives the inputs, not the lesson text.
- The numbers in the plan come from the engine on 23/12/2026. They show that an input works. Work out every number again when you build the lesson.
- The tests of step 3 are not in the repo. The plan names the build and the change of each test, so a builder can run it again.
- The plan needs changes that tools/engine/answers.lua does not have yet. The list is in docs/plan/README.md. Add a change in the step that first needs it.
- Step 3 checked four things with a script outside the repo: 102 lessons and nine case studies in the right form and length, a lesson for each option, no term before the lesson that defines it, and an outcome question at the end of each topic.

## How the base works
- content/0.0.json is the pattern. content/lesson.schema.json holds the form. content/course.json holds the 102 titles, and content/options.json the 72 Configuration options.
- A question holds its runs: a build and a list of changes. tools/engine/answers.lua lists the changes: main, gemLevel, gemQuality, gemOff, gemOn, swapGem, level, config, equip, takeOff, click. "click" takes or drops a point on the tree. equip, takeOff and click were tried on the level 36 build, and they work.
- Text takes its numbers from the runs, such as {base.hitDps}. shared/numbers.js has the rules. The check stops a number that is typed by hand, unless "facts" names its source.
- npm run check breaks eight copies of lesson 0.0 each time, and it must stop all of them.
- npm run walk does a lesson in a browser, in light and in dark. With SITE= it does the same on the live site.
- src/made/ and dist/ are made by the build. Do not write in them.

## How the practice builds work
- tools/builds/defs.lua holds each build: gems, items, ticks, the cause of each tick, purpose, cost level and one good choice. tools/builds/trees.lua holds the trees. `bash tools/builds/make.sh` makes everything again in about 20 seconds.
- An item stops the script when a modifier cannot exist on it at that item level. Each item gets the sockets for its gems.
- tools/builds/check.lua compares each code with builds/practice/numbers.lua in a new engine. It also stops custom modifiers, account and character IDs, a tick without a cause, too many points, and too much reservation.
- tools/builds/grow.lua looks for a better tree: `BUILD=level-92 ROUNDS=20 bash tools/engine/run.sh tools/builds/grow.lua`. It takes minutes. trees.py puts the result in trees.lua.
- The repair builds are level-92 with one change, so a change to level-92 changes them too.
- `bash tools/engine/run.sh tools/engine/one-hit.lua` writes docs/pob-map/one-hit.md again. It stops when its result is not the Hit DPS of PoB.

## Needs Opus High
Nothing.

## Choices made inside a step
- 23/12/2026, plan review: the page checks numbers and choices, and Claude marks reasons (ADR 0001). A warm-up opens each lesson. The next lesson is always open. The learner report carries his notes into the next session. The check stops only the words listed at the end of GLOSSARY.md, because "tick" and "cast" have a second use.
- 23/12/2026, step 1: lesson 0.0 has topic 0, "Start here", with the colour of topic 1, so it is not in the deck text of topic 1. "Continue" goes: the starter lesson, lesson 0.0, part 1, case study 1, then the rest.
- 23/12/2026, step 1: the Sources page is live too, because lesson 0.0 has sources. Topic checks and Exams come with their content.
- 23/12/2026, step 1: the check also stops a lesson when an earlier screen shows the answer of question 1 or 2.
- 23/12/2026, step 1: tools/ci/check.sh now runs the case builds and the install at the same time. It checks the same things.
- 23/12/2026, step 2: level 97 starts from builds/source/guide-uber.xml, so it uses Chaos Inoculation. The low life and Chaos Inoculation versions are at level 92, so he can compare them with the life version at one level.
- 23/12/2026, step 2: the Effect of Shock is worked out from the average critical strike and the formula of the game. It is not typed.
- 23/12/2026, step 2: Convergence is on in the level 92 and 97 builds. It is on for only a part of a fight, so their Hit DPS is the best moment. builds/README.md says this.
- 23/12/2026, step 2: the prices of the unique items are in tools/builds/prices.lua, from poe.ninja on that day. Rare items have no list, so the cost level is a judgement. Exam 1 has the mark "under 20 divine": price the rare items before that exam.
- 23/12/2026, step 2: tools/ci/check.sh also runs tools/builds/check.sh.
- 23/12/2026, step 3: a plan entry has fixed lines, and docs/plan/README.md names them. "Terms" lists the words that the lesson defines, so a script can check the order.
- 23/12/2026, step 3: lessons 2.4 and 3.5 are the learner's own tested choices, because the practice builds use normal Lightning Tendrils and no build holds Marylene's Fallacy.
- 23/12/2026, step 3: one option has one home. Skill Physical Damage and Fortified are in 5.4, Stance in 5.5, Wrath Aura in 13.2 with case build 9, and the boss options in topic 12.
- 23/12/2026, step 3: topic 6 uses Militant Faith of level-97 and Brutal Restraint of case build 2. Topic 7 uses the five builds of the course character as level stages, and builds/source/guide-starter.xml for the tree sets.
- 23/12/2026, step 3: lesson 8.3 reads stat weights the way PoB makes them. Lesson 9.1 uses the swap from Copper Coil to Berek's Grip on level-70. In lesson 9.8, step 3 of the Mageblood plan is the learner's task.
- 23/12/2026, step 3: topic 10 covers all 16 method groups of Craft of Exile. Modifier weights are engine numbers. Odds, craft costs and trade prices are read from the tools when the lesson is built.
- 23/12/2026, step 3: topic 12 reads "Hits before death" in Calcs, and uses the ten boss skill presets of PoB in their Pinnacle and Uber forms.
- 23/12/2026, step 3: topic 13 uses the four checks as the starter lesson defines them. Lesson 13.6 compares what the notables give in percent, because the arc build has level 80 and other items.
- 23/12/2026, step 3: topic 14 uses the arc build for a new skill, the item forms of PoB for a patch change, and the marks of exam 2 in lessons 14.3 and 14.4.
- 23/12/2026, step 3: each case study has five damage questions, then five defence questions. Questions 5 and 10 are the written answers. A question needs only lessons that he has done by then.
