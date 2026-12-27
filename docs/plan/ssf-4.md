# Topic S4. SSF craft projects, cheapest first

Outcome: "I know what a craft costs in materials before I start, and when to farm first or wear something else."

Each project has the four steps of docs/SSF.md: craft by hand, find the odds, count the materials, then wear it in PoB and choose. Question 3 is the three-way choice.

## S4.1 A helmet with minion gem levels
Build: ssf-80; v2 ssf-92.
Idea: Make the rare line first on a magic item. Then a Regal Orb and the bench fill the rest.
Know first: S2.2, 10.2, 10.4.
Terms: none.
Diagram: the helmet in three states: magic with the prefix, rare after a Regal Orb, rare with a bench line.
Example: "+1 to Level of all Minion Skill Gems": weight 250 from item level 14. "+2" needs item level 75 and has weight 25.
Q1 Find: the odds of "+1" with one Orb of Alteration on a Bone Helmet of item level 73 (0.391%, 1 in 256); v2 a Chaos Orb on a rare one at item level 84 (step 26: a version by item level was within 15% of the first). Why: a high item level costs more.
Q2 Change: put her helmet's lines on a Bone Helmet; read the damage of all weapons (256,576, +5.1%); v2 ssf-92 (442,557, +5.5%). Why: step 4. The gain is the implicit modifier.
Q3 Compare: craft on a helmet of item level 14 again (1 in 54), farm a Bone Helmet (level 73, 1 in 256), or keep her helmet? Why: the three-way choice.
Q4 Explain: a Chaos Orb has 1 in 81 for this prefix on the Bone Helmet. Why do Orbs of Alteration still win? Why: 10.2: she has more of them, and a rare item leaves no room for the bench.
Q5 Transfer: "+2" at item level 75: 0.038%, 1 in 2,637. Craft now or never? Why: weight 25.
Game: keep one low helmet for this craft on each new character.
Sources: Craft of Exile calculator; PoB Data/ModExplicit.lua; poedb Bone Helmet.
Options: none.

## S4.2 A wand with minion gem levels and the trigger
Build: ssf-80; v2 ssf-92. Gold lesson: SSF craft, second form.
Idea: The wand holds most of the damage. One line comes from Orbs of Alteration. One comes from the bench, which must learn it first and gives one line to an item.
Know first: S4.1, 10.4, S2.6.
Terms: trigger.
Diagram: the wand of ssf-95, one line at a time. He takes a line off, and the damage of all weapons shows.
Example: ssf-95 without the wand: -61.8%. Without "+1": -8.1%. Without "Minions deal 60% increased Damage": -14.8%.
Q1 Find: the odds of "+1 to Level of all Minion Skill Gems" on a Convening Wand of item level 77 (0.348%, 1 in 288); v2 item level 83 (0.341%, 1 in 293). Why: weight 400 from item level 60.
Q2 Change: wear a magic Convening Wand with that prefix alone; read the damage of all weapons (203,381, from 244,196); v2 ssf-92 (398,364, from 419,416). Why: the prefix alone is worse than her wand.
Q3 Compare: craft now (288 Orbs of Alteration, a Regal Orb, and the bench line of 45% to 54% for 4 Chaos Orbs: 227,028), find that recipe first (poedb names "Armoury"), or keep her wand (244,196)? v2 ssf-92: the trigger (3 Chaos Orbs, recipe in The Refinery) or the damage line (+11.0%)? Without Bone Offering: effective hit pool -48.9%. Why: the three-way choice.
Q4 Explain: an essence gives "Minions deal increased Damage" for sure. Why start with the gem level? Why: what the bench cannot give.
Q5 Transfer: a Bone Spirit Shield of item level 83: 0.311%, 1 in 321. Why: the same craft, another slot.
Game: find the bench recipes of your weapon before you craft it.
Sources: Craft of Exile calculator; PoB Data/ModMaster.lua; poedb Crafting Bench.
Options: none.

