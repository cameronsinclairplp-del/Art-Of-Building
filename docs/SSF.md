# The SSF section

This file is the spec of the SSF section. docs/SPEC.md stays the spec of topics 1 to 14, and every rule there holds here unless this file says another thing.
Steps 21 to 29 of docs/STEPS.md build the section. The plan of its lessons is in docs/plan/ssf-README.md, ssf-0.md to ssf-5.md and ssf-cases.md.

<goal>
Teach the learner to take any character from level 1 to a strong endgame with no trade: solo self-found (SSF).
The learner's words, 26/12/2026: "my goal is to learn from scratch how to progress the build using only ssf. with a focus on crafting in a ssf way." and "my overall goal is to be able to have enough knowledge to apply it to any build or run".
So each lesson teaches a rule that holds for any build, and then shows it on one build. The early stages get the most lessons.
The section works when he can write, for a build that he has never played, what the character needs next and where each thing comes from without trade.
</goal>

<learner>
He has played SSF before, by guides: two characters to levels 80 and 90. "From scratch" means the thinking, not the buttons.
He will play this build first in SSF, in patch 3.30. So a rule that he can use in the first hours of a character comes before a rule for level 95.
Hardest for him: to compare two pieces of gear, and to know when a unique item is worth it. Topic S5 is for that.
He likes map blasting and Ritual. He does not want Kingsmarch shipments, so no lesson needs them.
</learner>

<rules>
1. True SSF. The SSF course character never trades. She has no trade site, no price, no bought base type and no bought material.
2. Every item has a source that she can reach at that level: a drop, a vendor, a vendor recipe, a quest, the crafting bench or a craft. A stage build names the source of each item, and the check stops an item without one.
3. A cost is a count of materials: 54 Orbs of Alteration, 1 Deafening Essence of Fear. It is never a price.
4. A craft project ends with a three-way choice: craft now, farm first, or wear something else. The learner gives the reason with the cost in materials and the gain in the engine.
5. League content is a source, and a lesson teaches a source when a stage first needs it. Ritual is in. Kingsmarch shipments are out.
6. The house rules are the learner's. Add no other SSF rule without his word.
</rules>

<section_map>
The section is separate from topics 1 to 14. It has its own entry in the menu, its own block on Home with its own "Continue" button, and its own numbers: topics S0 to S5, lessons S0.1 to S5.6, case studies SC1 to SC3.
39 lessons, 195 questions, 6 topic checks, 6 decks and 3 case studies. Each topic opens with its outcome sentence, and its last question tests that sentence.
The section stands alone (docs/adr/0011). He can start at lesson S0.1 with no lesson of topics 1 to 14 behind him. <stand_alone> below has the rules.

S0. Start here (6). "I can import a build, read its numbers, and say what one item or one gem gives."
Import a build and find the tabs; Items: what one item gives; Prefix, suffix, tier and item level; Read what keeps her alive; A support gem helps only its own group; "Increased" adds, "more" multiplies.

S1. SSF thinking (5). "I can say what a character needs next, and where it comes from without trade."
What changes without trade; Read a minion build in PoB; Links and gem levels before modifiers; Where gems come from; The need list.
S2. The story, self-found (7). "I can take a character through the story with drops, vendors and the bench."
Levels 1 to 12; Levels 12 to 24 and the first craft; Resistances and the two penalties; The first Labyrinth and the order of ascendancy points; Levels 36 to 60: auras, spectres and minions that stay alive; Levels 60 to 70: what to keep for maps; Vendor recipes and the currency that the story gives.
S3. First maps and the skill swap (7). "I can change from the levelling skill to the real skill when its pieces exist."
What the swap needs; Poison from minions; Chance to poison at 100%; Six links without trade; The respec; Spectres and the Animate Guardian; An Atlas that drops what you need.
S4. SSF craft projects, cheapest first (8). "I know what a craft costs in materials before I start, and when to farm first or wear something else."
A helmet with minion gem levels; A wand with minion gem levels and the trigger; A shield for block and life; A Ghastly Eye Jewel with chance to poison; Rings and an amulet that fill holes; Body armour: the base, six links and Eldritch implicit modifiers; A small cluster jewel; Flasks.
S5. Compare and decide without a price (6). "I can compare two items that I own, and say when a unique item is worth the farm."
Two rare items on a swap sheet for a minion build; Darkness Enthroned against a rare belt; The Covenant: a unique item that changes the build; Unique items for the Animate Guardian; The next five upgrades in order; The same rules on another build.
</section_map>

