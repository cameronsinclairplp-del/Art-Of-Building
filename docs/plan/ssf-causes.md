# The cause on every diagram of the SSF section

Planned on 29/12/2026. The steps are W1 to W6 in docs/STEPS.md. This file has the reason, the test, the kinds of card, one row for each of the 39 lessons, and the decisions that are already made. Ask the learner nothing.

## What the learner asked

He did screen 2 of lesson S1.1 and saw the numbers fall, but not why. His words: he needs a reference point in front of him, so that he can see which modifiers make the numbers move. "Number down because no item on" is not enough. He likes the tiles, the pictures from the game and the colours.

Lessons S1.1 and S0.2 have the answer for an item: the item card. docs/PATTERNS.md, "A cause card", describes it. This plan gives every diagram of the section the same answer, for an item, a gem, a passive point and a setting.

## The cause test

Screen 2 of a lesson passes when all of this is true. The steps call it "the cause test".

1. Each option that moves a shown number shows the thing that changed: its picture, its name, and its own lines as PoB writes them.
2. Each part that moves a shown number has a bar in the colour of that number. "Why?" on a tile leaves only its parts bright.
3. A part that moves no shown number says so. It names what it does move, as "from … to …", when the engine knows.
4. The parts stand in the order of their largest move.
5. `say` names the part that gives the most. It states only what the card shows, or what a script proved in the engine.
6. Nothing on a card is typed by hand, except `say` and the source texts. Names, lines and numbers come from the engine.
7. A word that the lesson does not teach is a word button. The page does this itself for a fixed text inside `Rich`.
8. The card is easy to read at 390 pixels and at 1280 pixels, light and dark. tools/site/look.mjs finds no problem, and the lead looked at the pictures.

A check cannot see that a card is hard to read. On S0.2 the pictures showed four faults that every check passed: defences with the item's own lines in them, a fall of 35% with no cause (the chance to block), three numbers on three different heights, and a word meaning pressed into the head of the card.

## The kinds of card

A card has one form: a head (picture, name, facts), parts with bars and grey rows, and a note. Only the engine reading and the parts differ. A lesson file names the card under `cause` with a `kind`.

| Kind | The thing | Its parts | The engine does | Gold lesson |
| - | - | - | - | - |
| `item` | One item comes off (`takeOff`) | Each line, and the base type | Each line off alone, all lines off, the slot empty. This exists. | S1.1 with sources, S0.2 without |
| `line` | Lines of one item go off or come on (`setLine`) | The same item. The lines of this control have a mark, and the others keep their bars. A line that is off now is pale, with no bar. A line that comes on is "new", and its bar is the gain. | The reading of `item`, on the item with the line on | S4.2 |
| `swap` | Another item goes on (`borrow`, `unique`, `equip`) | Two items side by side: lines that leave, lines that come, lines in both | The reading of `item` for the old item, and for the new one after the swap | S3.7 |
| `flask` | A flask is in use (`flaskOn`) | Each line of the flask and its base type, as a gain | The reading of `item` with the flask on | S4.8 |
| `guardian` | Items of the Animate Guardian (`guardian`) | Each item, then its lines. A line that PoB does not count says so. | Each item on the guardian alone | S5.4 |
| `group` | Gems of one socket group go off or come on (`gemOff`, `swapGem`) | Each support gem of the group. A gem that supports another skill says which one, and has no bar. | Each support gem off alone | S0.5, S1.3 |
| `gem` | One gem changes its level, or the main skill changes (`gemLevel`, `main`) | The lines of the gem at that level, from `gemText` | The gem at both levels. One line off alone where the engine can do it cleanly. | S1.2 |
| `point` | A passive point (`click`) | Each line of the point | The point off, and each line off alone where the engine can do it | S2.4 |
| `setting` | A box of the Configuration tab (`config`) | PoB's own label, its section and its help text. The bar is the whole change. | The box at both values | S3.2 |
| `build` | Two stage builds | Her level, her passive tree, each slot with another item | Each difference put in alone. What is left is one part, "The rest". | S0.1 |
| `list` | A list of modifiers (`pool`, `odds`) | No card. The list is the cause. | Nothing new | S2.2 |

