# Handoff

## Learn now
Part 1 is live: 14 lessons and case study 1. You test it now, about 6 hours in all.
1. The starter lesson, if it is not done yet: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/starter (about 10 minutes).
2. Part 1, in this order. "Continue" on Home opens the next one (about 5 hours; one lesson takes 15 to 30 minutes):
   - 1.1, Import a build and find the nine tabs: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.1
   - 1.2, Read the eight numbers that matter: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.2
   - 1.3, Items tab: what does each item give?: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.3
   - 1.4, Skills tab: a support gem helps only its own group: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.4
   - 1.5, Configuration tab: tell PoB the truth about the fight: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.5
   - 1.6, Calcs tab: see how PoB gets a number: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.6
   - 1.7, Tree tab: add points and find the strongest one: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/1.7
   - 3.1, Base damage and added damage: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/3.1
   - 3.2, “Increased” adds, “more” multiplies: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/3.2
   - 3.3, Cast speed and pulses: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/3.3
   - 3.4, Critical strike chance: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/3.4
   - 4.9, Infused Channelling against Faster Casting: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/4.9
   - 9.1, Read a swap: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/9.1
   - 11.1, Levelling sceptre with spell gem levels: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/lesson/11.1
3. Case study 1: https://cameronsinclairplp-del.github.io/Art-Of-Building/#/case/C1 (about 35 minutes). Your answers from the old page are still there, in the same browser.
4. Save a note for everything that is wrong or not clear: "I'm stuck", then "Save for the builder".
5. Press "Learner report" on Home. Paste it under the first line of the next session.

## Next session
Step 6: changes from the test. It can start now. The input is below, so no learner report is needed.
- Model: Fable 5.2
- Effort: Medium
- Ultracode: off
- Runs on: Cloud, environment "Art of Building"
- Permission mode: Auto
- Paste: `Do the next step in HANDOFF.md.`

## Where the step is
Step 6. Items 1 and 4 are done. Case study 1 has items 2 and 3. Next: items 2 and 3 for the 15 lessons, one lesson in each commit, from 0.0. Then the field becomes required in both schemas, then item 5.

## Input for step 6
The learner did the starter lesson and questions 1 to 5 of case study 1. He has not tested the 14 lessons yet. He liked the course and learned a lot. He found one main problem: **the questions do not make clear what they ask.** They need more words and more explanation.

What happened:
- Question 1: he thought that the page had no question. The question is only the large title in the coloured band. It reads as a title, and it is far from the answers. Lessons use the same form (`titleOf` in src/Lesson.tsx), so all of them have this problem.
- Question 3 asks where the fire comes from. He answered with what raises Ignite DPS the most, and needed three tries. The steps caused this: they tell him to read Ignite DPS, but the answer depends on which item or gem adds fire.
- Question 4: he chose right on the first try, but the explanation confused him. He read 1.90M as the size of the hit. He could not see how one explosion goes from 1.90M to 5.06M.

Do these in order:
1. Put the question in full directly above the answers, on every question screen: lessons, warm-ups and case studies. Keep a short title in the band. An example of the wording: "What is this build's main source of damage?"
2. Under the question, add one or two short sentences, "What this asks". They say what kind of answer fits, and which wrong question he could mix it up with. For question 3: "Find what adds fire damage. Do not look for the biggest rise in DPS." They must not give the answer away. Add this as a field in both schemas, and let the check demand it.
3. Go through every question of the 14 lessons, lesson 0.0 and case study 1. Do the steps lead to the thing that the question asks for? Repair each one where they do not. Start with question 3 of case study 1.
4. Say what each number is, beside the number. The bars of a case study need a title such as "Ignite DPS". Then rewrite the explanation of question 4. "Hits always Ignite" is the chance. "All Damage can Ignite" is how much of the same explosion feeds the ignite. Show it with 100 damage: first 35 counts, then 100. Compare 1.90M with 5.49M, because both always ignite. Say that damage "gained as extra" from a herald is inside the explosion.
5. Write these rules in docs/PATTERNS.md, with question 3 as the bad example. Add them to docs/SPEC.md (lesson_format and case_studies) and to docs/plan/README.md, so that steps 7 to 17 follow them.

Take care:
- He is in the middle of case study 1, at question 6. Keep the browser key case-1-penance-brand, the number and order of the questions, and the order of the choices. His saved answers use these positions.
- The limit of 80 words on a screen can grow to 110 on a question screen. Change the check for this, and nothing else in it.

