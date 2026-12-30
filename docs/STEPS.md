# Steps

Steps 1 to 20 made the course, steps 21 to 29 the SSF section. Steps 30 to 36, the phone version, are at the end of this file.
Steps W1 to W6 give every diagram of the SSF section its cause. They stand after the phone version in this file, and they run before step 32.

20 sessions. Each session does one step, then stops. Fable makes the decisions that every lesson copies. Opus builds. Sonnet does repeat work and testing.
Effort stays at Medium or High. Extra and Max use far more and are not needed, because scripts check the numbers.
Ultracode stays off in every step.

**Run-through, from 24/12/2026.** The learner wants the course finished. Steps 8 to 20 run one after the other, one session for each. No step waits for his test, his approval or a learner report. Ask him nothing. Make the choice yourself and write it in HANDOFF.md under "Choices made inside a step".

| Step | Work | Model | Effort | Ultracode |
| - | - | - | - | - |
| 1 | The base: site, lesson format, checks, deploy | Opus 5.6 | Medium | off |
| 2 | The 14 practice builds | Opus 5.6 | High | off |
| 3 | The teaching plan for all 102 lessons | Fable 5.2 | High | off |
| 4 | The look, and 5 gold lessons | Fable 5.2 | High | off |
| 5 | The other 9 lessons of part 1, and case study 1 | Opus 5.6 | Medium | off |
| 6 | Changes from the learner's test | Fable 5.2 | Medium | off |
| 7 | 1.8 and topic 2 (7 lessons), case 2 | Opus 5.6 | Medium | off |
| 8 | Topic 3: 3.5 to 3.12 (8), case 3 | Opus 5.6 | Medium | off |
| 9 | Topic 4: 4.1 to 4.8 and 4.10 to 4.12 (11), case 4 | Opus 5.6 | High | off |
| 10 | Topic 5 (9), case 5 | Opus 5.6 | Medium | off |
| 11 | Topic 6 (9), case 6 | Opus 5.6 | Medium | off |
| 12 | Topics 7 and 8 (8), case 7 | Opus 5.6 | Medium | off |
| 13 | Topic 9: 9.2 to 9.8 (7), case 8 | Opus 5.6 | High | off |
| 14 | Topic 10 (8), case 9 | Opus 5.6 | Medium | off |
| 15 | Topic 11: 11.2 to 11.8 (7), case 10 | Opus 5.6 | Medium | off |
| 16 | Topics 12 and 13 (10) | Opus 5.6 | High | off |
| 17 | Topic 14, and both exams (4) | Opus 5.6 | High | off |
| 18 | Missing Quizlet decks, gaps in the tables | Sonnet 5.6 | Medium | off |
| 19 | 14 test learners, one for each topic | Sonnet 5.6 | Medium | off |
| 20 | Repair what they found | Opus 5.6 | High | off |

If the Fable limit stops step 3, 4 or 6: wait for the reset, or finish the step with Opus 5.6 at High. Work that is already pushed stays.

## In every step
- Push after each numbered item and each lesson, and write its number in HANDOFF.md. The next session starts there.
- Run "bash tools/ci/check.sh" before a push. GitHub runs the same check and then publishes. After the last push of the step, run "bash tools/ci/live.sh". It must print LIVE.
- Do not change .github/workflows/site.yml. Change tools/ci/check.sh.
- When a learner report comes with the first message, read it first. Repair what it names in live lessons, five repairs at most. In the topics where he missed the most, add help. Never save the report in the repo.
- In HANDOFF.md, keep "Learn now" and "Next session" up to date.
- Keep the last message short, five lines at most before the settings. Line 1: which step is done and live. Line 2: what is held or broken, only if something is. Then the "Next session" block: step, model, effort, Ultracode, environment, permission mode and the line to paste. Give him no lessons to do and no report to read.

## Step 1. The base
Read in SPEC.md: language, lesson_format, marking, engine, sources_and_pictures, design, repo, done_when.
Already built and tested: the PoB engine, the workflow, tools/ci/check.sh, tools/ci/live.sh, and three pages in public/. The live site shows tools/ci/first-page.html until package.json has both scripts, "check" and "build".
1. Run the setup and the first check. Install the site's parts. These were tried together on 23/12/2026, and they build and run at /Art-Of-Building/: react and react-dom 19, vite 8, @vitejs/plugin-react, typescript, @astryxdesign/core, cli and theme-neutral at 0.7.33, @stylexjs/stylex 0.19, @fontsource-variable/inter. Run "npx astryx init --to skills". Without "--to skills" it adds a long block to CLAUDE.md.
2. Set the lesson file: one JSON file for each lesson in content/, with a schema. It holds the screens, the five questions, and the lists of terms, sources and Configuration options. A question holds its build and its change as inputs. A number or choice question has two versions. "npm run answers" works out the answers in the engine and writes marking/.
3. Build the lesson player: the warm-up, screens 1 to 11, the page check, "Copy answers for Claude", the code box, and the "I'm stuck" box.
4. Build Home, Decks, Case studies (a link to public/cases/case-01.html), My build guide and Glossary. Home has "Continue", "Mark as done", the button for unmarked lessons, the learner report and the backup.
5. Write lesson 0.0, "How a lesson works", about 5 minutes. It uses the level 36 build in builds/source/. Its questions are very easy, because its job is to teach the buttons. It uses no question from lesson 4.9.
6. Write "npm run check" and "npm run build". Commit package-lock.json. The build writes dist/, and topics/1.txt to topics/14.txt inside it: the text of the live lessons of each topic, for the deck chat. Delete tools/ci/first-page.html.
7. Break a copy of lesson 0.0 on purpose: a wrong number, a missing question, a stopped word. Prove that the check stops each one.
Finish line: live.sh prints LIVE, and lesson 0.0 works on the live site from the first screen to the last. Its number questions are checked at once, both "I'm stuck" buttons work, a score code saves, the learner report copies, and the three broken copies were stopped. The old addresses of the starter lesson, the deck and case study 1 still work.