<stand_alone>
The learner asked for this on 27/12/2026: he starts the section at its first lesson, and he has not finished topics 1 to 14.
1. Topic S0 teaches what the section needs from part 1, on the stage builds: the import, the tabs, an item and its modifiers, prefix and suffix, tier and item level, resistance and maximum hit, links, "increased" and "more". Each lesson has 15 minutes and writes out every click.
2. "Continue" of the section starts at S0.1. Home and the page SSF say: "New to Path of Building? Start with topic S0." No page says "Do part 1 first".
3. A learner who did part 1 takes the topic check of S0. When he passes it, he starts at S1.1.
4. A lesson of the section may teach a word of topics 1 to 14 again. It says the meaning in its own sentence at the first use, with the word in bold, and it lists the word under `again`, not under `terms`. The Glossary keeps one home for each word.
5. On every lesson, case study and topic check of the site, a word of the Glossary that the page does not teach is a button at its first use on a screen. A click shows its meaning on the same screen. So a lesson does not need to explain a word that it only uses.
6. No screen of the section sends him to a lesson of topics 1 to 14 as a thing that he must do first. "Know first" names lessons of the section only. A link "more about this" is allowed.
7. A question can use the Elementalist or another build of topics 1 to 14 as a different build. The screen then gives its code, and the Glossary says who she is. The question needs nothing from her lessons.
8. The test learners of step 28 start cold: each one has done topic S0 and the SSF lessons before its own topic, and nothing else.
</stand_alone>

<course_character>
The SSF course character is a second fixed character: a Witch who becomes a Necromancer. She is separate from the Elementalist and from his live character (docs/adr/0003 and 0007).
She is saved as nine stage builds in builds/ssf/: levels 12, 24, 36, 48, 60, 70, 80, 92 and 95.
- Levels 12 to 92 use the trees of the guide's file, builds/source/ssf-guide.xml: "LvLing Tree lvl 12" to "LvLing Tree lvl 92 (Respec 11) {1}". Their gems follow its skill sets "Act 1" to "lvl 80-92 Early Rare 6 link {1}".
- She levels with Summon Raging Spirit, then Absolution. At level 80 she changes to Animate Weapon of Ranged Arms, and that tree changes 18 points.
- The guide's file has no items for the story. So step 22 designs the items of levels 12 to 80: only items that she can find or make at that level, each with its source.
- Level 92 follows the item set "Early 6L Rare {1}" of the guide, with items that she made herself.
- Level 95 is builds/source/ssf-level95.xml: a real character, on the 3.30 tree. It is the end target. Its nine rare items and one unique item are all in reach of SSF.
The stage builds follow the rules of the practice builds: only items that can exist, no custom modifiers, no account or character IDs, and a cause for every Configuration tick.
Source: the guide is "Poison Ranged Animate Weapons League Starter" by Helm Breaker, maxroll.gg/poe/build-guides/poison-ranged-animate-weapons-league-starter, updated for 3.30 on 7 December 2026. Its file is maxroll.gg/poe/pob/gm7x80au, saved on 26/12/2026 without its Import data.
</course_character>

<numbers_for_a_minion_build>
Her own Hit DPS is 0. PoB puts the damage in the minion rows of its output, and the reading `minion` holds them: `{base.minion.combinedDps}` for one minion, `{base.minion.limit}`, and `{base.minion.all}` for the product of the two.
The eight numbers that matter, for a minion build:
1. Combined DPS of one minion, and with the minion limit: the damage of all minions each second.
2. The minion limit: how many she has at one time.
3. Chance to poison of the minions.
4. Life.
5. Effective hit pool.
6. Lowest maximum hit.
7. Resistances.
8. The cost of the main skill, against what pays for it: mana regeneration, or life with Blood Magic.
A swap sheet in this section shows these eight, then two minion rows: the life of one minion and its lowest resistance.
"The damage of all minions" is the product of two readings, Combined DPS and the limit. PoB shows each of them. Say both beside the number.
</numbers_for_a_minion_build>