## S4.3 A shield for block and life
Build: ssf-92; v2 ssf-95.
Idea: The shield is her defence slot. Block has a cap, so read her block before you craft more of it.
Know first: 5.5, 11.5, S4.1.
Terms: none.
Diagram: her block against the cap: the base type, the line on the shield and Bone Offering.
Example: ssf-95 without the shield: block 24% and 28%, effective hit pool -63.4%. Without Bone Offering: 64% and 36%, -41.9%.
Q1 Find: her chance to block attack damage and spell damage (75%; 65%); v2 (78%; 63%). Why: the cap first.
Q2 Change: take "67% increased Chance to Block" off the shield; read the block and the effective hit pool (60%; 72,926, -23.4%); v2 the 68% line (72%; 115,510, -11.1%). Why: the line holds the cap.
Q3 Compare: an essence for life on a Pinnacle Tower Shield (her lines there: effective hit pool +4.2%, damage -1.8%, 159 Strength), the shield of ssf-95 as a drop (+2.4%), or her shield? A base type with more block changes nothing at the cap. Why: the three-way choice.
Q4 Explain: Bone Offering gives her block only while it is up (without it: 50% and 34%, -48.9%). What keeps it up? Why: the trigger of S4.2, and a corpse.
Q5 Transfer: level-92 of the Elementalist: her shield holds 61.3% of her effective hit pool (8.2). Which line would an SSF player craft first? Why: the same slot.
Game: read your block in PoB before you change the shield.
Sources: PoB Data/Bases/shield.lua; poedb Bone Offering; Craft of Exile calculator.
Options: Disable EHP gain when hit (ssf-60, ssf-80, ssf-92, ssf-95).

## S4.4 A Ghastly Eye Jewel with chance to poison
Build: ssf-92; v2 ssf-92 with two jewels.
Idea: An Abyss Jewel has a short list of modifiers. So one line is cheap, and three good lines are dear.
Know first: 11.2, S3.3.
Terms: none.
Diagram: the suffixes of a Ghastly Eye Jewel as blocks. He marks lines, and the odds show.
Example: ssf-95: one jewel less: chance to poison 78%, damage of all weapons -12.5%.
Q1 Find: the Orbs of Alteration for "Minions have (10-15)% chance to Poison Enemies on Hit" at item level 83 (1 in 81); v2 Chaos Orbs on a rare one (1 in 35). The example has the shares: 1.81% at item level 83, 2.00% at 60. Weight 400.
Q2 Change: write the line on one of her jewels in place of the taunt line; read the chance to poison (79%, +4.7% damage); v2 on two jewels (92%, +9.5%). Why: step 4.
Q3 Compare: Orbs of Alteration for the one line (1 in 81), a Chaos Orb for the line with others (1 in 35), or the jewels that dropped? Why: the three-way choice.
Q4 Explain: why is a jewel with the one line and nothing else a good item in SSF? Why: a need filled is worth more than a perfect item.
Q5 Transfer: the Cobalt Jewel of 11.2: "+(9-12)% to Global Critical Strike Multiplier" by Orb of Alteration at item level 84 (1 in 100). Why: the same method.
Game: craft your empty jewels before you look for better ones.
Sources: PoB Data/ModJewelAbyss.lua; Craft of Exile calculator; poedb Ghastly Eye Jewel.
Options: none.

## S4.5 Rings and an amulet that fill holes
Build: ssf-92; v2 ssf-80.
Idea: A ring fills the holes that the big items leave: a resistance, an attribute, chaos resistance. An essence makes one of them sure.
Know first: 9.3, 10.3, 10.5.
Terms: none.
Diagram: her resistances and attributes against their needs. A ring with three lines fills them.
Example: ssf-95: Dexterity 139 for 106 needed. Her two Amethyst Rings give 38% and 40% chaos resistance, each from the base type and one line.
Q1 Find: her smallest attribute margin (Dexterity: 124 for 111 needed); v2 ssf-80 (Intelligence: 195 for 183). Why: the hole to fill.
Q2 Change: take off Ring 1; read the attribute that turns red (Dexterity 94 for 111); v2 take off the gloves of ssf-80 (Dexterity 104 for 111). Why: what the item holds.
Q3 Compare: Ring 2 of ssf-92 holds lightning resistance (68% without it) and chaos resistance (13% without it). Step 26 built another one: an elemental essence gives damage on a ring, not resistance. So: a Deafening Essence of Sorrow on an Amethyst Ring (+(51-58) Dexterity), farm first, or keep Ring 1, whose socket holds Despair? Why: what the old ring holds.
Q4 Explain: why is an Amethyst Ring a strong base type for her? Why: an implicit modifier is a line that no craft costs.
Q5 Transfer: Ring 2 of level-92 of the Elementalist holds her Dexterity (8.2). Make it without trade. Why: the same hole.
Game: write your three smallest margins.
Sources: PoB Data/Essence.lua; poedb Harvest; PoB Data/Bases/ring.lua.
Options: none.