Rules for all kinds:
- A bar is a share of the number that its tile starts from. A thing that is on at the start and comes off (an item, a line, a support gem) shows its fall. A thing that comes on (a flask, a new item, an item of the guardian, a point, a box, a gem level) shows its gain. So the card and the tile say the same number. The kind `build` is the exception: it puts one old thing back into the later build, and its lead says so. The bar is the same when the switch is off, and the card then says "Off now".
- A card is read in the state that the tiles show. So a diagram has one card run for each combination of its controls. A diagram with more than 64 combinations reads the card at the start position of the other controls, and the card says so.
- A `choose` option has its own `cause`. A `switch` or a `slide` has one `cause` for the control. With more than one card on the screen, the card of the control that he touched last is open, and a row of small buttons with the pictures opens the others. An option that changes two things has a list of two causes.
- A card takes five tiles at most. The gate stops a sixth.
- The source block ("Where it comes from") stands on a card when the lesson is about a source: an item with `source`, `base` and `lines`, or a gem with its quest or vendor. The facts come from tools/ssf/defs.lua and builds/README.md.

## One row for each lesson

"Done" means the card is live. "As it is" means the kind exists and the lesson needs only its lesson file. A lesson with more than three tiles needs the five link colours of step W2.

| Lesson | The controls change | Kind | Step | Note |
| - | - | - | - | - |
| S0.1 | Three stage builds | `build` | W3 | Gold for `build`. Three tiles. |
| S0.2 | One of seven items off | `item` | Done | |
| S0.3 | Item level of a belt | `list` | W4 | Check that each block shows the item level it needs. |
| S0.4 | One of three items off | `item` | W2 | Five tiles: the proof of five colours. |
| S0.5 | One of five support gems off | `group` | W3 | Gold for `group`. The cause is which skill a gem supports. |
| S0.6 | A wand line, and the gem Minion Damage | `line`, `group` | W4 | Keep the view `sum`. The card marks the line. |
| S1.1 | One of ten items off | `item` | Done | With sources. |
| S1.2 | Main skill, and gem level | `gem` | W3 | Gold for `gem`. Four tiles. |
| S1.3 | Linked gems, and level of Absolution | `group`, `gem` | W3 | Second gold for `group`: several gems off at one time. |
| S1.4 | Four gems, each from a quest | `group` | W4 | With the source block: the quest or the vendor of each gem. |
| S1.5 | A ring on, a flask in use, a gem level | `swap`, `flask`, `gem` | W4 | View `sheet`. The card stands above the sheet. |
| S2.1 | Items of one source off | `item` | W2 | Four tiles. Two options take two items off: two cards. With sources. |
| S2.2 | Base type and item level of a helmet | `list` | W4 | Gold lesson of step 23. Change it only if the cause test fails. |
| S2.3 | Resistance penalty, and two bench lines | `setting`, `line` | W4 | Four tiles. The bench line is a "new" part. |
| S2.4 | One ascendancy notable | `point` | W3 | Gold for `point`. |
| S2.5 | Main skill, two gems, the Feeding Frenzy tick | `gem`, `group`, `setting` | W4 | Four tiles. |
| S2.6 | Gem levels, and two wand lines | `gem`, `line` | W4 | |
| S2.7 | The odds of one prefix on four items | `list` | W4 | Show the weight of the prefix and the weight of the whole list. They are the cause of the chance. |
| S3.1 | Gem level, three gems, one tick | `gem`, `group`, `setting` | W4 | |
| S3.2 | Withered, one gem, enemy resistance, ailment mode | `setting`, `group` | W3 | Gold for `setting`. |
| S3.3 | A belt with its jewels, a jewel line, one gem | `swap`, `line`, `group` | W4 | The chance to poison is a sum: each source stands with its share. |
| S3.4 | The sixth link, and poisons on the enemy | `group`, `setting` | W4 | A gem swap shows the two gems side by side. |
| S3.5 | Points that leave between two builds | `build` | W4 | Name the notables that leave and that come. |
| S3.6 | A tick, the guardian's helmet, a golem | `setting`, `guardian`, `group` | W4 | |
| S3.7 | One piece of the level 95 build | `swap` | W3 | Gold for `swap`. With sources. |
| S4.1 | The steps of one craft | `line` | W5 | Four tiles. A line that is not there yet is pale. With sources. |
| S4.2 | Three lines of the wand | `line` | W3 | Gold for `line`. It is a gold lesson of step 23 too. |
| S4.3 | A block line, and Bone Offering | `line`, `group` | W5 | The tiles are block chances. |
| S4.4 | A jewel: nothing, one line, four lines | `item`, `line` | W5 | The slot is a jewel socket. |
| S4.5 | Two rings and the amulet off | `item` | W2 | Five tiles. Three switches: three cards. |
| S4.6 | The sixth link, the lines, the implicit modifiers | `group`, `line` | W5 | |
| S4.7 | Item level of a cluster jewel | `list` | W5 | |
| S4.8 | Three flasks | `flask` | W3 | Gold for `flask`. |
| S5.1 | Other gloves, or none | `swap`, `item` | W5 | View `sheet`. |
| S5.2 | Three belts | `swap` | W5 | View `sheet`. |
| S5.3 | The Covenant, and a gem swap | `swap`, `group` | W5 | View `sheet`. |
| S5.4 | Items of the guardian | `guardian` | W3 | Gold for `guardian`. |
| S5.5 | Five upgrades | `line`, `guardian`, `swap` | W5 | Each option has its own kind. |
| S5.6 | One of four slots off, on another build | `item` | W2 | As it is. The build has no minions. |