Finish line for this session: the five changes are live. Then stop. He does lesson 1.5 and the rest of case study 1 in the new form, and says if the questions are clear. Step 7 starts after that. His notes on the other lessons come later, in a learner report.

## Done
- The plan: the spec, the steps, the glossary, five decisions in docs/adr/.
- The PoB engine: setup takes about 30 seconds, and the first check passes.
- The pipeline: a push to main or to a claude/ branch is checked on GitHub, and then published. Both ways were tested on 23/12/2026. GitHub Pages is on, the first version is live, and live.sh printed LIVE.
- A cold start: a fresh clone, a fresh engine (26 seconds) and the parts of the site all work.
- The starter deck in public/decks/.
- Three start builds in builds/source/, with account IDs removed.
- Ten case builds in builds/cases/, checked in the engine. 

- Step 1, the base: the site, the lesson file, the check and lesson 0.0. The first page of the site is replaced.
- Step 2, the practice builds: 14 builds in builds/practice/, their table in builds/README.md, the three repairs in marking/repairs.md, and the map of the PoB code in docs/pob-map/.
- Step 3, the teaching plan: docs/plan/topic-01.md to topic-14.md hold 102 lessons, and docs/plan/cases.md holds case studies 2 to 10. Each of the 72 options has a lesson. docs/plan/README.md says how to read the plan, and what the builders must add to the engine.
- Step 4, the look and the gold lessons: the design of the site, a diagram that the learner moves, and five gold lessons: 1.5 (PoB), 3.2 (damage), 4.9 (gems), 9.1 (trade-offs) and 11.1 (craft). docs/PATTERNS.md says how to copy them. The walk passes for all six lessons in light and in dark.
- Step 5, the rest of part 1: lessons 1.1 to 1.4, 1.6, 1.7, 3.1, 3.3 and 3.4. The starter lesson and case study 1 are pages of the site, and each old address opens the new page.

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
- docs/PATTERNS.md is the guide for a new lesson. It names the gold lesson of each type.
- The diagram has controls: choose, switch and slide. Each position is one engine run, and 24 is the most. Its views are tiles, sum, sheet and pool. shared/lesson.js makes the positions, and src/Diagram.tsx draws them.
- New changes in tools/engine/answers.lua: `unique` puts a unique item of PoB's list in a slot, `["custom", "off"]` clears the Custom Modifiers box, and `pool` reads the modifiers that can come on an item base at an item level.
- New readings: `increased.all` and `increased.own` (the row "Total Increased" in Calcs), `config` (the number boxes of the Configuration tab), `lowestMaxHit`, `lowestElementalMaxHit`, `str`, `dex` and `int` with `strNeeded` and so on, `manaUnreserved`, `resistCap`, and `pool` with count, total, weight and share.
- An answer can be a difference of two runs: `with.dex - off.dex`.
- A question can hold `copy`: a label and a text for another tool. The page shows a button that copies it. The check does not read the text for numbers, because the other tool made it.
- When a step holds a link, the card says "Do this" and the answer box has no "in PoB".
- The practice builds open the Calcs tab on socket group 1, not on the main skill. So a Calcs step says: set Socket Group to the group with the skill.
- New readings in step 5: `points` (points on the tree), `gem` (level, quality, cast time and more of the main skill, with `set` for a gem with parts), `line` (one number of a modifier on an item) and `raw` (any number in PoB's output). A `raw` number that a skill does not have is left out, so a text that asks for it stops the check.
- An answer can also be the product of two readings. An answer below 10 shows two decimals, as PoB does.
- A case study is content/cases/C1.json, and its answers are in marking/C1.json. shared/case.js reads it, src/Case.tsx shows it, and content/case.schema.json holds its form. docs/PATTERNS.md says how to make one. `npm run check` breaks eight copies of case study 1 too.
- Three changes are only for case studies: `typeModifier` types a line in Custom Modifiers, `takeOffJewel` takes a jewel out by its name, and `ignite` reads what goes into an ignite.
- His case study answers stay under their own browser key (`store` in the file). The backup code holds them too.
- The text of the starter lesson is in content/starter.json.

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
- 23/12/2026, step 4: the learner waived the look check between steps 4 and 5 for one night. The look check of step 4 still stands: he does lesson 1.5 and says if the look is right.
- 23/12/2026, step 4: the diagram is a list of controls and positions, not one switch. Lesson 0.0 uses the new form. Its text did not change.
- 23/12/2026, step 4: the check is stronger in three places. No position of a diagram may show an answer of question 1 or 2, in both versions. The numbers of a swap sheet count too. A diagram has 24 positions at most.
- 23/12/2026, step 4: the walk was wrong in three places, and it is repaired. It copied in two windows at one time. It typed before the next screen came. It typed a small answer such as 0.536 with one decimal. No check of the site changed for this.
- 23/12/2026, step 4: an answer below 1 shows with three decimals. The menu at the top does not stay on the screen when he scrolls.
- 23/12/2026, step 4: each gold lesson uses three builds, so that no screen shows a checked answer. Version 1 is on the build of the lesson, version 2 on a second build, and the diagram on a third. Lesson 9.1 uses level-70 and level-92, with the diagram on Ring 2. The plan had its example on a checked answer in 3.2 and 9.1, so those examples moved.
- 23/12/2026, step 4: in lesson 3.2, question 1 adds two cells of the row "Total Increased". Its switch for "more" is Wrath, because Arcane Surge also changes other numbers. In lesson 1.5, the diagram has no Boss option "No", because question 2 asks it.
- 23/12/2026, step 4: slot names such as Ring 1 and labels such as an item level are in "facts" with their source. Slider labels are words: None, One, Two, Three.
- 23/12/2026, step 4: the modifier list leaves out the modifiers that only fossils give. Craft of Exile shows the same numbers this way: 77 prefixes and 0.536% at item level 36. So lesson 11.1 has 18 prefixes and 2.40% at item level 2, where the plan had 28 and 0.91%.
- 23/12/2026, step 4: in lesson 11.1, question 2 wears the sceptre with the prefix alone. Hit DPS falls, because she takes off an Axiom Perpetuum. With 16% increased Cast Speed also, it rises. The answer says both. The engine made the item through the "Craft item..." window of PoB and got the same Hit DPS.
- 23/12/2026, step 4: the numbers from Craft of Exile in lesson 11.1 were read on 23/12/2026 in a browser of the cloud session: the calculator (1 out of 230 tries, 1 out of 52 at item level 2) and one simulator run of 90 seconds (229 orbs for each success). They are in the answer key only, with the day in "facts". The lesson gives no trade price: the learner finds it, and Claude marks the method.
- 23/12/2026, step 4: the link to Craft of Exile holds the item base and the item level. The simulation text goes in through Simulator, "New Simulation", "Import a Simulation".
- 23/12/2026, step 4: docs/PATTERNS.md gives each topic a type. This is a start, and the diagram in the plan decides.
- 23/12/2026, step 4, notes for step 5: lesson 0.0 already defines Hit DPS, Support gem, Total Life and Path of Building. Lessons 1.1 and 1.4 must not define them again. The level 97 build has an Effective Hit Pool without end against lower bosses, so do not ask for that number there.
- 23/12/2026, step 5: the learner said that the look is right, so the look of step 4 stands.
- 23/12/2026, step 5: `main` picks the skill in the right socket group, a title shows no `**`, and a picture shows only for the full name of a gem or an item. These were repairs of the site.
- 23/12/2026, step 5: one check was wrong. A raw number that one lesson asks for went into the marking of other lessons too. Now each lesson has only its own.
- 23/12/2026, step 5: lesson 3.2 says "DoT DPS", the label that PoB shows. The table in builds/README.md still says "Total DoT DPS".
- 23/12/2026, step 5: lesson 1.1 changes the level from 36 to 46 and from 70 to 90, where the plan had 37, so that the number moves by more than 2%. Its question 1 is a choice.
- 23/12/2026, step 5: lesson 1.6 question 3 says that the block chance goes only when Weapon 2 is empty. The diagram of 3.1 uses gem levels 10 to 18. In 3.3 question 1 asks for the cast speed multiplier, and in 3.4 question 5 adds a point at 100%.
- 23/12/2026, step 5: the texts and numbers of case study 1 were compared with the old page. One step changed: Combined DPS shows "about 7,724,130", because an engine number has six figures. The old page had no score code, so the marking text now asks for one, such as C1-RH.
- 23/12/2026, step 5: tools/cases/case-01.lua stays as a second way to work out the numbers. Both ways gave the same 203 numbers.
- 23/12/2026, step 5, note for step 7: in the plan, questions 5 and 10 of a case study are written answers. They come at the end of the page, and each one has a box on the map.
