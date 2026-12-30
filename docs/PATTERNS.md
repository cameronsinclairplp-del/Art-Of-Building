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
- `pool`: PoB's list of modifiers, one block for each, as wide as its weight. Each option has a `pool` step. The block of the text in that step is bright, and `bright` in the diagram names it when it is not a modifier that he wants, such as “the weakest life tier”. With an empty text, no block is bright (S4.7).
- `sum`: the first entry of `show` is the bar of the sum. The others are tiles. Use `compare: "last"`, so each move shows what it added.
- `sheet`: the swap sheet with all fixed rows, and `show: []`. Use it when one change moves many numbers.
- `pool`: one block for each modifier that can come. Each position needs a `pool` reading.
- `circle`: the area of one pulse, drawn to scale over an example pack. The first entry of `show` is the radius in metres. All entries of `show` are tiles below it. Lesson 3.11 has it.

### A cause card

A cause card answers “why did this number move?” on screen 2. It shows the thing that a control changes: its picture, its name, its lines as PoB writes them, and a bar for each number that a line moves. docs/plan/ssf-causes.md has the cause test, the list of kinds and one row for each lesson of the SSF section. S1.1 is the gold lesson for an item with its sources, and S0.2 for an item without them.

**The lesson file.** `cause` names the card, with a `kind`.
- On an option of a `choose` control, or on a `switch` or a `slide` control. A switch has one cause for both positions, and the card then says “Off now”. An option of a slide can have its own cause too.
- One option can have a list of causes, when it changes two things.
- Each kind has its own fields. Its schema is in shared/cause/<kind>.js, and the gate checks it. `item` has `slot`, `picture`, `key`, `source`, `base` and `lines`.
- `key` is the text of the one line that her source is about, as PoB shows it. The page marks it “She chose this line”. Leave it out for a drop.
- `source` is the word of builds/README.md. `base` says where the base type comes from. `lines` says where the modifiers come from, and which of them she can plan. The three come together, or not at all. `say` and these texts count together for the 80 words of screen 2.
- `leaveOut` works for every kind: a list of numbers, such as `["maxHit.cold"]`, that the grey rows of this card leave out. Use it when a row would show the answer of question 1 or 2, as on the Sapphire Ring of S2.1.
- `picture` is the picture on poedb or poecdn. The button of the option shows it too.
- `say` is written from the card. Run `npm run answers` and `npm run build`, read the parts in src/made/lessons/, and name the part that gives the most. State only what the card shows, or what a script proved in the engine.

**The view.** A card needs the view `tiles`, `sum` or `sheet`, and one to five numbers in `show`. Each number has a link colour: a dot and a bar on the tile, and a dot and a bar on the part. Text keeps the colour of text. The five colours are in src/site.css, and they passed the palette check of the dataviz rules on both tile backgrounds. The gate stops a sixth number. In a `sheet`, the tiles of `show` and the card stand above the sheet. This is the second exception to “the topic colour plus greys” in docs/SPEC.md: the learner asked to see which line moves which number.
- Four or five tiles are one short line each on a phone. Their labels must fit in half a line: “Phys Max Hit”.
- Two or three tiles stand beside each other on a phone. A label of four lines is too long there: use a short one, such as “Hit DPS of one sentinel”.

**The page.** src/Cause.tsx has one form for every kind. The card of the control that he touched last is open. With more than one card, a row of small buttons opens the others. “Why?” on a tile makes the parts pale that do not move its number. “Why?” opens the card with the largest bar that goes the same way as the number: a tile that falls gets a loss, and a tile that rises gets a gain. `answers` in shared/cause/key.js decides this for the page and for the gate. A card with more than eight parts shows its six largest, and a button shows the others: “Show 5 more parts”. A part that the control changes always shows, and “Why?” shows every part. When another control is not at its start, or the same step changes another thing, the card says that its numbers count that too. The card of a switch that is off says that its numbers are for the switch turned on. A comma or a full stop stays on the line of its word button.