## Step 2. The practice builds
Read: course_character, exams, engine.
1. Make 14 builds with scripts in tools/builds/: levels 1, 36, 70, 92 and 97; low life; Chaos Inoculation; three to repair; Ethereal Knives, Penance Brand, Righteous Fire and Arc.
2. Give each build a row in builds/README.md: what it is for, its eight numbers, its cost level, and the cause of every Configuration tick.
3. Give each broken build one main fault. Write the fault and its repair in marking/, not in builds/.
4. Map the PoB code with /map-folder: src/Modules and src/Classes only. Save the map in docs/pob-map/. Step 3 uses it.
Finish line: a fresh engine loads all 14 codes and shows the numbers in the table. No build has a custom modifier. docs/pob-map/ shows how PoB works out one hit.

## Step 3. The teaching plan
Read: all of SPEC.md, GLOSSARY.md, builds/README.md, builds/cases/README.md. Write no code and no finished lesson text.
Write docs/plan/topic-01.md to topic-14.md. For each lesson, at most 200 words:
the idea sentence; what he must know first; what the diagram shows and what he can move; the build and numbers for the worked example; the five questions as inputs, with the reason each one is worth asking; the "In your game" rule; the sources; the Configuration options it teaches.
Then write docs/plan/cases.md: case studies 2 to 10, at most 150 words each. Run worth.lua and ticks.lua on the build. List its ten questions as inputs, its build map, and the lessons that each question needs.
Finish line: 102 lessons and nine case studies are planned. Each of the 72 options has a lesson. No lesson uses a term before the lesson that defines it, in the order that the learner does them: part 1 comes first. The last question of each topic tests its outcome.

## Step 4. The look and the gold lessons
Read: language, lesson_format, design, sources_and_pictures, examples, and the plan for the five lessons.
1. Finish the design of the site.
2. Finish five lessons, one of each type: 1.5 (PoB), 3.2 (damage), 4.9 (gems), 9.1 (trade-offs), 11.1 (craft).
3. Write docs/PATTERNS.md, two pages at most. For each type: which gold lesson to copy, how the screens divide the idea, how the diagram works, and one good and one bad example of a question.
Finish line: the five lessons are live, and PATTERNS.md is enough for another model to write lesson six. Stop here. The learner does lesson 1.5 and looks at the other four. Step 5 starts when he says that the look is right.

## Step 5. The rest of part 1
Lessons 1.1, 1.2, 1.3, 1.4, 1.6, 1.7, 3.1, 3.3 and 3.4. Follow "Lessons" below. Then move the starter lesson and case study 1 from public/ into the site. Set the case study file: one JSON file in content/cases/, with choice and number questions, a build map and two written answers. Their content is finished, so change only their look. Keep his saved answers: the browser key is case-1-penance-brand. Leave a page at each old address that opens the new one.
Finish line: 14 lessons, the starter lesson and case study 1 are live in the site. Stop here. The learner tests part 1.

## Step 6. Changes from the test
Input: the learner report, pasted under the first message.
Change the gold lessons first, then PATTERNS.md, then the plan where the note applies to later lessons, then the rest of part 1.
Finish line: the learner says that part 1 is right.

## Steps 7 to 17. Lessons
For each lesson, in order:
1. Read its plan and the gold lesson for its type.
2. Write the lesson file. Run "npm run answers", then "npm run check".
3. Do the lesson yourself, from the screens only. Change what is not clear.
4. Commit that one lesson and push it. It is live a few minutes later.
After the last lesson of a topic, add its topic check. Then make the case study of that step from docs/plan/cases.md. Commit it like a lesson.
Step 17 also makes both exam pages and the reference build for exam 1.
Finish line: every lesson and case study in the step is live or in content/held/ with its problem written in HANDOFF.md.

## Step 18. Missing decks and gaps
The learner makes decks in a separate chat as topics go live. For each topic without a file in public/decks/, follow docs/DECK-PROMPT.md and save the deck there. Then read docs/config-coverage.md, the Glossary page and the Sources page, which the build makes from the lesson files. Repair each gap in the lesson file.
Finish line: the check passes, 14 topics have a deck, and all 72 options have a lesson in the table.

## Step 19. Test learners
Ultracode stays off. Start 14 agents yourself, one for each topic, and no more. Run three at a time at most. Save each part of the report and push it when its agent is done, so that a stopped session loses nothing.
Each agent does every lesson in its topic from the screens alone, works out the answers in the engine, and compares them with the key. Each case study goes to the agent of the topic that it follows (SPEC.md, case_studies). The agent of topic 1 does case study 1. It writes what was wrong, unclear or too hard in docs/test-report.md. It changes no lesson.
Finish line: the report covers 102 lessons and ten case studies.

