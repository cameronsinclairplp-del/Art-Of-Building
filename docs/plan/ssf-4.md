# Topic S4. SSF craft projects, cheapest first

Outcome: "I know what a craft costs in materials before I start, and when to farm first or wear something else."

Each project has the four steps of docs/SSF.md: craft by hand, find the odds, count the materials, then wear it in PoB and choose. Question 3 is the three-way choice.

## S4.1 A helmet with minion gem levels
Build: ssf-70; v2 ssf-48.
Idea: Make the rare line first on a magic item. Then a Regal Orb and the bench fill the rest.
Know first: S2.2, 10.2, 10.4.
Terms: none.
Diagram: the helmet in three states: magic with the prefix, rare after a Regal Orb, rare with a bench line.
Example: "+1 to Level of all Minion Skill Gems": weight 250 from item level 14. "+2" needs item level 75 and has weight 25.
Q1 Find: the odds of "+1" with one Orb of Alteration on a Bone Helmet of item level 73 (0.391%, 1 in 256). Why: a high item level costs more.
Q2 Change: ssf-70: wear the finished helmet; read the gem level and the damage of all minions (test). Why: step 4.
Q3 Compare: craft on the helmet of item level 14 again, farm a Bone Helmet for its implicit modifier, or keep her helmet (test)? Why: the three-way choice.
Q4 Explain: why not use a Chaos Orb for this prefix (test the odds)? Why: 10.2, a cheaper try.
Q5 Transfer: "+2" at item level 75: the odds, and the count of orbs (test). Craft now or never? Why: weight 25.
Game: keep one low helmet for this craft on each new character.
Sources: Craft of Exile calculator; PoB Data/ModItem.lua; poedb Bone Helmet.
Options: none.

## S4.2 A wand with minion gem levels and the trigger
Build: ssf-80; v2 ssf-92. Gold lesson: SSF craft, second form.
Idea: The wand holds most of the damage. Its two best lines come from two sources: a craft, and a bench line that she must unlock first.
Know first: S4.1, 10.4, S2.6.
Terms: trigger.
Diagram: the wand of ssf-95 taken apart: base type, two prefixes, two bench lines.
Example: ssf-95 without the wand: -61.8%. Without "+1": -8.1%. Without "Minions deal 60% increased Damage": -14.8%.
Q1 Find: the odds of "+1 to Level of all Minion Skill Gems" on a Convening Wand of item level 83 (test). Why: weight 400 from item level 60.
Q2 Change: ssf-80: wear a magic Convening Wand with that prefix alone; read the damage of all minions (test). Why: a first wand is enough.
Q3 Compare: the trigger line of the bench needs an unveil from Betrayal (confirm). Craft the wand now and add the trigger later, or farm Betrayal first? Why: order of work.
Q4 Explain: an essence gives a wand "Minions deal increased Damage" for sure (PoB: 83% to 94% at the top). Why start with the gem level and not with the essence? Why: what the bench cannot give.
Q5 Transfer: a Bone Spirit Shield has the same prefix from item level 60. Odds and count (test)? Why: the same craft, another slot.
Game: unveil each weapon that Betrayal gives you.
Sources: Craft of Exile calculator; PoB Data/ModMaster.lua; poedb Veiled modifiers.
Options: none.

## S4.3 A shield for block and life
Build: ssf-92; v2 ssf-95.
Idea: The shield is her defence slot. Choose its base type for block, then craft life.
Know first: 5.5, 11.5, S4.1.
Terms: none.
Diagram: three shield base types with their block and their requirements.
Example: ssf-95 without the shield: block 24% and 28%, effective hit pool -63.4%. Without Bone Offering: 64% and 36%, -41.9%.
Q1 Find: the block of her shield base type, and the line that raises it (test). Why: "increased" multiplies the base.
Q2 Change: her lines on a base type with more block; read the block and the effective hit pool (test). Why: base first.
Q3 Compare: an essence for life on the best base, a shield that dropped, or her shield with a bench line (test)? Why: the three-way choice.
Q4 Explain: Bone Offering gives her block only while it is up. What keeps it up? Why: the trigger of S4.2, and a corpse.
Q5 Transfer: level-92 of the Elementalist: her shield holds 61.3% of her effective hit pool (8.2). Which line would an SSF player craft first? Why: the same slot.
Game: read your shield's base type before its lines.
Sources: PoB Data/Bases/shield.lua; poedb Bone Offering; Craft of Exile calculator.
Options: none.

## S4.4 A Ghastly Eye Jewel with chance to poison
Build: ssf-92; v2 ssf-95.
Idea: An Abyss Jewel has a short list of modifiers. So one line is cheap, and three good lines are dear.
Know first: 11.2, S3.3.
Terms: none.
Diagram: the modifiers of a Ghastly Eye Jewel as blocks. He marks lines, and the odds show.
Example: ssf-95: one jewel less: chance to poison 78%, damage of all weapons -12.5%.
Q1 Find: the weight and the item level of "Minions have (10-15)% chance to Poison Enemies on Hit" (test). Why: the odds start there.
Q2 Change: ssf-92: add one jewel with that line alone; read the chance to poison (test). Why: step 4.
Q3 Compare: Orbs of Alteration for the one line, a Chaos Orb for the line and life, or the jewels that dropped (test)? Why: the three-way choice.
Q4 Explain: why is a jewel with the one line and nothing else a good item in SSF? Why: a need filled is worth more than a perfect item.
Q5 Transfer: the Cobalt Jewel of 11.2: one line by Orb of Alteration. Count the orbs (test). Why: the same method.
Game: craft your empty jewels before you look for better ones.
Sources: PoB Data/ModJewelAbyss.lua; Craft of Exile calculator; poedb Ghastly Eye Jewel.
Options: none.