**The contract of a kind.** A kind is two files: tools/engine/cards/<kind>.lua and shared/cause/<kind>.js. Copy the kind `item`.
1. *The run.* `run(cause, ctx)` gives the steps of the engine run. The last step is `["card", kind, …]`. `ctx.others` has the changes of the other controls, `ctx.own` the changes of this position, `ctx.first` the changes of the start position, and `ctx.on` the changes that put the thing of a switch on. A kind that has no card at a position gives nothing back. There is one run for each combination of the other controls, because a card shows the state of the tiles. With more than 64 cards, the other controls stay at their start, and the card says so. The run has the name `cause/<control>-<option>-<number>` in marking/, and `@` with the positions of the other controls.
2. *The engine.* The Lua file gives a function that takes the engine `E`, and that function gives the reading. `E.reading()` is every number that a card can name: all of `E.stats`, the minion, and each row of the side bar of PoB (`side` for her, `minionSide` for the minion). Write the first reading in full as `now`. Write each other reading as `E.differs(now, E.reading()) or false`, so that marking/ stays small. `E.change(step)` makes any change of a lesson. The card can leave the build in pieces, because it is the last thing of its run. The file can call another card with `E.card("item", slot)`.
3. *The pack.* `card(cause, reading, {tiles, leaveOut, option, control})` gives the card as the page shows it: `name`, `picture`, `facts`, `needs`, `tag`, `title`, `lead`, `parts`, `note` and `where`. src/types.ts has the form. A part has `text`, `sub`, `d` (a share in per cent for each tile), `also` (grey rows “from … to …”), `gives` (amounts), `notes`, `chosen` and `tone`. `texts` names the fields of the lesson file that he reads, so that the gate counts their words. shared/cause/common.js has what every kind uses: `full`, `movesOf`, `alsoOf`, `givesOf` and `inOrder`.
4. A change of a file in tools/engine/cards/ makes only the results of that kind old. A change of tools/engine/engine.lua or answers.lua makes every result old, so a new kind goes in its own files.

**Rules for every kind**
- A bar is what the part gives, as a share of the number with the thing on. So the bars of one card compare. The longest bar of a card always fills its track, so the texts say “each per cent is a share”, and never “a bar is a share”.
- The parts stand in the order of their largest move, and the page gives each one a number. So the list is the order of worth.
- A part that moves no shown number says so, and it names what it does move. `alsoOf` has the list: a gem level, the life of one minion, block chance, a resistance with its maximum hit, the part of a resistance above the cap, an attribute with what her gems and items need, and the minion limit. In a `sheet` it also has the life cost, the life regeneration and the lowest resistance of a minion, so each row of the sheet that changes has its cause. When none of these moves, it takes Total Life, and then a row of the side bar with the name that PoB gives it. The names are the names of PoB: “Cold Max Hit”.
- When a control has two things to choose from, `say` must be true for each of them (S1.2). When a cause is not a line of the card, such as a passive point that raises the maximum resistance, `say` or the intro names it (S2.4, S2.5).
- No number of a card can be the answer of question 1 or 2. The gate checks each one.
- The fixed words of a card are word buttons where the lesson does not teach them. A word between `[[` and `]]` in `facts` is one too. So a card works in a lesson before S0.3.
- The gate has a waiting list, tools/site/causes.json. A lesson that is not on it must have a bar for each number that an option moves, and one of these bars must go the same way as the number. The gate checks each position in the marking, and the walk checks it on the page. A lesson with complete cards must leave the list. `list` there holds the lessons where a list of modifiers is the cause, each with its reason.

**The kind `item`**
- The engine takes each line off alone, then all lines, then the whole item. A line of an enchantment, such as an anointment, is a part too.
- The bar of a line is the fall of the number when only that line is off. The bar of the base type is what the item without modifiers holds, as a share of the number that she has now: `(off − bare) / now`. So the parts add up nearly to the whole item, and the card says that they do not add up exactly.
- The base type is the item without modifiers against the empty slot: its defences and its sockets. A ring has neither, so it has no such part. It shows the defences with no modifier. The text of the item in PoB shows more when a line adds armour or energy shield.
- Under the base type, the card lists what it gives her as amounts, such as “Block Chance: 33%”. These are her numbers, with her passive tree. A shield can give resistance there, because some points work only with a shield.
- A base type with sockets gets one fixed text: PoB keeps the gems of an empty slot, and the game does not.
- When an item has the same line two times, such as “Has 1 Abyssal Socket”, the first of the two is read with the second one off. So the two bars add up.