The case studies SC1 to SC3 and the topic checks have no diagram, so they do not change.

## Decisions that are made

Do not ask about these. Write a new decision under "Choices made inside a step" in HANDOFF.md.

1. **Story items have quality 0.** tools/ssf/defs.lua says so in a comment and with `quality = 0`. The builds have "Quality: 20" all the same, because tools/builds/lib.lua calls `item:NormaliseQuality()` a second time, and PoB then raises a quality below 20 to 20. Step W1 repairs it. Items with `quality = 20` in defs.lua, and the items of ssf-95 from the source, keep their quality. The 14 practice builds must not change.
2. **Five link colours.** Light: `#257DE0`, `#F47230`, `#00B894`, `#F2A600`, `#EE7FAC`. Dark: `#338CED`, `#E76624`, `#00A888`, `#D28E05`, `#E24D8B`. The palette check of the dataviz rules passed for all five on the tile backgrounds `#F5F5F8` and `#26262A` on 29/12/2026. In the light scheme four of them have less than 3:1 against the tile, so each bar keeps its name and its number beside it. Text keeps the colour of text.
3. **One spelling.** A lesson file says `cause` with `kind`. Step W2 changes `item` to `cause` in S0.2 and S1.1.
4. **Only screen 2 changes.** No new lesson, no new question. A question or a key changes only when step W1 changes a number of its build. The 80 words of screen 2 hold.
5. **The bar of a base type** is `(off − bare) / now`, and its rows are amounts. docs/PATTERNS.md has the reason.
6. **Pictures** come from cdn.poedb.tw for items and gems, and from web.poecdn.com for passive points. Check each with an HTTP request. A card without a picture is right when no picture answers with 200.
7. **The phone panel does not change.** Steps 32 to 36 stay as they are. Screen 2 is the same page on a phone.
8. **Topics 1 to 14 are not in this plan.** The kinds will fit them later. Step W6 writes that under "Still open".
9. **A lesson that will not pass.** When the same check fails twice for the same reason, put the lesson file back as it was in the last commit, keep it on the waiting list of the gate, write the problem under "Needs Opus High" in HANDOFF.md, and go on. This is the rule of content/held/ for a lesson that is already live.
10. **The two open faults of the section** are repaired in W1 with a step in the lesson, not with a change of the build: "Set its Level to 6" in S3.1, and the socket group of Animate Weapon in S3.2 and S3.3.

## What costs time

- An edit of tools/engine/engine.lua or tools/engine/answers.lua makes every result old: `npm run answers` then takes about 5 minutes, and the full `node tools/phone/check.mjs` about 18 minutes. Try a reading in a script of your own first: `bash tools/engine/run.sh my.lua`, with `local E = dofile(os.getenv("AOB") .. "/tools/engine/engine.lua")`, `E.load(path)` and the global `build`. Change the engine only when the numbers are right.
- `npm run check` does not write src/made/. `npm run build` does. A card that you print comes from src/made/lessons/.
- The text of an item in PoB has the item's own lines in its defences. The base type of a card shows the item with no modifier.
- A cause can stand in the passive tree. Her shield gives resistance, because some of her points work only with a shield. Look for the cause in the engine before you write it.
- PoB keeps the gems of an empty slot. The card of a base type with sockets says so.
- A long tile label takes four lines on a phone. Use a short one.
- The first full phone check after a change of a run's name can report one run that differs. Run it again. It keeps its results.
- tools/site/look.mjs reports that the pinned tiles lie on the text below them when the page is scrolled. That is their design. The walk looks at the top of the page.