## S4.6 Body armour: the base, six links and Eldritch implicit modifiers
Build: ssf-95; v2 ssf-95 with the helmet.
Idea: The body armour takes three jobs: the links, the defence and two implicit modifiers. Do them in the order that cannot be undone.
Know first: 11.4, 11.5, S3.4.
Terms: none.
Diagram: the body armour with three layers: sockets and links, six lines, two implicit modifiers.
Example: ssf-95 without the body armour: effective hit pool -29.3%, fire resistance 64%, 17 weapons.
Q1 Find: her physical maximum hit, and the implicit modifier of the body armour that raises it (14,612; "11% of Physical Damage from Hits taken as Fire Damage"); v2 the one of the helmet (6% as Lightning Damage). Why: 10.6 again.
Q2 Change: take that implicit modifier off; read the physical maximum hit (13,365); v2 the helmet's (13,914). Why: one implicit modifier, valued.
Q3 Compare: ssf-92: link the body armour that she wears, or craft a new one first and link that? The body armour of ssf-95 on ssf-92: physical maximum hit 13,124 from 12,123, but lightning resistance 63% and effective hit pool -5.1% until she repairs it. Why: links do not move to a new item.
Q4 Explain: why do the Eldritch implicit modifiers come last? Why: they change without the six lines.
Q5 Transfer: the body armour of level-92 of the Elementalist (11.5): the same three jobs, in SSF order. Why: the same item.
Game: decide which body armour is your last one before you link it.
Sources: PoB Data/ModEldritch.lua; poedb Eldritch; Craft of Exile simulator.
Options: none.

## S4.7 A small cluster jewel
Build: ssf-92; v2 ssf-95.
Idea: A small cluster jewel gives one notable for a few points. Its item level and its type decide which notable can come.
Know first: 6.5, 11.3.
Terms: none.
Diagram: "Plague Spark" of ssf-95 as three passive skills.
Example: "Plague Spark": 3 passive skills, 15% increased Armour each, one notable: Enduring Composure.
Q1 Find: take her small cluster jewel out; read the armour (2,950, from 3,846); v2 "Plague Spark" (4,641, from 6,091). Why: count what the points give.
Q2 Change: tick Endurance Charges; read the effective hit pool (122,699, +28.9%); v2 (173,917, +33.8%). Why: the notable gives the charges when she is hit.
Q3 Compare: Orbs of Alteration for the notable (it needs item level 68: 1 in 56 there, 1 in 74 at item level 83), the jewel that dropped, or the same points on the tree? Why: the three-way choice, with points.
Q4 Explain: without the jewel, the tick still shows +23.1%. Why is it not honest then (5.4)? Why: nothing gives her the charges.
Q5 Transfer: a medium cluster jewel for minion life: "Life from Death" by Orb of Alteration: 1 in 22 at item level 68 and 1 in 26 at 84. Why does a higher item level cost more here? Why: 20 prefixes against 27.
Game: before you craft a cluster jewel, take the same points on the tree and compare.
Sources: PoB Data/ClusterJewels.lua; Craft of Exile calculator; poedb Small Cluster Jewel.
Options: Endurance Charges (ssf-92, ssf-95).

## S4.8 Flasks
Build: ssf-92; v2 ssf-95.
Idea: A flask is a magic item with one prefix and one suffix. It is the cheapest craft in the game, and it repairs things that items cannot.
Know first: 5.6, 5.7, 10.2.
Terms: flask.
Diagram: five flasks. He ticks each one, and the numbers move while it is in use.
Example: the flasks of a stage build have no tick. ssf-95 with all five in use: armour 9,871, from 6,091.
Q1 Find: tick her Granite Flask; read the armour (8,593, from 3,846); v2 ssf-95 (9,871, from 6,091). Why: a number that is true for seconds.
Q2 Change: take "53% increased Armour during Effect" off that flask; read the armour in use (6,741); v2 the physical maximum hit (12,673, from 13,006). Why: what one suffix gives.
Q3 Compare: Orbs of Alteration for any tier of that suffix on a Granite Flask of item level 80 (1 in 29; 1 in 86 is one tier only), farm first, or a white flask that dropped? In 3.30 a beast craft for a flask needs a red beast. Why: the three-way choice.
Q4 Explain: why is a flask the right first craft for a new SSF character? Why: a short list and a low cost.
Q5 Transfer (outcome): for ssf-92, choose one project of this topic. Give its cost in materials, its gain in PoB and the choice: craft now, farm first, or wear something else. Why: the outcome of topic S4.
Game: craft the two suffixes that your character misses.
Sources: PoB Data/ModFlask.lua; poedb Version 3.30.0; Craft of Exile calculator.
Options: none.