**A thing that comes on.** The rule of a bar has one more case. When the thing is on, or was there, at the start, a bar is a loss, as a share of that number. When it comes on, a bar is a gain with a plus, as a share of the number at the start. So a card always compares with the number that the tile compares with: “+71% from the start” on the tile of the Granite Flask, and “+71%” on its card. `comesOn` and `gainsOf` in shared/cause/item.js do this, and the kinds below use them. A number that is zero at the start has no per cent: its bar is a share of the new number, the note says so, and the tile says “from 0 at the start”.

**The kind `line`** (gold lesson S4.2)
- One item, when a control puts lines of it on or takes them off with `setLine`. The fields are those of `item`. The lesson file does not name the lines: the card finds them in the changes of the control, and marks them “This switch” or “New at this step”. The same card fits a craft with steps, on a `choose` or a `slide` control.
- A bar is what that one line gives, on the item as it stands now. A line that is not on the item now is pale and has no bar.
- The base type is a part only at the step where the item is new. Take a real base type at the start of a craft, not an empty slot.
- Good `say`: “This line moves all three numbers: one more level, one more weapon, and stronger weapons.” It says what the bars show together. Bad: “This line is very strong.” It names no number, and the learner cannot check it.

**The kind `swap`** (gold lesson S3.7)
- A new item takes the place of an old one. `old` is the picture of the old item. The start option of the control must change nothing. An option that changes a belt and its jewels has a list of three causes: `Belt`, `Belt Abyssal Socket 1` and `Belt Abyssal Socket 2`.
- The bar of a line that comes is a gain, read on the new item. The bar of a line that leaves is a loss, read on the old item before the swap. A line on both items has no bar, because it did not change. A base type on both items has a bar only for its sockets and its quality: the engine reads the new item with those of the old one. Every bar is a share of the number before the swap. When a line that leaves takes Strength, Dexterity or Intelligence below her need, its grey row names the need.
- Two lines of one resistance can pass the cap together. Each one alone then shows less than its worth, and `say` must tell it, as the ring of S3.7 does.
- Good `say`: “The pool falls, because the chaos resistance of her old pair leaves.” The part with the largest bar says the same. Bad: “The new gloves are worse.” It gives no cause.

**The kind `flask`** (gold lesson S4.8)
- One flask, with a tick for “in use”. The card sets the tick itself. A normal flask has one part, its base type. A prefix or a suffix is a part of its own.
- A bar is what the part adds while the flask is in use. Under it stands what she gets as an amount, such as “Armour: 2,535”. It can be more than the text of the flask, because her passive points work on it too.
- Good `say`: “Her passive points and her golem make it larger than the text of the flask.” A script in the engine proved it. Bad: “Always use this flask.” That is advice, not a cause.

**The kind `guardian`** (gold lesson S5.4)
- The items of the change `guardian`, so the lesson file names none. With one item, each line is a part. With more, each item is a part, and the card quotes the lines of it that count. `pictures` has a picture for each item by its name, and “Animate Guardian” there is the picture of the card.
- A bar is what the part gives to her numbers: the weapons, or her pool. What helps only the guardian stands in the grey rows, such as “Life of the guardian”.
- Good `say`: “Two lines help the weapons. The stronger curse gives a little more than the 18% increased Damage.” Bad: “The staff makes the guardian strong.” The numbers on the tiles are not the guardian's.

**The kind `group`** (gold lesson S0.5, and S1.3 for several gems on a slide)
- `{"kind": "group"}` on a switch, a choice or a slide that takes gems out, puts them in, or swaps them. `gem` names the gem, or a list of gems. After a swap, it is the gem that comes in. `picture` is optional, because shared/cause/gems.js has the picture of every gem of the nine stages. A gem that is not in its table stops the build: read the address on poedb and add it there. `source` and `from` come together, and say where she gets the gem.
- Each support gem of the socket group is a part, with its lines. The engine takes each gem off alone, with the others on. The bar of a gem is the fall of the number then, as a share of the number with all of them. So a card is the same at each position, and only the marks change: “This gem is out”, “This gem comes in”, “This gem leaves”. After a swap, the bars of the gem that comes in are gains, and the card names the gem that it replaces. The bar of that gem is a share of the number just before it came in, and the note says so.
- PoB counts only the highest level of one support. When an item gives the same support at a higher level, her own gem shows no bar, so `say` gives this reason (S5.3).
- PoB says which skill a support gem helps. When the group does not hold the main skill, the card says so, and the grey rows give a number of the skill that the gem helps, such as “Life of one Raised Zombie”.
- A good `say`: “This gem is linked with Absolution too. It gives almost as much as Physical to Lightning, and it takes life from the sentinel.” It compares the gems, and the card shows each half.
- A bad `say`: “The sentinel loses damage.” The tile says that already.

