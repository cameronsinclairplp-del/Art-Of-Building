# The teaching plan

Step 3 wrote this plan. Steps 4 to 18 build the lessons from it. One file holds one topic, and cases.md holds case studies 2 to 10.
A lesson here has at most 200 words, and a case study at most 150. Write the lesson text in the lesson file, not here.

## How to read a lesson

- **Build**: the practice build of the lesson. "v2" names the build for the second version of questions 1 and 2, which the warm-ups and topic checks use. Build names are the files in builds/practice/. "Part 1" marks the 14 lessons that the learner tests first.
- **Idea**: the idea sentence, and at most one more.
- **Know first**: the lessons that he must have done.
- **Terms**: the words that this lesson defines. No earlier lesson uses them, in the order that he does the lessons.
- **Diagram**: what it shows and what he can move. Each position of a switch or slider is one engine run.
- **Example**: the worked example, with its numbers.
- **Q1 to Q5**: the input of each question, then "Why:", the reason that it is worth asking. A number in brackets is the answer from the engine on 23/12/2026.
- **Game**: the "In your game" task. It gives a rule and no number.
- **Sources**: "PoB" and a file name is a file in src/Classes or src/Modules of PoB v2.69.1. "poedb" and "wiki" name a page.
- **Options**: the Configuration options that the lesson teaches, with the names of content/options.json. Each option has one home.

## Rules for every lesson

1. Work out every number again in the engine when you build the lesson. The numbers here show that the input works. They are not the answer key.
2. The order of the learner is: part 1 (1.1 to 1.7, 3.1 to 3.4, 4.9, 9.1, 11.1), case study 1, then the other lessons in the order of their numbers. A case study follows its topic.
3. Question 3 is a choice for the course character. His reason goes to "My build guide".
4. Help fades as SPEC.md says: every click in topics 1 to 4 and in part 1, the goal and the tab in topics 5 to 9, the goal only in topics 10 to 14.
5. The last question of each topic has the mark "(outcome)". It tests the outcome sentence of the topic.
6. The plan gives the input of a question, not its words. When you build it, write the question in full, and add "What this asks": the kind of answer that fits, and the wrong question that he could mix it up with. The rules and a bad example are in docs/PATTERNS.md, under "A question that says what it asks".
7. Make the steps read the thing that the question asks for. A question about where damage comes from reads that damage, such as "Source Fire" in the Calcs tab. It does not read a DPS total.
8. Say what each number is, beside the number. In a case study, each list of bars has a title.

## What the engine showed in step 3

- The level 70, 92 and 97 builds use normal Lightning Tendrils, and no practice build holds Marylene's Fallacy. So lesson 2.4 tests Eccentricity against normal, and lesson 3.5 tests Marylene's Fallacy. Both are his own choice.
- PoB does not stop a gem or an item when an attribute is below the requirement. It shows the number in red and counts the gem. Lessons 1.3, 2.1 and 9.1 teach this.
- PoB keeps the Shocked tick when a support gem stops shock. Elemental Focus looks 12.1% stronger on level-92, and it is 10.6% weaker with the tick off. Lesson 4.8 teaches this.
- Poacher's Mark and Hit Recently move no number in any practice build. Their lessons say so, and say why.
- Wrath Aura belongs to Summon Elemental Relic. Only case build 9 has it, so lesson 13.2 uses that build.

## What the builders must add to the engine

tools/engine/answers.lua has these changes now: main, gemLevel, gemQuality, gemOff, gemOn, swapGem, level, config, equip, takeOff, click. The plan also needs:

- bandit and god: the Bandit quest and the two gods (lessons 7.1 and 7.2).
- flask: switch a flask on or off (lessons 5.4, 5.6 and 12.1).
- unique: wear a unique item from the list of PoB, by its name (lessons 3.5, 9.5, 9.6, 9.8, 13.4).
- borrow: wear an item of another practice build (lessons 9.4 and 9.6).
- custom: switch the Custom Modifiers of a start build off (lessons 1.5 and 1.8).
- set: choose a tree, an item set or a skill set of builds/source/guide-starter.xml (topic 7).
- a reading for passive points used, for the curse limit and for the area radius.
- boss: `config` must also set the list of "Is the enemy a Boss?". Without that, a boss skill preset stays in its Pinnacle form when the input says "Uber" (topic 12).
- a reading for "Hits before death" in Calcs, and for the numbers that a boss skill preset fills in (lesson 12.2).
- variant: wear a unique item in one of its forms, such as "Pre 2.0.0" (lesson 14.4).
- notable: take off, or swap, one ascendancy notable. The notable behind it leaves too, so the answer must name both (lessons 13.2 and 13.5).
- imbued: give a support gem to a skill gem as an imbued gem (lesson 4.11).
- map: the map modifiers of Configuration, and "Include in Full DPS" for a socket group (lesson 9.2).
- weights: the stat weights that PoB makes for a trade search (lesson 8.3), and the modifier weights of an item base (lessons 10.1 and topic 11).
- jewel: wear a jewel in a named socket, and a timeless jewel with its seed (topic 6).
- points: compare a cluster jewel with the same number of tree points, taken one at a time by the best gain (lesson 9.7).
- line: add, change or remove one line of an item (topics 10 and 11).
- move: put the main socket group in another slot (lesson 11.7).
- gem data: tags, cast time, damage effectiveness and skill parts of a gem (lesson 14.1).
- Craft odds, craft costs and trade prices are not engine numbers. Read them from Craft of Exile, poe.ninja and the trade site when you build the lesson, and name the day in "facts".

## Case studies

- cases.md gives the Worth and Ticks lines from tools/engine/worth.lua and tools/engine/ticks.lua, with `CASE=` and the file name.
- A case study uses only lessons that the learner has done by then: part 1, then the topics before it.
- Case build 8 has two skill parts. "1 Projectile" gives the Hit DPS of the side bar, and "All Primary Projectiles" gives four times that.
- Case build 2: Brutal Restraint changes The Agnostic into The Traitor. Without the jewel, The Agnostic returns and the energy shield is 0. That is the 99.0%.
- Case build 6: PoB shows no change without Returning Projectiles. PoB does not count the projectiles that return.