## Step 20. Repair
Work through docs/test-report.md and content/held/, worst problem first. One commit for each repair.
A problem that you cannot repair in three tries does not stop the step. Leave the last good version live and list it under "Still open" in HANDOFF.md.
Finish line: all 102 lessons, ten case studies, 14 topic checks and both exams are live, and every report line is closed or under "Still open". Then change "Next session" in HANDOFF.md to: "The course is finished. To change something, start a session on Opus 5.6 at Medium and say what is wrong." End with one message: the course is finished, the link, and what is still open.

## The SSF section: steps 21 to 29

Ten more sessions build the SSF section. docs/SSF.md is its spec, and docs/plan/ssf-README.md opens its plan. "In every step" above holds for each of them.
**Run-through.** The learner chose it again on 26/12/2026: no step waits for his test or his approval. Make the choice yourself and write it in HANDOFF.md.

| Step | Work | Model | Effort | Ultracode |
| - | - | - | - | - |
| 21 | The base of the section: engine readings, checks, the section in the site | Opus 5.6 | High | off |
| 22 | The nine stage builds | Opus 5.6 | High | off |
| 23 | The plan with tested numbers, and 2 gold lessons | Fable 5.2 | High | off |
| 24 | Topic S1 (5), and S2.1, S2.3, S2.4 (3) | Opus 5.6 | Medium | off |
| 25 | S2.5 to S2.7 (3), topic S3 (7), case SC1 | Opus 5.6 | Medium | off |
| 26 | Topic S4: S4.1, S4.3 to S4.8 (7), case SC2 | Opus 5.6 | Medium | off |
| 26b | The section stands alone: topic S0 (6), and words that show their meaning | Opus 5.6 | High | off |
| 27 | Topic S5 (6), case SC3, the 6 decks | Opus 5.6 | High | off |
| 28 | 6 test learners, one for each topic, each one cold | Sonnet 5.6 | Medium | off |
| 29 | Repair what they found | Opus 5.6 | High | off |

If the Fable limit stops step 23: wait for the reset, or finish the step with Opus 5.6 at High. Work that is already pushed stays.
Before step 25, a Cowork session with the learner's own Chrome must save the three case builds in builds/ssf-cases/. If they are not there, step 25 does its lessons, leaves SC1 out and writes that in HANDOFF.md. Steps 26 and 27 do the same. A session of 27/12/2026 saved the three builds and made SC1 and SC2. Step 27 made SC3.
Step 26b came on 27/12/2026, after step 26: the learner wants to start the section with no lesson of topics 1 to 14 behind him (docs/adr/0011).

### Step 21. The base of the section
Read: all of docs/SSF.md, and in docs/SPEC.md: lesson_format, marking, engine, design.
1. Run `bash tools/ssf/prove.sh`. It must print SSF PROOF READY before you change anything.
2. Move the reading of tools/ssf/proof-read.lua into tools/engine/engine.lua as `minion`, and give it to answers.lua and shared/numbers.js. Keep prove.sh green.
3. Add the reading `odds`, as docs/plan/ssf-README.md says: Orb of Alteration from the formula, and a rare item from a simulation with a fixed seed. Compare a Chaos Orb result with Craft of Exile once, in a browser of the session, and write the day in HANDOFF.md. If the site does not open, say so there and go on.
4. Add the section to the site: the second list of topics in content/course.json, lesson files S1.1.json and so on, Home, the menu, topic checks, decks, the five topic colours, and "My SSF plan". The schema and `npm run check` must take a lesson of the section, and must stop a price, a trade link and "buy" in it.
5. Add the new course words to the Glossary page from GLOSSARY.md.
6. Add `bash tools/ssf/prove.sh` to tools/ci/check.sh.
7. Break a copy of a lesson with a price in it, and prove that the check stops it.
Finish line: tools/ci/check.sh prints READY TO PUBLISH with the proofs in it. The live site shows the SSF section with five topics and no lesson. Topics 1 to 14 work as before, and the walk passes for lesson 0.0 and case study 1.

### Step 22. The stage builds
Read: course_character and numbers_for_a_minion_build in docs/SSF.md, docs/adr/0007 and 0010, tools/builds/defs.lua, tools/ssf/proof-stage.lua.
1. Make nine builds in builds/ssf/ with scripts: ssf-12, ssf-24, ssf-36, ssf-48, ssf-60, ssf-70, ssf-80, ssf-92 and ssf-95. Take each tree and each gem set from builds/source/ssf-guide.xml, by its title. ssf-95 is builds/source/ssf-level95.xml with honest ticks.
2. Design the items of levels 12 to 80. Each one names its source and the level at which she can first have it. Keep life, resistance and attributes legal at each stage: 75% elemental resistance from level 36 with the penalty of that act, and enough of each attribute for every gem.
3. Give each build a row in builds/README.md: the eight numbers for a minion build, its skill, and the cause of every tick.
4. Run tools/engine/ticks.lua and worth.lua on each build. Write the options and their home lessons in docs/plan/ssf-README.md.
5. Add the builds to tools/builds/check.sh.
Finish line: a fresh engine loads the nine codes and shows the numbers of the table. Every item has a source, no build has a custom modifier, and the damage of all minions rises from each stage to the next.