**The kind `gem`** (gold lesson S1.2)
- `{"kind": "gem"}` on a control with `gemLevel` or `main`. `gem` names one gem when the main skill is another one, or a list of gems when one control sets the level of several. `picture`, `source` and `from` work as in `group`.
- *A level.* Each line that differs between the two levels is a part, and the level of the minion is one too. The engine gives the gem one line of the other level at a time. When all the lines together do not give the number of the tile, the build stops.
- *A main skill.* The parts are the minion limit, one minion against one minion with no support gem, each support gem that stops to help, and each one that starts.
- The bar is what this part moves from the start of the control to this position. So it has the sign of the tile, and a higher level is a gain. This differs from `group`, where a bar is always a fall. The start position has no card, so its `say` stands alone.
- A `say` of the slide stands under each main skill. So it names the skill, or it is true for all of them.
- A good `say`: “Of all its lines, the limit costs her weapons the most. A zombie loses more with the level of the minion.”
- A bad `say`: “They have no good support gems, so their damage is low.” The card shows that they also have a lower limit, and that one of them deals less with no gem at all.

**The kind `point`** (gold lesson S2.4)
- `{"kind": "point", "point": "Commander of Darkness", "picture": "https://…"}`. `point` is the name in PoB, or the number of the point. The clicks come from the options of the control. The start option has no card.
- The parts are the lines of the point, and the lines of the small points on the way to it. The engine takes each line off alone.
- A bar is a share of the number that the tile starts from, so it compares with the per cent on the tile.
- A line that waits for a box of the Configuration tab says so, with the name of the box. A line that PoB cannot read says that too.
- Good `say`: “The damage comes from the small point before it. The notable itself needs corpses, and PoB counts none here.” Bad: “This notable gives damage.” The bars show that the notable gives none.

**The kind `setting`** (gold lesson S3.2)
- `{"kind": "setting", "box": "multiplierWitheredStackCount"}`. `box` is the name that a run uses in `["config", box, value]`. An option can change other things too: the card then shows only the box.
- There is one part, “From … to …”, because a box is one thing. The help text of the box in PoB stands with it.
- The bar is the whole change, as a share of the number that the tile starts from.
- Good `say`: “15 is the maximum. Hits and poison rise together, because both are chaos damage here.” Bad: “This gives a lot of damage.” It gives no reason.

**The kind `build`** (gold lesson S0.1)
- `{"kind": "build", "from": "builds/ssf/ssf-60.xml", "pictures": {"Body Armour": "https://…"}}` on an option with a `build`. `from` is the build that it stands against. An option with that same build has no card. A key of `pictures` is a slot in PoB, and it must be different in the two builds.
- The parts are her level, her passive tree, her gems, each box and each slot that differ. The engine puts ONE of them back to the old build, and reads the numbers.
- A bar is that change, as a share of the number that the later build shows. A minus: she has less without the new part. So this bar does not compare with the per cent on the tile. The other way does not work: one new part in the old build explains only little of a large step.
- The parts that move no shown number are one last part together.
- The small rows go from the number without the change to the number with it, as “becomes” does. When the box “Is the enemy a Boss?” moves the Effective Hit Pool, the card says that she is not tougher. The kind `setting` says it too.
- In a diagram about `treeDiff.new` and `treeDiff.gone`, the same kind lists the notables, the masteries and the small points that come and leave. A bar is then a share of the points that come, or of the points that leave.
- Good `say`: “Her passive tree gives the most new life, and her body armour the most energy shield.” Bad: “Her new gems give a little.” A different main skill changes many things at once, so read the bar before you write.

## The word button

On a lesson, a case study, a topic check and the starter lesson, a word of the Glossary has dots under it at its first use on a screen. It is a button. A click opens its meaning under the same text, and a second click closes it. The page makes the buttons, so a lesson file needs nothing for them. `shared/words.js` finds the words.

