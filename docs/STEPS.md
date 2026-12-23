# Steps

20 sessions. Each session does one step, then stops. Fable makes the decisions that every lesson copies. Opus builds. Sonnet does repeat work and testing.
Effort stays at Medium or High. Extra and Max use far more and are not needed, because scripts check the numbers.
Ultracode stays off. Step 19 is the only exception.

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
| 18 | Missing Quizlet decks, Configuration table, sources | Sonnet 5.6 | Medium | off |
| 19 | 14 test learners, one for each topic | Sonnet 5.6 | Medium | **on** |
| 20 | Repair what they found | Opus 5.6 | High | off |

If the Fable limit stops step 3, 4 or 6: wait for the reset, or finish the step with Opus 5.6 at High. Work that is already pushed stays.

## Step 1. The base
Read in SPEC.md: lesson_format, marking, case_studies, engine, design, repo, done_when.
1. Run the setup and the first check.
2. Build the site shell with every page in the design section, and one sample lesson, 0.0.
3. Set the lesson file: one JSON file for each lesson in content/, with a schema. A case study is one JSON file in content/cases/, with choice and number questions, a build map and two written answers. A question holds its build and its change as inputs. "npm run answers" works out the answers in the engine and writes marking/.
4. Write "npm run check". It tests each point in done_when that a script can test.
5. Write one GitHub workflow. A push to main or to any claude/ branch runs the check. When it passes, the work goes to main and the site deploys. When it fails, nothing goes live.
6. Break a copy of the sample lesson on purpose: a wrong number, a missing question, a word from an "Avoid" list. Prove that the check stops each one.
Finish line: lesson 0.0 is live, "Copy answers for Claude" and "I'm stuck" work, a score code saves and opens the next lesson, and the three broken copies were stopped.

## Step 2. The practice builds
Read: course_character, exams, engine.
1. Make 14 builds with scripts in tools/builds/: levels 1, 36, 70, 92 and 97; low life; Chaos Inoculation; three to repair; Ethereal Knives, Penance Brand, Righteous Fire and Arc.
2. Give each build a row in builds/README.md: what it is for, its eight numbers, its cost level, and the cause of every Configuration tick.
3. Give each broken build one main fault. Write the fault and its repair in marking/, not in builds/.
Finish line: a fresh engine loads all 14 codes and shows the numbers in the table. No build has a custom modifier.

## Step 3. The teaching plan
Read: all of SPEC.md, GLOSSARY.md, builds/README.md, builds/cases/README.md. Write no code and no finished lesson text.
Write docs/plan/topic-01.md to topic-14.md. For each lesson, at most 200 words:
the idea sentence; what he must know first; what the diagram shows and what he can move; the build and numbers for the worked example; the five questions as inputs, with the reason each one is worth asking; the "In your game" rule; the sources; the Configuration options it teaches.
Then write docs/plan/cases.md: case studies 2 to 10, at most 150 words each. Run worth.lua and ticks.lua on the build. List its ten questions as inputs, its build map, and the lessons that each question needs.
Finish line: 102 lessons and nine case studies are planned. Each of the 72 options has a lesson. No lesson uses a term before the lesson that defines it. The last question of each topic tests its outcome.

## Step 4. The look and the gold lessons
Read: language, lesson_format, design, sources_and_pictures, examples, and the plan for the five lessons.
1. Finish the design of the site.
2. Finish five lessons, one of each type: 1.5 (PoB), 3.2 (damage), 4.9 (gems), 9.1 (trade-offs), 11.1 (craft).
3. Write docs/PATTERNS.md, two pages at most. For each type: which gold lesson to copy, how the screens divide the idea, how the diagram works, and one good and one bad example of a question.
Finish line: the five lessons are live, and PATTERNS.md is enough for another model to write lesson six.

## Step 5. The rest of part 1
Lessons 1.1, 1.2, 1.3, 1.4, 1.6, 1.7, 3.1, 3.3 and 3.4. Follow "Lessons" below. Then move case study 1 from docs/cases/case-01.html into the site's own format. Its content is finished, so change only its look.
Finish line: 14 lessons and case study 1 are live. Stop here. The learner tests part 1.

## Step 6. Changes from the test
Input: the learner's notes, pasted into the session.
Change the gold lessons first, then PATTERNS.md, then the plan where the note applies to later lessons, then the rest of part 1.
Finish line: the learner says that part 1 is right.

## Steps 7 to 17. Lessons
For each lesson, in order:
1. Read its plan and the gold lesson for its type.
2. Write the lesson file. Run "npm run answers", then "npm run check".
3. Do the lesson yourself, from the screens only. Change what is not clear.
4. Commit that one lesson and push it.
After the last lesson of a topic, add its topic check. Then make the case study of that step from docs/plan/cases.md. Commit it like a lesson.
Step 17 also makes both exam pages and the reference build for exam 1.
Finish line: every lesson and case study in the step is live or in content/held/ with its problem written in HANDOFF.md.

## Step 18. Decks and tables
Decks are made in a separate chat as topics go live. Make any that decks/ does not have yet. Make docs/config-coverage.md, the sources page and the Glossary page from the files that exist.
Finish line: the check passes, and all 72 options have a lesson in the table.

## Step 19. Test learners
Ultracode is on for this step only. Use 14 agents, one for each topic, and no more.
Each agent does every lesson in its topic, and the case study of the same step, from the screens alone, works out the answers in the engine, and compares them with the key. It writes what was wrong, unclear or too hard in docs/test-report.md. It changes no lesson.
Finish line: the report covers 102 lessons and ten case studies.

## Step 20. Repair
Work through docs/test-report.md and content/held/, worst problem first. One commit for each repair.
Finish line: nothing is held, every report line is closed, and all 102 lessons are live.
