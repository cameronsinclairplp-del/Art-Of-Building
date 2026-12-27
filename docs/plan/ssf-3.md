# Topic S3. First maps and the skill swap

Outcome: "I can change from the levelling skill to the real skill when its pieces exist."

## S3.1 What the swap needs
Build: ssf-80; v2 ssf-80 with another gem level.
Idea: Change the skill when all of its pieces exist: the gem, its level, the links and the chance to poison. A swap with one piece missing makes her weaker.
Know first: S1.4, S2.6, 13.3.
Terms: none.
Diagram: the pieces as switches on ssf-80: the gem level, two links, Chance to Poison. The damage of all weapons shows against the three sentinels of ssf-70.
Example: ssf-95 with the gem at level 1: 8 weapons, -85.4%. With four links: -17.3%. With chance to poison 50%: -22.0%.
Q1 Find: the damage of all minions on ssf-70 and on ssf-80 (151,350; 244,196); v2 the count of minions (3; 14). Why: the swap must pay.
Q2 Change: ssf-80 with the gem at level 10; read the limit and the damage of all weapons (11; 132,399); v2 level 12 (12; 163,136). Why: a piece that is missing.
Q3 Compare: swap with a low gem, or play Absolution longer? The weapons pass the sentinels of ssf-70 from gem level 12. Without Chance to Poison: -29.0%. With three links: -45.1%. Why: his own date for the swap.
Q4 Explain: why does the tree change at level 80, and not before (8 points leave, 18 are new)? Why: points for a skill that she does not use give nothing.
Q5 Transfer: the Elementalist: normal Lightning Tendrils to the Eccentricity version (7.2). Which pieces must exist? Why: the same check.
Game: write the pieces of your swap, and tick each one.
Sources: builds/source/ssf-guide.xml; poedb Animate Weapon of Ranged Arms; PoB Data/Skills/act_int.lua.
Options: Summoned Minions, Animating Lingering Blades (ssf-80, ssf-92, ssf-95).

## S3.2 Poison from minions
Build: ssf-95; v2 ssf-92.
Idea: A hit that poisons adds one poison. Each poison deals damage for 2 seconds, and all poisons count together.
Know first: 3.7, 3.12, S1.2.
Terms: poison, damage over time, Withered.
Diagram: hits on a time line. Each adds a bar that lasts 2 seconds. He moves hits each second and chance.
Example: ssf-95: 3.84 hits each second, chance 100%, 2 seconds: 7.68 poisons. One deals 1,163.7 each second: 8,937 together.
Q1 Find: the poison DPS of one weapon, and its number of poisons (8,937; 7.68); v2 (6,295; 5.13). Why: two rows of Calcs.
Q2 Change: 15 Withered stacks on the enemy; read the Combined DPS of one weapon (47,545); v2 (49,806). Why: +90.0%.
Q3 Compare: Faster Attacks or Added Chaos Damage: switch each off, and read the poison DPS (6,389 and 5,148; v2 4,764 and 4,197). Why: more poisons against bigger poisons.
Q4 Explain: Unnatural Strength makes the physical damage of minions chaos damage. Without it the hit is 9,221, from 16,087, and the poison stays 8,937. Why? Why: a poison takes physical and chaos damage alike.
Q5 Transfer: case build 10 (Essence Drain): which of its damage is damage over time? Why: another source of it.
Game: count what gives your enemy Withered, and how fast.
Sources: PoB CalcOffence.lua; poedb Poison; poedb Withered.
Options: Withered Stacks, Chaos Resistance, Ailment calculation mode.

## S3.3 Chance to poison at 100%
Build: ssf-95; v2 ssf-92.
Idea: A hit without poison loses the poison part. Bring the chance to 100% with the cheapest source that she can reach.
Know first: S3.2, 6.4.
Terms: Abyss Jewel.
Diagram: sources of chance as blocks up to 100%: jewels, the belt, a support gem.
Example: ssf-95: six Ghastly Eye Jewels give 10% to 15% each. Without the belt: chance 50%, damage of all weapons -22.0%.
Q1 Find: the chance to poison without the jewel "Whispering Stare" (78%); v2 without "Green Gaze" (53%). Why: -12.5%.
Q2 Change: Chance to Poison in place of Pierce; read the Combined DPS of one weapon (28,938); v2 switch Chance to Poison off (chance 26%; 18,777). Why: +15.6%, and no Pierce.
Q3 Compare: ssf-92 has 66%. The line on three more jewels gives 100% and +12.4%. Then Minion Damage in place of Chance to Poison gives 65% and +13.9%. Which? Why: a link against sockets.
Q4 Explain: the belt jewels give 15% and count as 28%. Why? Why: Darkness Enthroned, 88% increased effect.
Q5 Transfer: ssf-92: bring the chance to 100% with what she has. Write each step (one jewel 79%, two 92%, three 100%). Why: his own repair.
Game: read your chance to poison before you add damage.
Sources: PoB Data/ModJewelAbyss.lua; poedb Ghastly Eye Jewel; poedb Darkness Enthroned.
Options: none.