- **No button for a word that the page teaches.** These are the words of its `terms` and its `again`. A warm-up comes from another lesson, so there the page teaches nothing.
- **Once on a screen.** The first text that has the word gets the button. A new screen starts again.
- **Not in these places:** the name of a control, a button, a choice, a link, the boxes of “Check the import”, and a title. The one title with buttons is the sentence of screen 1, because it teaches.
- **A name is no button.** “Chance to Poison” is a gem and “Minion Damage” is a support gem, so the words inside them have no dots. The page takes the names from the pictures of the lessons, and sees a name by its capital letters.

Some words of the Glossary are everyday words too. They are a button only where they have the meaning of the Glossary:

| Word | A button in | No button in |
|---|---|---|
| more, less, increased | “more” in quotation marks, and a line of the game: 40% less Critical Strike Chance | “she has more life” |
| link | links between sockets or gems: “six links”, “a linked gem” | the verb: “then link them” |
| tab | “open the tab” | “the Items tab”, because the name says it |
| slot | “an empty slot” | “the slot Helmet” |
| tier | “the best tier” | “a map of tier 16” |
| area | “area damage”, “an area skill” | a place of the game |
| block | “block chance”, “chance to block” | the verb |
| mark, class, swap, trigger, flask, armour | the word of the Glossary | the marks of an exam, the class of an item, “weapon swap”, a check with the name Trigger, “Flask 2”, “body armour” |

When a button stands where it says nothing, or a word has none where he needs it, change `EVERYDAY` in shared/words.js and this table. `npm run walk` opens and closes one word in each lesson, with the mouse and with the keyboard. S1.1 must have one.
- A word that no lesson explains, such as an orb, the Labyrinth, a mastery or the weapon swap, gets its button from “SSF section words” in GLOSSARY.md. “Orbs of Alteration” finds “Orb of Alteration”.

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
- `runs`: each test is a list of changes to the build in `file`. A run with `build` uses another build, as SC3 does for ssf-95 in its marking facts. `["minionItems", "Animate Weapon of Ranged Arms", "Default"]` chooses the item set of a minion that wears items. `base` has no change. All the text can use every run: {noShield.raw.TotalEHP}. A raw name is a name in PoB's output.
- `questions`: 8 to 11 that the page checks. Each one has `ask`, the whole question, and `about`, what it asks. `sub` is one optional line of background between them. `answer` is `numbers` (one or two boxes to type in) or `choices` with a `rule`. `highest` and `lowest` let the engine decide. A choice can have its own `stat`, and a choice without a run says "the same". `fact` needs a source.
- `why` is a list of blocks: `text`, `bars`, `mix` (one strip with shares) and `list` (a large number, a name and a reason). `loss` in `bars` shows how much is gone against `base`. Each `bars` block needs a `title` that says what its numbers are.
- `boxes` and `map`: one box for each question. `until` is the name before the answer, and `secret` hides the picture. Neither may give the answer away.
- `written`: two answers at the end, each with `ask` and `about`. In case studies 2 to 10 they are questions 5 and 10 of the plan, so give each one a `topic` and a `box`. Together with the checked questions that makes ten.
- `store` is the browser key of his answers. Never change it after the case study is live.
- Short forms for numbers: |m is 5.49M, |K is 135k, |p is a share in per cent.
- Then add its line to `cases` in content/course.json, run `npm run answers`, `npm run check`, `npm run build` and `npm run walk -- C2`.

## The SSF section

docs/SSF.md has the rules, and docs/plan/ssf-README.md opens the plan. The section has two gold lessons of its own, and both are craft lessons.

| Form | Gold lesson | Diagram | The first two questions |
|---|---|---|---|
| A stage and its first craft | content/S2.2.json | `pool`: one `choose` for the base type, one `slide` for the item level | Read the tries in the calculator. Take the crafted line off her item in PoB. |
| A craft with a bench line that needs an unlock | content/S4.2.json | `tiles`: one `switch` for each line of the finished item | Read the tries in the calculator. Make her item the craft in PoB. |

- A lesson of topic S4, and each lesson whose plan says "Gold lesson: SSF craft", copies S2.2. Copy S4.2 when the item also gets a line from the bench.
- Every other lesson copies the gold lesson of its type from the table at the top: topics S1 and S3 the PoB and the Damage lesson, topics S2 and S5 the Trade-offs lesson. It then follows "Every lesson of the section" below.

### Topic S0: a word again, and every click

Topic S0 is for a learner who has not read a build in PoB. A later lesson of the section can use its first two rules.

