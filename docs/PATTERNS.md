# Patterns for a lesson

Copy the gold lesson of your type, then change it screen by screen. docs/plan/ gives the inputs. This file gives the form.

## The five types

| Type | Topics | Gold lesson | Diagram view | The first two questions |
|---|---|---|---|---|
| PoB | 1, 2, 14 | content/1.5.json | `tiles`, many controls | Read a box in PoB. Change a setting. |
| Damage | 3, 5, 12 | content/3.2.json | `sum`, `compare: "last"` | Read a row in Calcs. Change one thing. |
| Gems | 4 | content/4.9.json | `tiles`, one `choose` and one `switch` | Read a number. Swap a gem. |
| Trade-offs | 6, 7, 8, 9, 13 | content/9.1.json | `sheet` | Read what one item gives. Do the swap. |
| Craft | 10, 11 | content/11.1.json | `pool` | Read the tool. Wear the result in PoB. |

The topics are a start. When the plan of a lesson names another diagram, take the type of that diagram.

## The eleven screens

Each screen has 80 words at most. A question screen can have 110, because it also holds “What this asks”. A lesson has one idea.
1. **Idea**: one sentence that he can say aloud, then at most four lines. Each new term is in bold, once.
2. **Diagram**: he moves a control and reads a number. It shows the idea.
3. **Example**: three lines with engine numbers, then one result line.
4. **Build**: the import steps, and one number to check the import.
5. **Question 1, Find**: he reads one number or picks one choice. The page checks it.
6. **Question 2, Change**: he predicts, changes one thing and reads the result. The page checks it.
7. **Question 3, Compare**: a choice for the course character. Give a `guide` line: his reason goes to "My build guide".
8. **Question 4, Explain**: why, in his words.
9. **Question 5, Transfer**: the same idea on another build, skill or modifier.
10. **In your game**: one task and one rule. No number. Screen 11 is the end, and the page makes it.

## A question that says what it asks

The learner tested case study 1 and found one main problem: a question did not make clear what it asked. These five rules come from that test. The check demands the first two.

1. **The question stands in full, above the answers.** The page shows `ask` above the steps, and once more directly above the answers. The band holds only a short title that the page makes, such as “Question 2 of 5: Change”. So write `ask` as a whole question that he can read alone. It names the thing and the number: “Which part of this build deals most of its damage?”, not “What deals most of the damage?”.
2. **“What this asks” stands under it.** The field is `about`: one for each question of a lesson, and one for each question and each written answer of a case study. It has one or two short sentences. The first says what kind of answer fits: one number that he reads, a choice with two numbers, a reason without a number. The second names the wrong question that he could mix it up with. It never gives the answer away, and the check stops an `about` that holds the answer.
3. **The steps lead to the thing that the question asks for.** The last reading step reads the number that decides the answer. When a question asks where something comes from, the steps read that thing itself, not a total that it is a part of.
4. **Each number says what it is, beside the number.** Every `bars` block has a `title`, such as “Ignite DPS: the burn for each second”. A box on the map says “Ignite DPS: 1.76M becomes 5.49M”, not only the two numbers. When two numbers of an explanation have different kinds, say the kind of each one: a chance, an amount, damage for each second, the size of one hit.
5. **Explain a share with 100.** “Take an explosion of 100 damage. Without this line, only the fire part feeds the ignite: 35 of the 100.” Then compare two rows that differ in one thing only.

**The bad example: question 3 of case study 1, as it was.**
- The question: “Penance Brand has no fire damage of its own. Where does most of her fire come from?”
- The steps: untick Herald of Ash, read Ignite DPS, then the same with Anger and with Flammability.
- What happened: he chose the gem with the biggest fall of Ignite DPS, and needed three tries. Flammability lowers Ignite DPS by 28% and adds no fire at all. The steps answered another question: “what raises Ignite DPS the most?”.
- The repair: the steps now read “Source Fire” in the box Ignite of the Calcs tab, the fire damage of one explosion. “What this asks” says: “Find what adds fire damage to one explosion. Do not look for the biggest rise in Ignite DPS.” The bars show the same number that he read.

