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

Each screen has 80 words at most. A lesson has one idea.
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

## A case study

Copy content/cases/C1.json, then change it part by part. docs/plan/cases.md gives the inputs. content/case.schema.json holds the form.
- `runs`: each test is a list of changes to the build in `file`. `base` has no change. All the text can use every run: {noShield.raw.TotalEHP}. A raw name is a name in PoB's output.
- `questions`: 8 to 11 that the page checks. `answer` is `numbers` (one or two boxes to type in) or `choices` with a `rule`. `highest` and `lowest` let the engine decide. A choice can have its own `stat`, and a choice without a run says "the same". `fact` needs a source.
- `why` is a list of blocks: `text`, `bars`, `mix` (one strip with shares) and `list` (a large number, a name and a reason). `loss` in `bars` shows how much is gone against `base`.
- `boxes` and `map`: one box for each question. `until` is the name before the answer, and `secret` hides the picture. Neither may give the answer away.
- `written`: two answers at the end. In case studies 2 to 10 they are questions 5 and 10 of the plan, so give each one a `topic` and a `box`. Together with the checked questions that makes ten.
- `store` is the browser key of his answers. Never change it after the case study is live.
- Short forms for numbers: |m is 5.49M, |K is 135k, |p is a share in per cent.
- Then add its line to `cases` in content/course.json, run `npm run answers`, `npm run check`, `npm run build` and `npm run walk -- C2`.