- **`again`** is a list beside `terms`: words that a lesson of topics 1 to 14 defines, and that this lesson explains again. Write the meaning in one sentence at the first use, with the word in bold: “A **tab** is one page of PoB.” The word then has no button on this page, and the text file of the topic lists it with its Glossary meaning, for the deck. The check stops a word that no lesson of topics 1 to 14 defines, a word that also stands under `terms`, and a word that is not in bold in the text.
- **Every click stands in a step.** Question 5 is the exception: he does the test of question 2 again with fewer steps.
- **15 minutes.** Questions 1 to 4 use one stage build, version 2 and question 5 use a later one, and the diagram and the example use a third one.

| Form | Lesson | Diagram | The first two questions |
|---|---|---|---|
| PoB | S0.1, S0.4, S0.5 | `tiles`, one `choose` that names a build or takes one thing out | Read one row of the side bar or one group. Take one item off, or untick one gem. |
| Trade-offs | S0.2 | `tiles`, one `choose` with the slots. A swap sheet has too many numbers here. Each slot shows its item on a cause card, without the sources. | Read the item. Take it off. |
| Craft | S0.3 | `pool`, one `slide` for the item level | Read the prefix in the item window. Put a suffix on a free place. |
| Damage | S0.6 | `sum`, one `switch` for the “increased” line and one for the “more” gem | Read the “more” line. Take the “increased” line off. |

- `["minionIncreased"]` in a run reads the sum of “increased” damage of one minion of the main skill: `{run.minionIncreased}`. In a `sum` diagram it is the last change of each position, so put it in every option of the last control.
- **A “Prefix:” or “Suffix:” box joins the tiers of a modifier.** With more than one tier, the row says “+#% to Fire Resistance”, and the slider “Roll:” below the box sets the tier and the value. A new choice starts in the middle. The far left is the lowest tier at its lowest value, and he can reach that place exactly, so a checked answer uses it. The slider offers every tier, also a tier that needs a higher item level than the item has. A pointer on the slider shows the name of the tier and “Level:”. A modifier with one tier keeps its whole text in the row.
- **When fire, cold and lightning have the same maximum hit, PoB shows one row for the three: “Elemental Max Hit”.** From level 36 the stage builds are like that. Ask for “Cold Max Hit” only when the three differ.

### Every lesson of the section