When a lesson or a case study is live, keep its `store` key, the count and the order of its questions, and the order of its choices. His saved answers use these places. The words of a question can change.

## Three builds in each lesson

A checked answer must not show before he works it out. So use three builds:
- **A**: version 1 of questions 1 and 2. It is the `build` of the lesson.
- **B**: version 2 of questions 1 and 2, for warm-ups and topic checks. The answers of A and B differ by more than 2%.
- **C**: the diagram and the example. When there is no third build, use a change that no checked question asks.

The gate stops a lesson when a screen or a diagram position shows an answer of question 1 or 2.

## The diagram

- Each position of the controls is one engine run. 24 positions is the most. Count them: 3 × 2 × 2 × 2 is 24.
- `choose` picks one option, `switch` is off or on, `slide` goes in steps. Only the options of the first control name a `build`.
- Give an option a `say` line when its result needs a reason. Write the reason and no number.
- `tiles`: one tile for each entry of `show`. Use it for one or more settings.
- `sum`: the first entry of `show` is the bar of the sum. The others are tiles. Use `compare: "last"`, so each move shows what it added.
- `sheet`: the swap sheet with all fixed rows, and `show: []`. Use it when one change moves many numbers.
- `pool`: one block for each modifier that can come. Each position needs a `pool` reading.
- `circle`: the area of one pulse, drawn to scale over an example pack. The first entry of `show` is the radius in metres. All entries of `show` are tiles below it. Lesson 3.11 has it.

## Numbers and words

- A number in text is a place such as `{base.hitDps}`. The answer of a question names a run: `now.hitDps`. It can be a difference: `with.dex - off.dex`.
- Every other digit needs an entry in `facts` with its source. This is true for a slot name such as Ring 2, and for an item level.
- In a Calcs step, tell him to set Socket Group first. The practice builds open on the first group.
- A new gem gets level 20 in PoB. A step must give the Level when the lesson needs another one.
- A lesson that uses another tool puts a link in a step. The card then says “Do this” and not “Do this in PoB”.
- A text for another tool goes in `copy`, with a label for its button. Lesson 11.1 gives a simulation this way.
- Numbers from Craft of Exile or a trade site go in the `key` only, with the day in `facts`. The marker passes a simulator result within 15%, and a price on the method.

## A good and a bad question for each type

**PoB**
- Good: “Which number stands in the box ‘Effect of Shock’?” He reads one place, and the engine has the number.
- Bad: “What does the Configuration tab do?” No place to read, and no number to check.

**Damage**
- Good: “Take one point with 16% ‘increased’ Lightning Damage. What does Hit DPS become?” One change, one number, and the lesson gives the reason.
- Bad: “Take three points and add Wrath. What is Hit DPS?” Two changes hide which one did what.

**Gems**
- Good: “Tick ‘Is Infusion active?’. What does the Effective Hit Pool become?” It tests the gem in the state that the fight has.
- Bad: “Which support gem is best?” The answer changes with the build, and the page cannot check it.

**Trade-offs**
- Good: “How much Dexterity does the ring in the slot Ring 1 give?” He must take the ring off and compare. That is the skill.
- Bad: “Is Berek's Grip a good ring?” It asks for a view. Ask what it costs her and what it gives.

**Craft**
- Good: “A Shadow Sceptre has item level 36. What is the ‘Type %’ of the prefix?” The tool shows it, and the engine has the same number from the weights.
- Bad: “How many Orbs of Alteration did you use?” The result is random. Ask it in question 3, where Claude marks the method.

## Before you push a lesson

Run the commands of CLAUDE.md: answers, check, build, walk with `SHOTS=folder`, then tools/ci/check.sh. Look at screen 2 in the pictures. When the steps use a window of PoB, do them one more way in the engine: lesson 11.1 checked “Craft item...” this way.