## S3.4 Six links without trade
Build: ssf-95; v2 ssf-92.
Idea: The sixth link is the dearest link. Know what it gives before you spend currency on it.
Know first: 4.6, 4.10, S3.2.
Terms: none.
Diagram: the main skill with four, five and six links.
Example: ssf-95: Vile Toxins off -6.2%, and Pierce off too -17.3%. Minion Damage in place of Vile Toxins shows +30.6%.
Q1 Find: switch Vile Toxins off; read the Combined DPS of one weapon (23,474, from 25,024); v2 Pierce on ssf-92 (23,276, from 26,214). Why: what PoB shows for the link.
Q2 Change: set "Poison on enemy" to 8; read the Combined DPS with Vile Toxins (31,430); v2 set it to 5 (29,111). Why: an honest tick. Minion Damage in its place stays 32,678, so the gap falls from 30.6% to 4.0%. More than 8 changes nothing.
Q3 Compare: Orbs of Fusing on her body armour now, the bench recipe (1,500 Orbs of Fusing for six links, 150 for five), or five links and other needs first? Why: the three-way choice.
Q4 Explain: Pierce off shows -11.1%. What does PoB not show for Pierce? Why: PoB does not count packs.
Q5 Transfer: level-92 of the Elementalist: which of her six links gives the least (4.12)? Is it worth the fusing in SSF? Why: the same sum.
Game: read your sixth link in PoB before you link.
Sources: PoB ConfigOptions.lua; poedb Orb of Fusing; poedb Crafting Bench.
Options: Poison on enemy (ssf-95).

## S3.5 The respec
Build: ssf-80; v2 ssf-92.
Idea: A levelling tree and an endgame tree differ. Count the points that change, and have the currency before you start.
Know first: 6.9, S3.1.
Terms: none.
Diagram: the trees of ssf-70 and ssf-80, one over the other. The points that differ glow.
Example: ssf-70 has 93 points, and ssf-80 has 103. The ten new points hide the change: 8 points leave and 18 are new. The guide names its tree "lvl 80 (Respec 18 points)".
Q1 Find: the points that leave from ssf-70 to ssf-80, and the ascendancy points that leave (8; 2); v2 from ssf-80 to ssf-92 (11; 0). Why: the count before the start.
Q2 Change: ssf-80: take Mistress of Sacrifice off; read the effective hit pool (42,673, -51.0%); v2 take Blood Magic off: the mana cost and the mana regeneration each second (55.7; 30.9). Why: what the respec gives.
Q3 Compare: respec all 8 points at one time, or a few at each level? One Orb of Regret gives one refund point. Why: currency against a weak hour.
Q4 Explain: Commander of Darkness, Sovereignty and Spiritual Aid leave at level 80. Why did she need them before? Why: a point serves a stage.
Q5 Transfer: level-70 to level-92 of the Elementalist: the points that leave and the new ones (18; 42). Why: 7.1 again.
Game: save Orbs of Regret from Act 6.
Sources: builds/README.md; poedb Orb of Regret; PoB TreeTab.lua.
Options: Minion Died Recently (ssf-92: life regeneration 325, from 189.6).

## S3.6 Spectres and the Animate Guardian
Build: ssf-92; v2 ssf-92 with another row.
Idea: Some minions are there for what they give to the others. Choose the ones that she can reach, and know what she loses when one dies.
Know first: 3.10, S2.5.
Terms: Animate Guardian.
Diagram: three helper minions as switches. The damage of all weapons and her defence move.
Example: the guide's first spectres are two Carnage Chieftains from The Old Fields in Act 2. Its notes: no Animate Guardian below gem level 15.
Q1 Find: Raise Spectre as the main skill; read the count and the life of one Carnage Chieftain (2; 100,057); v2 the life of the Animate Guardian (67,769). Why: a helper must live.
Q2 Change: tick "Minions use Frenzy Charges"; read the Combined DPS of one weapon (31,108, from 26,214); v2 its hits each second (4.13, from 3.88). Why: +18.7%. The spectre gives the charges.
Q3 Compare: Leer Cast dropped. On her: effective hit pool -21.0%, cold resistance 43%. On the guardian: +11.0%. Or in the stash until the gem is level 20 (guardian life 64,736, against 35,292 at level 15)? Why: since 3.26.0 a dead guardian keeps its items, but she cannot summon it again in that area (poedb Animate Guardian).
Q4 Explain: the notes of the level 95 character name four unique items that its guardian "had". The guide has the rule: no guardian below gem level 15 with all bonuses. Why does it still make sense when the items are safe? Why: gem level before items.
Q5 Transfer: level-92 of the Elementalist: her four golems (3.10). What do they give, and what does she lose when one dies? Why: the same reading.
Game: write what each of your helper minions gives.
Sources: PoB Data/Spectres.lua; poedb Carnage Chieftain; builds/source/ssf-guide.xml.
Options: Minions use Frenzy Charges (ssf-92).

## S3.7 An Atlas that drops what you need
Build: ssf-92; v2 ssf-92 with her own jewel.
Idea: In SSF the Atlas tree is an item source. Choose its points from the need list, not from a currency guide.
Know first: S1.5, S3.3.
Terms: Atlas, Thread.
Diagram: the need list of ssf-92 on the left, and content on the right. He joins each need to the content that drops it.
Example: Darkness Enthroned drops from the Abyssal Liches. In 3.30 an Abyss does not come at random: it needs points or a Thread.
Q1 Find: on poedb, the monsters that drop Darkness Enthroned (the Abyssal Liches); v2 its Abyssal Sockets (2). Why: a need with one source.
Q2 Change: ssf-92: wear the belt of ssf-95 with its two jewels; read the chance to poison and the damage of all weapons (100%; 492,527, +17.4%); v2 that belt with her own jewel alone (77%; 436,203). Why: what the farm gives.
Q3 Compare: Atlas points for Abyss, for Essence or for Ritual first? Use the need list of ssf-92. Why: his list decides.
Q4 Explain: why is a currency strategy of a trade player the wrong Atlas for her? Why: she cannot buy with it.
Q5 Transfer (outcome): for ssf-80, write the swap plan: each missing piece, its source and the content that drops it. Why: the outcome of topic S3.
Game: join each line of your need list to one kind of content.
Sources: poedb Version 3.30.0; poedb Darkness Enthroned; poedb Atlas passive skills.
Options: none.