- `build.file` is a stage build: `builds/ssf/ssf-24.xml`. Version 2 of questions 1 and 2 is the next stage: each of its runs says `"build": "builds/ssf/ssf-36.xml"`. The page then gives the code of that build and says "This question uses its own build. Import it first."
- The diagram and the example use a third stage, or a change that no checked question asks. In a `switch` or `choose` diagram, the options of the first control name that build.
- Her own Hit DPS is 0. A number of a minion is a place such as `{base.minion.hitDps}`. Say beside it that it is for one minion. `{base.minion.limit}` is how many she has at one time, and `{base.minion.all}` is the damage of all of them, for a tile or an example. A run of a skill without minions has no `minion`, and the check then stops the text.
- A checked answer is a number that PoB shows, so it is the number of one minion. He reads it under “Minion:” on the left side of PoB. A Sentinel of Absolution has the row “Hit DPS”: `minion.hitDps`. An Animated Weapon poisons, so its row is “Total DPS inc. Poison”: `minion.combinedDps`. Write the label of the answer as PoB writes it.
- **The row “Poison DPS” under “Minion:” is one poison.** `minion.poisonDps` is all poisons of one minion together, so it is not that row. A question about all poisons says: Total DPS inc. Poison less Hit DPS. A minion that also ignites, such as the Raging Spirit of ssf-12, has no row “Total DPS inc. Poison”: its rows are “Combined DPS” and “Total DPS inc. Ignite”.
- **“Copy build code” gives the build of the first run of a version.** When the runs of a question use two builds, list a run of the build that the steps change first.
- **A wand comes off only against a white wand.** PoB also takes it out of the hands of the Animated Weapons, so an empty hand shows too much (S4.2, S2.6).
- **Two gems in one test have the same level and quality** (S3.3). **A bench line needs an item without a modifier of its group**: PoB takes two mana regeneration lines on one ring, and the game does not (S1.5).
- **A new item set becomes hers when she chooses it.** After “New” and the items, a step says to choose the Default set again (S3.6, S5.4).
- **The guardian gets its item set at Main Skill**, on the left side of PoB, and not in the Skills tab. Before that it wears her items, so an aura helmet on her counts two times. A run that puts Leer Cast on her also has `["guardian"]`, which gives the guardian an empty set.
- **Several items of a second build** come from the Compare tab: “Import...”, then Items, then “Equip” in the row. Ctrl+C holds one item only. After Ctrl+V the button is “Add to build”.
- **An item that leaves takes everything with it**: the gem in the socket of a ring, or the other lines of a jewel. A run that adds a line to a full jewel shows too much.
- **A jewel comes off in the Items tab.** A click on its socket in the Tree tab takes the point out.
- “Total DPS inc. Poison” has a full stop inside. Keep it out of `about`, which has two sentences at most.
- A stage build from step 22 holds its magic and rare items in the crafted form. He double-clicks the item and sets a “Prefix:” or “Suffix:” box: “None” takes the line off, and the text of a modifier puts it on. Then he clicks “Save”. In the run, `["setLine", "Helmet", "the old text", ""]` takes a line off, and a new text in the last place puts one on. The item of level 95 is a plain item without these boxes.
- A socket of the colour of its gem gives the gem quality in PoB. So “take the item off” loses more than “take the line off”. Ask for the line when the lesson is about the line.
- The source of an item stands in builds/README.md, in the table of its stage: drop, vendor, vendor recipe, quest, crafting bench or craft, with the area and the text of the craft. A question about a source is a choice with `rule: {"fact": n, "source": "https://..."}`. `n` is the place of the right choice, and the first choice is 0. The source is the poedb page of the recipe or the area.
- A fact about the game that the engine does not hold names its poedb page in `facts` and in `sources`. Read the page when you build the lesson. The wiki refuses scripts, so poedb is the source.
- No screen has a price, a trade link or “buy” for an item. A cost is a count of materials.
- A swap sheet of the section has the eight numbers for a minion build, then two minion rows. The page makes them when the runs have a minion skill.

### A craft lesson: what both forms share

- The odds of a craft are a reading in a run: `["odds", "Orb of Alteration", "Iron Hat", 14, "Prefix", "+1 to Level of all Minion Skill Gems"]`. The text then says `{craft.odds.tries|0}` for the average count of the currency, and `{craft.odds.chance|2}` for the chance in per cent. `["pool", "Iron Hat", 14, "Prefix", "the text"]` gives `pool.count`, `pool.share`, `pool.weight` and `pool.total`. tools/engine/engine.lua, above `M.odds`, lists the methods: the Chaos Orb and each essence are there too.
- A list of texts in the last place means "any of these", so a list of tiers is "this tier or better". Work out a Regal Orb with the modifiers of the magic item after it: `..., "the text", ["the modifier that it has"]]`.
- Question 1 reads the tries in the Craft of Exile calculator, and its answer is `now.odds.tries` with the label "Tries". The page passes it within 15%. Its `why` uses `pool` to say where the number comes from.
- Both versions of question 1 must differ by more than 15%, or the gate says that they have the same answer. Two item levels of a wand are too close: S4.2 takes the Chaos Orb on a rare wand for version 2.
- Make the link in a new session browser, and read the page before you write the step. The form of the link: `https://beta.craftofexile.com/?game=poe1&group=G&class=C&item=I&method=M&flags=&details=D&reqs=R`. D is the base64 text of `{"i": the metadata name, "l": the item level, "r": "normal", "magic" or "rare", ...}`, and R names the modifier group. Method `0` is the emulator, `0,1,0` the Orb of Alteration and `0,5,0` the Chaos Orb. Copy a link from S2.2 or S4.2 and change those parts. Known parts: helmet group 9 (Iron Hat class 69, item 1015; Iron Circlet class 71, item 1043), one-handed weapon group 17 (Convening Wand class 123, item 417), shield group 16 (Bone Spirit Shield class 117, item 958). "+# to Level of all Minion Skill Gems" is modifier group 945.
- The number that the calculator showed goes in the `key` with its day in `facts`: "the calculator gave 1 out of 57 tries". It never goes in a checked answer.
- Question 3 is the three-way choice: craft now, farm first, or wear something else. Its `key` holds the cost in materials from the engine, the number in PoB from the engine, and one honest reason for each of the three. Its `guide` line starts "I craft … now, farm first or …, because…". The key ends: "It has no price."
- Question 5 plans the same craft on another item. Its `key` names the four steps of docs/SSF.md: craft by hand in the emulator, find the odds in the calculator, count the materials, wear the item in PoB and choose.
- A step with a link makes the card say "Do this", and the card then has no build code. So a question is in PoB or in the tools, and not in both. A question on its own build must be in PoB.
- Do the PoB steps one more way in the engine before you push: set the box of the item window in a Lua script, save, and compare the number with the run. Both gold lessons passed this.

