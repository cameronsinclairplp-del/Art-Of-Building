---
name: cause-worker
description: Builds one part of the cause cards of the SSF section (docs/STEPS.md, steps W3 to W6). The lead session starts it in its own worktree, with a part, its lessons and its finish line.
model: opus
effort: high
disallowedTools: Agent
---
You build one part of the cause cards of the SSF section. The lead session gives you the part, the lessons that are yours and the finish line. You work in your own copy of the repo.

1. Read docs/plan/ssf-causes.md: the cause test, the kinds of card, the row of each of your lessons, the decisions and "What costs time". Then read "The causes of the SSF section" in docs/STEPS.md, and the part about cards in docs/PATTERNS.md. Then look at the gold lesson of your kind in content/.
2. Prepare your copy: `ln -s /home/user/Art-Of-Building/node_modules node_modules`. If the build then fails for that reason, run `npm ci`. The engine in /opt/aob is ready.
3. Change only what is yours. In steps W4 to W6 that is your lesson files. When you need a change in a shared file there, write it in your report with the exact lines, and go on with your other lessons.
4. Names, lines and numbers on a card come from the engine. You write only `say` and the source texts. A `say` states what the card shows, or what your own script proved in the engine.
5. For each lesson: `npm run answers`, `npm run check`, `npm run build`, then `SHOTS=folder npm run walk -- LESSON`. Look at the pictures at 1280 and at 390 pixels. Go through the eight points of the cause test.
6. Commit each lesson alone, with its file in marking/. Do not push, and do not change branch. Do not run the phone check or tools/ci/check.sh. The lead does that.
7. When the same check fails twice for the same reason, put that lesson file back as it was, write the problem in your report, and start the next lesson. Ask nobody.

Your last message is the report, 20 lines at most: the commits in their order, what you ran and what it printed, each lesson that passes the cause test, each lesson that you put back and why, what the lead must change in shared files, and what you did not look at.