### Step 23. The plan with tested numbers, and the gold lessons
Read: all of docs/SSF.md, docs/plan/ssf-README.md and ssf-1.md to ssf-5.md, docs/PATTERNS.md, builds/README.md.
1. Try every input of the 33 lessons in the engine on the stage builds. Write the number in place of each "(test)". Change an input that moves no number, or that shows an answer too early.
2. Read the poedb page of each "(confirm)" and write the fact, or change the lesson.
3. Finish two gold lessons: S2.2 (a stage and its first craft) and S4.2 (a craft with a bench line that needs an unlock).
4. Add the two forms to docs/PATTERNS.md under "The SSF section": how the screens divide the idea, how the diagram works, and one good and one bad question for each.
Finish line: no "(test)" and no "(confirm)" is left in the plan. The two gold lessons are live, and PATTERNS.md is enough for another model to write lesson S1.1.

### Step 26b. The section stands alone
Read docs/adr/0011, <stand_alone> in docs/SSF.md and docs/plan/ssf-0.md first. The decisions are made there. This step builds them.
1. The word button. On every lesson, case study and topic check of the site, a word of the Glossary that the page does not teach is a button at its first use on a screen. A click shows its meaning on the same screen, and a second click hides it. It works with the keyboard, in light and in dark. Some words are also everyday words: more, less, link, tab, tier, slot. Choose a rule for them, so that the buttons are no noise, and write the rule in docs/PATTERNS.md. `npm run walk` clicks one word in lesson S1.1 and reads its meaning.
2. Add "Elementalist" to "SSF section words" in GLOSSARY.md: she is the character of topics 1 to 14, and a question of the section uses her only as a different build.
3. `again`. A lesson file can list words of topics 1 to 14 under `again`. The gate stops a word there that no lesson defines, a word that also stands under `terms`, and a word that is not in the text. tools/site/check.mjs breaks one copy for each of the three. The text file of a topic lists these words with their Glossary meaning, so that the deck has them.
4. Topic S0 in the site: content/course.json, the two schemas, the types and the themes. "Continue" of the section starts at S0.1. Home and the page SSF say "New to Path of Building? Start with topic S0." in place of "Do part 1 of the course first."
5. Lessons S0.1 to S0.6 from docs/plan/ssf-0.md, one commit each. Try each "(test)" first.
6. The topic check of S0, with the five questions that the plan names.
7. Question 5 of lesson S2.2 asks for "the sceptre of lesson 11.1". Give the facts of that sceptre on the screen, so that the question needs no other lesson. Then search every live lesson and case study of the section for a number of a lesson of topics 1 to 14, in the texts and in the facts, and repair each one the same way. Lessons S2.4, S2.7, S4.4, S4.6 and S4.8 have such numbers.
8. docs/PATTERNS.md gets the forms of topic S0, `again` and the word button. HANDOFF.md, "Learn now": the SSF section starts at lesson S0.1 and needs no lesson of topics 1 to 14.
Finish line: topic S0 is live with six lessons and its check. The walk passes for S0.1, TS0 and the word button. No page of the section says "part 1 first". Topics 1 to 14 work as before.

### Steps 24 to 27. Lessons
Follow "Steps 7 to 17. Lessons" above. After the last lesson of a topic, add its topic check. Make the case study of the step from docs/plan/ssf-cases.md, when its build is in builds/ssf-cases/. Step 27 also makes the six decks, S0 to S5, with docs/DECK-PROMPT.md.
Finish line: every lesson and case study of the step is live, or in content/held/ with its problem in HANDOFF.md.

### Step 28. Test learners
As step 19, with six agents, one for each topic of the section, S0 to S5, and three at a time at most. Each case study goes to the agent of the topic that it follows. They write docs/ssf-test-report.md and change no lesson.
Each agent is a cold learner (docs/adr/0011). It has done topic S0 and the SSF lessons before its own topic, and no lesson of topics 1 to 14. It may click a word button. It writes down each word and each idea that a screen used and that neither the screen, topic S0 nor a word button explained.
Finish line: the report covers 39 lessons and the case studies that exist.

### Step 29. Repair
As step 20, for docs/ssf-test-report.md.
Finish line: all 39 lessons, six topic checks, six decks and the case studies are live, and every report line is closed or under "Still open". Then "Next session" in HANDOFF.md says that the SSF section is finished.

## The phone version: steps 30 to 36
Planned on 29/12/2026. The learner wants to do every lesson on his phone with no PoB (docs/adr/0012). Ask him nothing. "In every step" above holds here too, except where this part says something else.
The engine and a sample lesson already work. Read tools/phone/README.md before each step.

| Step | Work | Who |
| - | - | - |
| 30 | The engine on the site, lesson 1.5, and the contract for the workers | The lead alone |
| 31 | Side bar, Calcs, Configuration, Skills, import | Three workers |
| 32 | Items | Two workers |
| 33 | Tree, Compare, case studies, topic checks | Three workers |
| 34 | Train mode: no signal needed | One worker |
| 35 | Test at phone size | Seven learners, three at a time |
| 36 | Repair what they found | Three workers at most |