## S4.5 Rings and an amulet that fill holes
Build: ssf-80; v2 ssf-92.
Idea: A ring fills the holes that the big items leave: a resistance, an attribute, chaos resistance. An essence makes one of them sure.
Know first: 9.3, 10.3, 10.5.
Terms: none.
Diagram: her resistances and attributes against their needs. A ring with three lines fills them.
Example: ssf-95: Dexterity 139 for 106 needed. Her two Amethyst Rings give 40% and 38% chaos resistance, each from the base type and one line.
Q1 Find: her smallest margin: an attribute or a resistance (test). Why: the hole to fill.
Q2 Change: take off Ring 1; read what turns red (test). Why: what the ring holds.
Q3 Compare: an essence for the resistance, a Harvest change of a resistance that she has too much of (300 Lifeforce of two kinds), or a new base type (test)? Why: three sources for one hole.
Q4 Explain: why is an Amethyst Ring a strong base type for her? Why: an implicit modifier is a line that no craft costs.
Q5 Transfer: Ring 2 of level-92 of the Elementalist holds her Dexterity (8.2). Make it without trade. Why: the same hole.
Game: write your three smallest margins.
Sources: PoB Data/Essence.lua; poedb Harvest; PoB Data/Bases/ring.lua.
Options: none.

## S4.6 Body armour: the base, six links and Eldritch implicit modifiers
Build: ssf-92; v2 ssf-95.
Idea: The body armour takes three jobs: the links, the defence and two implicit modifiers. Do them in the order that cannot be undone.
Know first: 11.4, 11.5, S3.4.
Terms: none.
Diagram: the body armour with three layers: sockets and links, six lines, two implicit modifiers.
Example: ssf-95 without the body armour: effective hit pool -29.3%, fire resistance 64%, 17 weapons.
Q1 Find: the two implicit modifiers of her body armour, and which currency made each (test). Why: 10.6 again.
Q2 Change: remove "11% of Physical Damage from Hits taken as Fire Damage"; read the physical maximum hit (test). Why: one implicit modifier, valued.
Q3 Compare: link the body armour that she wears, or craft the lines on a new base first and link that (test)? Why: links do not move to a new item.
Q4 Explain: why do the Eldritch implicit modifiers come last? Why: they change without the six lines.
Q5 Transfer: the body armour of level-92 of the Elementalist (11.5): the same three jobs, in SSF order. Why: the same item.
Game: decide which body armour is your last one before you link it.
Sources: PoB Data/ModEldritch.lua; poedb Eldritch; Craft of Exile simulator.
Options: none.

## S4.7 A small cluster jewel
Build: ssf-92; v2 ssf-95.
Idea: A small cluster jewel gives one notable for three points. Its item level and its type decide which notable can come.
Know first: 6.5, 11.3.
Terms: none.
Diagram: "Plague Spark" of ssf-95 as three passive skills.
Example: "Plague Spark": 3 passive skills, 15% increased Armour each, one notable: Enduring Composure.
Q1 Find: what "Plague Spark" gives for its three points (test). Why: count the points.
Q2 Change: take it out; read the effective hit pool (test). Why: its worth.
Q3 Compare: Orbs of Alteration for the notable, the jewel that dropped, or the three points on the tree (test)? Why: the three-way choice, with points.
Q4 Explain: Enduring Composure gives Endurance Charges when she is hit. Which Configuration option does it cause (5.4)? Why: an honest tick.
Q5 Transfer: a medium minion cluster jewel: which notables can come at item level 68, and at 84 (test)? Why: the next project.
Game: before you craft a cluster jewel, take the same points on the tree and compare.
Sources: PoB Data/ClusterJewels.lua; Craft of Exile calculator; poedb Small Cluster Jewel.
Options: Endurance Charges (for this build).

## S4.8 Flasks
Build: ssf-92; v2 ssf-95.
Idea: A flask is a magic item with one prefix and one suffix. It is the cheapest craft in the game, and it repairs things that items cannot.
Know first: 5.6, 5.7, 10.2.
Terms: flask.
Diagram: five flasks. He picks a prefix and a suffix for each, and the numbers move while it is used.
Example: ssf-95 wears five magic flasks. With all of them in use, her armour is 9,871, from 6,091.
Q1 Find: her armour with the flasks in use, and without them (9,871; 6,091). Why: a number that is true for seconds.
Q2 Change: a suffix that stops Corrupted Blood on one flask; which danger of 5.7 goes (test)? Why: a suffix repairs a weak point.
Q3 Compare: the odds of one suffix by Orb of Alteration against a flask that dropped (test). In 3.30 a beast craft for a flask needs a red beast. Why: the three-way choice.
Q4 Explain: why is a flask the right first craft for a new SSF character? Why: a short list and a low cost.
Q5 Transfer (outcome): for ssf-92, choose one project of this topic. Give its cost in materials, its gain in PoB and the choice: craft now, farm first, or wear something else. Why: the outcome of topic S4.
Game: craft the two suffixes that your character misses.
Sources: PoB Data/ModFlask.lua; poedb Version 3.30.0; Craft of Exile calculator.
Options: none.