## A topic check

Add it to `check` of the topic in content/course.json after the last lesson of the topic is live. It is five entries, and the page #/check/<topic> makes the rest.
- `from` and `question` name question 1 or 2 of a lesson. The page asks version 2 of it, with its own build code.
- `lessons` are the lessons that he must do when he misses it. Each lesson of the topic stands under one entry. Choose the question that needs most of those lessons.
- Take questions that he cannot answer from the text of another one. A question that says “the last question” does not work here.
- Then run `npm run check`, `npm run build` and `npm run walk -- T1`, with the number of the topic.

## A case study

Copy content/cases/C1.json, then change it part by part. docs/plan/cases.md gives the inputs. content/case.schema.json holds the form.
- `runs`: each test is a list of changes to the build in `file`. `base` has no change. All the text can use every run: {noShield.raw.TotalEHP}. A raw name is a name in PoB's output.
- `questions`: 8 to 11 that the page checks. Each one has `ask`, the whole question, and `about`, what it asks. `sub` is one optional line of background between them. `answer` is `numbers` (one or two boxes to type in) or `choices` with a `rule`. `highest` and `lowest` let the engine decide. A choice can have its own `stat`, and a choice without a run says "the same". `fact` needs a source.
- `why` is a list of blocks: `text`, `bars`, `mix` (one strip with shares) and `list` (a large number, a name and a reason). `loss` in `bars` shows how much is gone against `base`. Each `bars` block needs a `title` that says what its numbers are.
- `boxes` and `map`: one box for each question. `until` is the name before the answer, and `secret` hides the picture. Neither may give the answer away.
- `written`: two answers at the end, each with `ask` and `about`. In case studies 2 to 10 they are questions 5 and 10 of the plan, so give each one a `topic` and a `box`. Together with the checked questions that makes ten.
- `store` is the browser key of his answers. Never change it after the case study is live.
- Short forms for numbers: |m is 5.49M, |K is 135k, |p is a share in per cent.
- Then add its line to `cases` in content/course.json, run `npm run answers`, `npm run check`, `npm run build` and `npm run walk -- C2`.

## The SSF section

docs/SSF.md has the rules, and docs/plan/ssf-README.md opens the plan. Step 23 finishes two gold lessons and writes their forms here. Until then:
- Topics S1 and S3 copy the PoB and the Damage lesson. Topics S2 and S5 copy the Trade-offs lesson. Topic S4 copies the Craft lesson.
- A number of a minion is a place such as `{base.minion.combinedDps}`. Say beside it that it is for one minion. "The damage of all minions" is that number times `{base.minion.limit}`.
- `{base.minion.all}` is that product, for a bar or an answer. A run of a skill without minions has no `minion`, and the check then stops the text.
- The odds of a craft are a reading in a run: `["odds", "Orb of Alteration", "Iron Hat", 14, "Prefix", "+1 to Level of all Minion Skill Gems"]`. The text then says `{craft.odds.tries}` for the average count of the currency, and `{craft.odds.chance|2}` for the chance in per cent. An answer from `odds` passes within 15% on the page. tools/engine/engine.lua, above `M.odds`, lists the methods.
- A list of texts in the last place means "any of these", so a list of tiers is "this tier or better". Work out a Regal Orb with the modifiers of the magic item after it: `..., "the text", ["the modifier that it has"]]`.
- A swap sheet of the section has the eight numbers for a minion build, then two minion rows. The page makes them when the runs have a minion skill.
- Question 3 of a craft lesson is the three-way choice: craft now, farm first, or wear something else. Its key holds the cost in materials from the engine and the gain from the engine.
- No screen has a price, a trade link or "buy" for an item. A fact about a source names its poedb page in `facts`.
- Good: "How many Orbs of Alteration does this prefix need on average on an Iron Hat of item level 14?" The engine has the number, and the tool shows it.
- Bad: "Is this helmet worth it?" Ask what it costs in materials, what it gives, and which of the three he chooses.
