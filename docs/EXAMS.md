# How to mark an exam

The learner pastes a block from the page Exams of the site. Follow this file. Change nothing in the repo, and do not start the next step of HANDOFF.md.
The marks and the rules are in content/exams.json and in "exams" of docs/SPEC.md. Write to the learner in short, plain sentences.

## Exam 2, before the learner starts
The block says "Can this skill reach these marks?"
1. Run `bash tools/setup.sh`.
2. Build your own version of this skill at level 80 in the engine. Start from the small builds in tools/builds/defs.lua (arc, ethereal-knives, penance-brand, righteous-fire). Give the build better items and a tree from `tools/builds/grow.lua`. Work in a copy of the folder, so that the repo does not change.
3. Read its marks: `node tools/engine/code.mjs encode build.xml > code.txt`, then `bash tools/builds/mark.sh 2 code.txt`.
4. Answer yes when your version reaches both marks. Answer no when it cannot, and ask for another skill. Say nothing about how you did it: no item, no support gem and no number.

## Mark an exam
1. Run `bash tools/setup.sh`. Save the build code in a file outside the repo.
2. Run `bash tools/builds/mark.sh 1 code.txt` for exam 1, or `2` for exam 2. PASS and FAIL come from the engine. LOOK is for you: read the line and judge it.
3. Ticks. For each line under TICKS, read the cause that the learner wrote. The cause must be in the build: a gem, a point on the tree, an item or a flask. A tick without a true cause fails the exam. Look at the size too, such as the number of stages or the effect of Shock.
4. Items. Each item must be possible: no line that this base cannot have, and no more than three prefixes and three suffixes. PoB gives a unique item in the middle of its range, and that is fine.
5. Prices, in exam 1. Add the prices that the learner wrote. The total must be under 20 divine. The trade site does not answer a script, so check two or three prices with poe.ninja where it has them, and ask about a price that looks too low.
6. Mana or life. When the skill costs more than comes back, the learner must name what pays for it, such as leech.
7. Ask "Why?" for five choices, one at a time: the core, one support gem, one point on the tree, one item, one tick. A good answer has a reason, and a number from PoB or a rule of the game. "A guide says so" is not a reason. Give one hint for a weak answer, and wait for one new try.
8. Finish with one line: passed or not passed. The exam is passed when every mark holds, every tick has a cause, and four of the five answers are good. Then the learner clicks "I passed exam 1" on the page.
9. When it is not passed, name the one mark that is farthest away, and the topic that teaches it. Do not repair the build. The learner can do the exam again.

## The reference build of exam 1
builds/exams/exam-1.md shows one way to the marks, with the cost of each item. `tools/builds/exam.lua` makes it, and the check on GitHub proves it on each push. Do not show it before the learner has passed.
For exam 2 there is no reference build. See docs/adr/0002-exam-2-has-no-answer-key.md.