**Settings.** The lead is a session on Opus 5.6 at High, with Ultracode off. Workers and the reviewer run on Opus 5.6, and the test learners on Sonnet 5.6. The files in .claude/agents/ set this, so give no model when you start one. Never use Fable here, for the lead or for an agent.

**One session, many steps.** When a step is live, start the next one in the same session. Stop after a step when your conversation has been summarised twice, or when step 36 is live. The learner pastes the same line to go on. A session that stops early loses nothing, because each part is pushed when it is done.

**How the lead works**
1. Start a phone-worker for each part of the step, three at a time at most, because each engine can need 1 GB. Name its part, its files, its tab for tools/phone/tab.mjs and its finish line. Point to this file and copy none of it.
2. No two workers own the same file. The lead alone changes shared files, commits, pushes, and runs the build, the walk and tools/ci/check.sh.
3. When a worker is done, run its test again yourself, make the shared changes that it asks for, commit and push that part. Write it under "Where the step is" in HANDOFF.md.
4. When all parts are in, run the phone walk with SHOTS and look at the pictures. Then start one phone-reviewer with the commit where the step began. Repair what it proves.
5. If this session cannot start subagents, do the parts yourself, one after the other. The plan stays the same.

**The contract.** Step 30 makes it, and steps 31 to 33 fill it.
- src/phone/bridge/: core.lua, and one Lua file for each tab: side, calcs, config, skills, items, craft, tree, compare. Each adds its own functions to B. The worker script loads them in that order.
- src/phone/tabs/: one .tsx file for each tab. It gets the calls to the engine, the page stack (open, back) and "Use in answer", and nothing from another tab.
- src/phone/parts.tsx: tile, line, page with its back button, source card, and the tile over the page. Every tab uses these. Only the lead changes them.
- src/phone/controls/: one JSON file for each tab, with what it shows and where "Show me" points. A repair of a wrong target changes this file only.
- Names that the walk uses, in data-at: `side:Hit DPS`, `level`, `main:mainSkillPart` (PoB's own name of the box), `sec:`, `row:`, `pick:`, `cfg:`, `set:`, `mods:1`, `grp:0`, `gem:0,2` (counted from 0), `full:0` (Include in Full DPS), `on:0`, `imbued:0`, `slot:`, `build:practice/level-92`.
- tools/phone/places.mjs LESSON: where "Show me" goes at each step of a lesson, with no browser.
- tools/phone/tab.mjs TAB: starts the engine without a screen, calls every function of that tab on three builds of the course, and compares the numbers with marking/ where it has them. It prints TAB READY.

**Rules for these steps**
- The phone panel replaces only the `Task` card ("Do this in PoB") in src/Question.tsx. Lesson files and marking/ do not change.
- Every label, option, visibility rule, side bar row and tooltip comes from PoB's own controls through src/phone/bridge/. Never type one by hand.
- The engine is PoB v2.69.1, the version of tools/setup.sh. The page works out no number.
- The panel loads only when the learner opens it. On a PC the card stays as it is, with a small link "Use the phone panel".
- The panel is full screen. A bar at the bottom switches between Lesson, Half and half, and Path of Building. The learner wants half screen only to carry an answer across. In full screen, the current step stands at the top with back, next and Answer.
- A number with an arrow or a dotted line opens PoB's own breakdown: the sum, each modifier, its source, and the text of that item, gem or point. This holds in Calcs and in the side bar.
- Calcs has three levels, as in src/phone/tabs/calcs.tsx: tiles for PoB's sections, one section as lines, one number. A back button at the top left names the page it goes to. A section with damage types has one chip for each type on a phone, and a table where 620 pixels are free. Sections at zero stand last.
- A number page shows PoB's sum line by line, then the modifiers in one card for each source, with PoB's own total for that source. An item, a gem, a point and the help of a setting open as the same tile over the page.
- Every tab has the look of Calcs, and so do the tabs of steps 31 to 33. The learner chose it on 29/12/2026. Config: a tile for each of PoB's sections, a search box, and a page of settings. Skills: a tile for each group, and a page of its gems. Items: a tile for each slot, and "Take off" at the foot of the item. Side bar: one card for each block of rows.
- "Use in answer" puts a number in the answer box.

**Traps that cost time**
- Start with `collectgarbage("setpause",110)`. Collect after every sixth loadfile and after each change. The heap never shrinks, so the peak counts: 229 MB at start, 355 MB after a second build, 1 GB after 40 different jobs.
- End the worker and start a new one after four builds, and when the page returns from the background with a dead worker.
- Custom Modifiers is a list: configSets[active].customModsList[i].enabled.
- The timeless jewel .zip files must exist. A dummy is enough, because no lesson uses one.
- After reading a breakdown, call SetBreakdownData() with nothing. PoB draws an open box at the next frame and stops with an error, because the box has no place on a screen.
- A flex column inside the panel needs min-height: 0, or its pages do not scroll. The sample had this fault once, and its test without a screen could not see it. The phone walk must scroll a long page of each tab to its end.
- PoB needs two changes for Lua 5.2. pack.py makes them: CompareBuySimilar.lua and dkjson.lua.
- GitHub Pages cannot set the headers for shared memory. This engine needs none.

### Step 30. The engine
1. Do "Try it" in tools/phone/README.md first. Then the build writes the pack to dist/phone/ with gzip, with the licences beside it. Unpack with DecompressionStream.
2. tools/phone/check.mjs runs every job of marking/ in WebAssembly, in shards of 40, and prints PHONE ENGINE READY. All shards run in the session, four at a time. tools/ci/check.sh runs two shards only, because the check on GitHub stops at 20 minutes.
3. src/phone/worker.js and src/phone/bridge/, from the sample of 29/12/2026. Read the numbers of one worked question before and after, so that the move changes nothing.
4. The panel for lesson 1.5 inside src/Question.tsx, behind "Use the phone panel".
5. `npm run walk` gets PHONE=1: 390 by 844 with touch. It does lesson 1.5 with the panel, and it scrolls one long page of each tab to its end.
6. The contract above, with the sample's tabs moved into it, and tools/phone/tab.mjs. Prove it: tab.mjs prints TAB READY for side, calcs, config, skills and items.
Finish line: PHONE ENGINE READY, WALK READY with PHONE=1, LIVE, and lesson 1.5 can be done on the live site with no PoB. The page looks right at 390 by 844 in both themes: save pictures with SHOTS and look at them, because the new Calcs of the sample was checked in still pictures only.

### Step 31. Side bar, Calcs, Configuration, Skills, import
Worker A: 1 and 2. Worker B: 3 and 5. Worker C: 4. Each one does 6 for its own tabs. The lead does 7.
1. The side bar, with the strip of before, after and change for the numbers that the question asks.
2. Calcs: every section that PoB shows, the search box, Socket Group, Active Skill, Skill Part and Calculation Mode, the minion switch, and the breakdown of each box. The sample has all but the minion switch.
3. Configuration, with PoB's own help text: all options of content/options.json and content/ssf-options.json.
4. Skills: groups, tick, level, quality, add and swap a gem, main skill, minion skill and item set.
5. Import: the build of the question in one tap, and a code pasted by the learner.
6. "Show me" for each step of these tabs.
7. Small repairs: the swap sheet cuts off its Change column at phone width (15 lessons), the menu takes three rows, the copy help says Ctrl+A, and the wiki licence line in the footer, README and SPEC (poedb says CC BY-NC-SA 3.0).
Finish line: every lesson that needs only these tabs passes the phone walk. The estimate is 32 lessons and 437 of 705 questions. A lesson that needs a later tab says so on the card.

### Step 32. Items
Worker A: 1, 2 and 4, in items.lua and tabs/items.tsx. Worker B: 3, in bridge/craft.lua and tabs/Craft.tsx.
1. Slots, item text, and PoB's own lines "Removing this item will give you".
2. Wear, take off, undo, borrow from another build, PoB's list of uniques.
3. The item window: base, prefix and suffix, tier and range, change one line, bench craft, quality.
4. Two items side by side with their difference.
Finish line: the estimate is 102 lessons and 634 questions, all passing the phone walk.
The contract between the two workers, made by the lead:
- The item window is a page of the Items tab. tabs/Craft.tsx exports `openItem`, `openUnique`, `openText`, `newItem`, `isCraft`, `CraftPage` and `craftPlaces`. tabs/items.tsx uses these seven names and nothing else of it.
- PoB keeps the open item in `itemsTab.displayItem`. Nothing reaches the build before Save (`B.saveItem`, "Save" or "Add to build"). `B.shutItem` is Cancel. Calls that change only this open item have a name in NO_CHANGE of src/phone/engine.ts.
- An item from another build goes to the build as its text, so that a new worker can make the change again. `ask('other', code)` reads the items of another build, and src/phone/worker.js writes the file for it.
- Names in data-at, tab: `slot:Helmet` and `slot:` with PoB's own name of every socket, `flask:Flask 2` (its tick), `itemset`, `itemset:manage`, `weaponset`, `items:all`, `items:unique`, `items:other`, `items:new`, `items:paste`, `items:undo`, `item:12` (its number in PoB), `uniq:Nimis`, `other:Belt`.
- Names in data-at, item window: `craft:save`, `craft:cancel`, `craft:edit`, `craft:text`, `craft:base`, `craft:variant`, `craft:quality`, `craft:catalyst`, `craft:influence`, `craft:sockets`, `craft:corrupt`, `craft:add` (Add modifier...), `craft:prefix:1`, `craft:suffix:2`, `craft:roll:prefix:1` and `craft:line:3` (a line with a range). A choice in a list has data-mod with PoB's own text of it.

### Step 33. Tree, Compare, case studies
The lead does 0 first. Worker A: 1. Worker B: 2. Worker C: 3.
0. When two routes to a tree point cost the same, the phone engine can take a different one from the PC (lessons 1.7, 6.1 and 6.2, six runs). The cause is likely the order of pairs() in Lua 5.2. Fix the order of node.linkedId in Classes/PassiveTree.lua, or name the route in the lesson's bridge call, until tools/phone/check.mjs has no difference.
1. Tree: search, take and drop a point, cost in points, strongest nearby points, masteries. A list and a small map around the chosen point. The full tree stays on the PC.
2. Compare: two builds, side bar numbers and items.
3. The case studies and topic checks use the same card. Count their steps first, because the research did not.
Finish line: all 141 lessons, the topic checks and the case studies pass the phone walk, or the card names what still needs the PC.

### Step 34. Train mode
1. A web app manifest and a service worker that keep the site, all lessons and the engine. Show "Ready with no signal" only after every file is in the store.
2. Ask for persistent storage.
3. Answers for Claude wait in a list when there is no signal. One tap copies the oldest.
4. Progress between phone and PC: one tap copies the backup code, one tap takes it in. The newer record wins for each lesson.
Finish line: the phone walk does lesson 1.5 with the network off.

### Step 35. Test learners
Seven phone-learner agents, 20 or 21 lessons each, three at a time at most. Each fault goes in docs/phone-test-report.md as wrong, unclear or too hard, with the lesson and the step. The lead joins the parts and pushes each one when its agent is done.
Finish line: 141 lessons are in the report.

### Step 36. Repair
Every line of the report closed or under "Still open", one commit for each lesson or control.
Finish line: LIVE, and "Next session" says that the phone version is finished.

### If a phone cannot run the engine
Make saved numbers instead: each lesson's runs with their side bar, from the engine, in one small file. The panel then answers only the changes of the lesson, and says so for any other.

## The causes of the SSF section: steps W1 to W6
Planned on 29/12/2026, after the learner saw the item card on lessons S1.1 and S0.2. He wants the same answer on every diagram of the section: which line, gem, point or setting moves which number. He wants it finished, with no question to him. "In every step" above holds here too, except where this part says something else.
Read docs/plan/ssf-causes.md first: the cause test, the kinds of card, one row for each lesson, and the decisions that are made. Read "A cause card" in docs/PATTERNS.md, and do screen 2 of lessons S0.2 and S1.1 in a browser.

| Step | Work | Who |
| - | - | - |
| W1 | Honest stage builds, and the two open faults of the section | The lead alone |
| W2 | One frame for every card, five tiles, the item card on four more lessons | The lead alone |
| W3 | The new kinds, each with its gold lesson | Three workers |
| W4 | Topics S0 to S3: the other 14 lessons | Three workers |
| W5 | Topics S4 and S5: the other 9 lessons | Two workers |
| W6 | Review, test learners, repair, close | One reviewer, three learners, three workers at most |

**Settings.** The lead is a session on Opus 5.6 at High, with Ultracode off. Workers and the reviewer run on Opus 5.6, and the test learners on Sonnet 5.6. The files in .claude/agents/ set this: cause-worker, cause-reviewer and cause-learner. Give no model when you start one. Never use Fable here.

**One session, many steps.** When a step is live, start the next one in the same session. Stop after a step when your conversation has been summarised twice, or when step W6 is live. The learner pastes the same line to go on. A session that stops early loses nothing, because each part is pushed when it is done. Step 32 comes after W6.

**How the lead works**
1. In W3 to W5, start a cause-worker for each part, three at a time at most. Start each one with `isolation: "worktree"`, so that it has its own copy of the repo and can run every command. Name its part, its lessons, its files and its finish line. Point to this file and to docs/plan/ssf-causes.md, and copy none of them.
2. No two workers own the same lesson. A worker commits in its own worktree, one lesson for each commit, and never pushes.
3. When a worker is done, take its commits into your branch with `git cherry-pick`, in their order. Run `npm run answers`, `npm run check`, `npm run build` and the walk of its lessons again yourself. Look at the pictures. Then run `node tools/phone/check.mjs`, `bash tools/ci/check.sh`, and push. Write the part under "Where the step is" in HANDOFF.md.
4. When all parts of a step are in, start one cause-reviewer with the commit where the step began. Repair what it proves.
5. If this session cannot start subagents, or a worktree does not work, do the parts yourself, one after the other. The plan stays the same.

**Rules for these steps**
- Every lesson passes the cause test of docs/plan/ssf-causes.md. The gate keeps a waiting list of the SSF lessons that have no card yet. A lesson leaves the list when it passes. The list never grows.
- Names, lines and numbers on a card come from the engine. Only `say` and the source texts are written by hand, and `say` states only what the card shows or what a script proved.
- Only screen 2 changes: the diagram and its `say` lines. Questions, keys and the other screens stay, except where step W1 changes a number.
- One lesson is one commit, with its file in marking/. A change of the engine, the pack, the page, the gate or the walk is its own commit.
- Change the engine as few times as you can. "What costs time" in the plan says why, and how to try a reading first.
- Look at the pictures of every card, at 1280 and at 390 pixels, light and dark. `SHOTS=folder npm run walk -- S0.5` saves them.
- A check that this plan adds makes the gate stronger. Say so in HANDOFF.md. Never weaken a check to pass a lesson.

### Step W1. Honest stage builds
1. Story items get quality 0, as tools/ssf/defs.lua says. tools/builds/lib.lua calls `item:NormaliseQuality()` after PoB already did, and PoB then raises a quality of 0 to 20. Repair it for an item with `quality = 0` only. Then `bash tools/ssf/make.sh` must print STAGES READY, `bash tools/builds/make.sh` must leave builds/practice/ with no change, and `bash tools/builds/check.sh` and `bash tools/ssf/prove.sh` must pass.
2. Keep a copy of marking/ before item 1. After it, run `npm run answers`, and compare the two with a script of your own. List each lesson where two numbers changed their order, or a change got another sign. These are the lessons whose words can be wrong now.
3. A number in a text comes from the engine through a name such as `{s60.level}`, so it follows by itself. Words that compare do not: "the largest", "more than", "falls below". Read them in the listed lessons, and repair them, one commit each.
4. Lesson S3.1, question 5, step 1: add "Set its Level to 6." Change the same step in src/phone/controls/skills.json.
5. Lessons S3.2, question 3, and S3.3, question 1: add a step that sets Socket Group to the group of Animate Weapon. The build ssf-95 opens on the group of Raise Zombie.
6. Update the numbers in HANDOFF.md ("The SSF section") and in builds/README.md. Under "Still open", close what this step repairs: the quality of story items, the socket group of ssf-95, and lesson S3.1 in the item about a gem level. Lesson 7.2 stays there.
Finish line: the walk of all 39 SSF lessons and SC1 to SC3 prints WALK READY, the full phone check prints PHONE ENGINE READY, and LIVE.

### Step W2. One frame for every card
1. The lesson file says `cause` with `kind`, on an option of a `choose` control, or on a `switch` or `slide` control. One option can have a list of causes. Change `item` to `cause` in S0.2 and S1.1. Their pictures must stay the same.
2. The pack: one file for each kind in shared/cause/, and shared/lesson.js only calls them. Move the item card there first. The page: one card component for every kind, taken from the item card in src/Diagram.tsx.
3. Five tiles with five link colours. The plan has the colours and the result of the palette check. A diagram with a card and a sixth number stops at the gate.
4. More than one card on a screen: the card of the control that he touched last is open, and a row of small buttons opens the others.
5. A card run for each combination of the controls, as the plan says.
6. One change of the engine for all that W3 can need. `moved()` reads every row of PoB's side bar, for her and for the minion, so that a new grey row needs no engine change. The item reading takes the lines of an enchantment as parts. Make a marked place in tools/engine/engine.lua and tools/engine/answers.lua for each kind of W3, so that three workers do not change the same lines.
7. The gate: the waiting list. It starts with every SSF lesson but S0.2 and S1.1, and each row of the plan with `list` needs a written reason to leave it. The walk: on a lesson that is not on the list, each option that moves a shown number must show a card with a bar for that number.
8. Lessons S5.6, S0.4, S4.5 and S2.1 get the item card, in this order: as it is, five tiles, three switches, and two items in one option. Write each `say` from the card.
9. docs/PATTERNS.md: "A cause card" takes the place of "An item, part by part". It has the contract of a kind: what the engine returns, what the pack makes, what the lesson file says.
Finish line: six lessons pass the cause test, the pictures of S0.2 and S1.1 did not change, PHONE ENGINE READY, and LIVE.

### Step W3. The new kinds
Three workers. Each one builds its kinds from the engine to the page, and finishes its gold lessons.
- Worker A, the item in other positions: `line` (S4.2), `swap` (S3.7), `flask` (S4.8), `guardian` (S5.4).
- Worker B, gems: `group` (S0.5, S1.3) and `gem` (S1.2).
- Worker C: `setting` (S3.2), `point` (S2.4) and `build` (S0.1).
1. Each worker tries its readings in a script first, then changes the engine in its marked place, as few times as it can.
2. The lead takes the three parts in, one after the other, and repairs what does not fit together. Then one `npm run answers` from nothing, and one full phone check.
3. docs/PATTERNS.md gets one short part for each kind, with its gold lesson and one good and one bad `say`.
Finish line: the ten gold lessons pass the cause test and are off the waiting list, the reviewer has no open fault, and LIVE.

### Step W4. Topics S0 to S3
Three workers. They change lesson files only. A worker that needs a change in a shared file writes it in its report with the exact lines, and the lead makes it for all workers at one time.
- Worker A: S0.3, S0.6, S1.4, S1.5.
- Worker B: S2.2, S2.3, S2.5, S2.6, S2.7.
- Worker C: S3.1, S3.3, S3.4, S3.5, S3.6.
Finish line: these 14 lessons are off the waiting list, or under "Needs Opus High" with the reason, and LIVE.

### Step W5. Topics S4 and S5
Two workers, with the rule of W4.
- Worker A: S4.1, S4.3, S4.4, S4.6, S4.7.
- Worker B: S5.1, S5.2, S5.3, S5.5.
Finish line: these 9 lessons are off the waiting list, or under "Needs Opus High" with the reason, and LIVE.

### Step W6. Review, test and close
1. One cause-reviewer reads all the change since the commit before W1.
2. Three cause-learner agents, 13 lessons each. Each one looks at screen 2 of its lessons at 1280 and at 390 pixels, presses every option and every "Why?", and says for each number why it moved, from the screen only. Each fault goes in docs/cause-test-report.md as wrong, unclear or missing, with the lesson and the option.
3. Repair every line of the report, one commit for each lesson, with three workers at most. Close each line, or put it under "Still open".
4. Try the lessons under "Needs Opus High" once more. A lesson that still fails stays there.
5. HANDOFF.md: the waiting list is empty or names what is left, "Still open" says that topics 1 to 14 have no card yet, "Learn now" says that screen 2 of the section shows causes, and "Next session" is step 32 again, with the settings it had.
Finish line: 39 lessons are in the report, the waiting list is empty or each lesson on it has its reason in HANDOFF.md, and LIVE.
