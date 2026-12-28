# Steps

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
