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