<crafting>
Each SSF craft project has four steps:
1. Craft the item by hand in the emulator of Craft of Exile.
2. Find the odds in the calculator.
3. Count the materials: the average number of each currency for one success.
4. Wear the item in PoB and read the gain. Then choose: craft now, farm first, or wear something else. Say why.
The engine works out the odds from PoB's modifier weights (docs/adr/0008). The answer key holds that number. The number that the learner reads in Craft of Exile passes within 15% of it.
tools/ssf/proof-odds.lua proves the method for an Orb of Alteration: it matches the two readings of lesson 11.1 within 4%. It also proves the Chaos Orb: 0.903% from the script against 0.947% on Craft of Exile, 26/12/2026. docs/PATTERNS.md says how a lesson uses the reading `odds`.
Use the modifiers of PoB only when the spawn weight is above zero, and confirm each one on its poedb page.
</crafting>

<marking>
The rules of docs/SPEC.md hold. Three things differ:
- No answer has a price. A cost is a count of materials, and the marker passes it within 15% of the key.
- Question 3 of a craft lesson is the three-way choice. Each of the three can be right. The marker passes the reason when it has the cost in materials and the gain from PoB.
- His reasons go to "My build guide", in a second list with the title "My SSF plan".
</marking>

<case_studies>
Three case studies, SC1 to SC3. Each takes apart one real character of the SSF Covens ladder that plays Animate Weapon of Ranged Arms: one with early items, one in the middle and one strong.
They are frozen, as docs/adr/0005 says. The builds pages of poe.ninja do not open in a cloud session. So a Cowork session with the learner's own Chrome saves the three builds in builds/ssf-cases/ before step 25.
A case study asks the questions of docs/SPEC.md, and three more: which item came from which source, which item is the hardest to get without trade, and what he would farm next.
</case_studies>

<site>
The SSF section uses the same lesson player, the same marking and the same checks:
- content/course.json has a second list of topics for the section, under "ssf". A lesson file is content/S1.1.json, and a case study is content/cases/SC1.json.
- Home shows the section under the 14 topics, with its own "Continue". The menu has "SSF". A topic check is #/check/S1, and a deck is public/decks/S1-ssf-thinking.txt.
- Glossary, Sources and the coverage table take the SSF lessons too. The table of the section comes from content/ssf-options.json.
- A warm-up of an SSF lesson comes from an SSF lesson, and a warm-up of topics 1 to 14 comes from topics 1 to 14.
Topic colours: fill, text on the fill, coloured text in light mode, coloured text in dark mode. `npm run walk` checks each pair for a contrast of 4.5:1.
S0 #B3A6D9 #1C1533 #5B4B94 #BDB2E2
S1 #C9A66B #2A1E08 #7A5A1E #D4B47C
S2 #8FBF9F #0E2416 #2F6B45 #9CCBAB
S3 #9FB4C7 #0F1C28 #3F5F7A #A9BDCF
S4 #D98E73 #2E120A #9A4A2E #E09A80
S5 #B5B35C #23220A #6A681B #C2C06C
</site>

<configuration_options>
Step 22 runs tools/engine/ticks.lua on each stage build. Each option that moves a number of her or of her minions by 1% or more gets one lesson as its home, in docs/plan/ssf-README.md.
Found on 26/12/2026 on the level 95 build: 15 Withered stacks on the enemy give +90.0% to the damage of all minions, and "Is the enemy a Boss?" set to "None" gives +30.0%.
PoB shows Minion Damage as 30.6% stronger than Vile Toxins there. Find the option that tells PoB how many poisons are on the enemy before a lesson says which gem is better.
</configuration_options>

<done_when>
The list of docs/SPEC.md holds. Also:
- `bash tools/ssf/prove.sh` prints SSF PROOF READY, and tools/ci/check.sh runs it.
- Every item of a stage build has a source, and a fresh engine loads the nine stage builds and shows the numbers in builds/README.md.
- No SSF lesson holds a price, a trade link or the word "buy" for an item.
- Every option in the coverage table of the section has a lesson.
</done_when>