### Form 1: a stage and its first craft (S2.2)

How the screens divide the idea "one cheap line, on a low item level and the right base type":
1. **Idea**: what the stage changes (the new skill), the line that the craft gives, why a low item level is cheap, and "the cost is a count of materials".
2. **Diagram**: the prefix list. The first control says `["baseType", "Iron Hat"]`. The second says `["pool", "", 14, "Prefix", "the text"]`: the `""` takes the base type of the first control. Show `pool.count` and `pool.share`. Each `say` gives the reason, and no number.
3. **Example**: the other base type at two item levels: count, share, chance, tries. The result line says what she does with it.
4. **Build**: the stage build, and the number of one minion.
5. **Question 1**: the tries on the base type of question 3, at the low item level. Version 2 is the item level of the stage.
6. **Question 2**: take the crafted line off her item, and read the number of one minion. This is the gain of the craft, read backwards.
7. **Question 3**: the white item dropped. He crafts it by hand in the emulator, and takes the cost from question 1 and the gain from question 2.
8. **Question 4**: why one base type is cheaper, and what each base type needs from her: level, attributes, socket colours.
9. **Question 5**: the same craft for another character or slot, at two item levels.

- Good question 2: "Take the prefix ‘+1 to Level of all Minion Skill Gems’ off her helmet. What does the Hit DPS of one Sentinel of Absolution become?" One box in PoB, one number, and the `why` names the gem level.
- Bad question 2: "Take off the helmet. What happens?" The socket colours go too, and no number is asked.

### Form 2: a craft with a bench line that needs an unlock (S4.2)

How the screens divide the idea "the orbs give the line that the bench cannot give, and the bench gives one line more":
1. **Idea**: how much the slot holds, the line from the orbs with its item level, what the bench cannot give, and the two rules of the bench: one line to an item, and it must learn each line first.
2. **Diagram**: the finished item of level 95, one `switch` for each line, all with `"start": 1`. "Off" takes the line off with `setLine`. Show `minion.all`, `minion.limit` and `minion.gemLevel`. A line that moves no number in PoB stays in, and its `say` tells why: PoB counts Bone Offering as active with the trigger and without it.
3. **Example**: the same item: without the item, and without each line alone, in per cent of the damage of all minions.
4. **Build**: the stage that makes the craft.
5. **Question 1**: the tries for the line from the orbs.
6. **Question 2**: make her item the craft, the line from the orbs alone, and read the number of one minion. Often the craft alone is below her item. Say so in the `why`.
7. **Question 3**: add the bench line in PoB: “Add modifier...”, then “Crafting Bench”, then the line, “Add” and “Save”. The key names the cost of the line and the place of its recipe from poedb, Crafting Bench: the columns “Require” and “Unlock”. "Farm first" is also "find the recipe first".
8. **Question 4**: what the bench cannot give, and what her one bench line gives up. He takes the bench line off with “Remove” and adds the other one. PoB lets an item have two bench lines, and the game does not, so the step takes one off first.
9. **Question 5**: the same craft on another slot, with a bench line for that slot. He reads “Require” and “Unlock” on poedb.

- The bench list of PoB leaves out a line that the item already has as a prefix or a suffix. So set the boxes first, and then click “Add modifier...”.
- In a run, a bench line is `["setLine", "Weapon 1", "", "{crafted}Minions deal 50% increased Damage"]`. PoB takes the middle of the range, so (45-54)% is 50%.
- Good question 3: "She is level 80. A white Convening Wand of item level 77 dropped. Does she craft it now, farm first, or keep her wand?" Each of the three has a number, and "keep her wand" can be right.
- Bad question 3: "Which bench line is the best?" The trigger shows no number in PoB, so the page cannot rank it. Ask what she gives up for it.
