# Topic S3. First maps and the skill swap

Outcome: "I can change from the levelling skill to the real skill when its pieces exist."

## S3.1 What the swap needs
Build: ssf-80; v2 ssf-70.
Idea: Change the skill when all of its pieces exist: the gem, its level, the links and the chance to poison. A swap with one piece missing makes her weaker.
Know first: S1.4, S2.6, 13.3.
Terms: none.
Diagram: four pieces as switches. The damage of all minions shows for Absolution and for Animate Weapon of Ranged Arms.
Example: ssf-95 with the gem at level 1: 8 weapons, -85.4%. With four links: -17.3%. With chance to poison 50%: -22.0%.
Q1 Find: the damage of all minions on ssf-70 and on ssf-80 (test). Why: the swap must pay.
Q2 Change: ssf-80 with the gem at level 10; read the limit and the damage of all weapons (test). Why: a piece that is missing.
Q3 Compare: swap at level 70 with a low gem, or play Absolution to level 80 (test)? Why: his own date for the swap.
Q4 Explain: why does the guide change 18 tree points at this level, and not before? Why: points for a skill that she does not use give nothing.
Q5 Transfer: the Elementalist: normal Lightning Tendrils to the Eccentricity version (7.2). Which pieces must exist? Why: the same check.
Game: write the pieces of your swap, and tick each one.
Sources: builds/source/ssf-guide.xml; poedb Animate Weapon of Ranged Arms; PoB Data/Skills/act_int.lua.
Options: none.

## S3.2 Poison from minions
Build: ssf-95; v2 ssf-92.
Idea: A hit that poisons adds one poison. Each poison deals damage for 2 seconds, and all poisons count together.
Know first: 3.7, 3.12, S1.2.
Terms: poison, damage over time, Withered.
Diagram: hits on a time line. Each adds a bar that lasts 2 seconds. He moves hits each second and chance.
Example: ssf-95: 3.84 hits each second, chance 100%, 2 seconds: 7.68 poisons. One deals 1,163.7 each second: 8,937 together.
Q1 Find: the poison DPS of one weapon, and its number of poisons (8,937; 7.68). Why: two rows of Calcs.
Q2 Change: 15 Withered stacks on the enemy; read the Combined DPS of one weapon (47,545). Why: +90.0%.
Q3 Compare: Faster Attacks or Added Chaos Damage: which adds more poison DPS (test)? Why: more poisons against bigger poisons.
Q4 Explain: Unnatural Strength makes the physical damage of minions chaos damage. Why does poison need that (test)? Why: which damage a poison takes.
Q5 Transfer: case build 10 (Essence Drain): which of its damage is damage over time? Why: another source of it.
Game: count what gives your enemy Withered, and how fast.
Sources: PoB CalcOffence.lua; poedb Poison; poedb Withered.
Options: Withered stacks on the enemy.

## S3.3 Chance to poison at 100%
Build: ssf-95; v2 ssf-92.
Idea: A hit without poison loses the poison part. Bring the chance to 100% with the cheapest source that she can reach.
Know first: S3.2, 6.4.
Terms: Abyss Jewel.
Diagram: sources of chance as blocks up to 100%: jewels, the belt, a support gem.
Example: ssf-95: six Ghastly Eye Jewels give 10% to 15% each. Without the belt: chance 50%, damage of all weapons -22.0%.
Q1 Find: the chance to poison without the jewel "Whispering Stare" (78%). Why: -12.5%.
Q2 Change: Chance to Poison in place of Pierce; read the Combined DPS of one weapon (28,938). Why: +15.6%, and no Pierce.
Q3 Compare: six jewels with chance, or a link for Chance to Poison and free jewels (test)? Why: a link against sockets.
Q4 Explain: the belt jewels give 15% and count as 28%. Why? Why: Darkness Enthroned, 88% increased effect.
Q5 Transfer: ssf-92: bring the chance to 100% with what she has. Write each step (test). Why: his own repair.
Game: read your chance to poison before you add damage.
Sources: PoB Data/ModJewelAbyss.lua; poedb Ghastly Eye Jewel; poedb Darkness Enthroned.
Options: none.

## S3.4 Six links without trade
Build: ssf-92; v2 ssf-95.
Idea: The sixth link is the dearest link. Know what it gives before you spend currency on it.
Know first: 4.6, 4.10, S3.2.
Terms: none.
Diagram: the main skill with four, five and six links.
Example: ssf-95: Vile Toxins off -6.2%, and Pierce off too -17.3%. Minion Damage in place of Vile Toxins shows +30.6%.
Q1 Find: the option that tells PoB how many poisons the enemy has, and its value now (test). Why: Vile Toxins counts them.
Q2 Change: set it to her 7.68 poisons; read the Combined DPS with Vile Toxins and with Minion Damage (test). Why: an honest tick changes the winner.
Q3 Compare: Orbs of Fusing on her body armour now, the bench recipe for six links, or five links and other needs first (confirm the bench cost)? Why: the three-way choice.
Q4 Explain: Pierce shows no gain in PoB. Why does the map set use it? Why: PoB does not count packs.
Q5 Transfer: level-92 of the Elementalist: which of her six links gives the least (4.12)? Is it worth the fusing in SSF? Why: the same sum.
Game: read your sixth link in PoB before you link.
Sources: PoB ConfigOptions.lua; poedb Orb of Fusing; poedb Crafting Bench.
Options: the count of poisons on the enemy.

## S3.5 The respec
Build: ssf-80; v2 ssf-92.
Idea: A levelling tree and an endgame tree differ. Count the points that change, and have the currency before you start.
Know first: 6.9, S3.1.
Terms: none.
Diagram: two trees of the guide's file, one over the other. The points that differ glow.
Example: the guide names its trees "lvl 80 (Respec 18 points)" and "lvl 92 (Respec 11)".
Q1 Find: the points of "LvLing Tree lvl 70" and of "LvLing Tree lvl 80" (93; 103). Why: ten new points hide the 18.
Q2 Change: ssf-80 with the tree of level 70; read the damage of all weapons (test). Why: what the respec gives.
Q3 Compare: respec all 18 at one time, or a few at each level (confirm the cost of one point in 3.30)? Why: currency against a weak hour.
Q4 Explain: which notables leave at level 80, and why did she need them before (test)? Why: a point serves a stage.
Q5 Transfer: guide-starter of the Elementalist: count the points between two of its trees. Why: 7.1 again.
Game: save Orbs of Regret from Act 6.
Sources: builds/source/ssf-guide.xml; poedb Orb of Regret; PoB TreeTab.lua.
Options: none.

## S3.6 Spectres and the Animate Guardian
Build: ssf-92; v2 ssf-95.
Idea: Some minions are there for what they give to the others. Choose the ones that she can reach, and know what she loses when one dies.
Know first: 3.10, S2.5.
Terms: Animate Guardian.
Diagram: three helper minions as switches. The damage of all weapons and her defence move.
Example: the guide's first spectres are two Carnage Chieftains from The Old Fields in Act 2. Its notes: no Animate Guardian below gem level 15.
Q1 Find: what a Carnage Chieftain gives to her weapons, with the spectre buffs on (test). Why: a buff, not damage.
Q2 Change: switch the spectre buffs off in Configuration; read the Combined DPS of one weapon (test). Why: the size of the buff.
Q3 Compare: give the Animate Guardian her only good unique helmet, or wear it herself (test)? Why: a dead guardian loses its items.
Q4 Explain: the notes of the level 95 character name four unique items that its guardian "had". Which rule of the guide keeps a guardian and its items alive? Why: gem level before items.
Q5 Transfer: level-92 of the Elementalist: her four golems (3.10). What do they give, and what does she lose when one dies? Why: the same reading.
Game: write what each of your helper minions gives.
Sources: PoB Data/Spectres.lua; poedb Carnage Chieftain; builds/source/ssf-guide.xml.
Options: the buffs of a spectre.

## S3.7 An Atlas that drops what you need
Build: ssf-92; v2 ssf-95.
Idea: In SSF the Atlas tree is an item source. Choose its points from the need list, not from a currency guide.
Know first: S1.5, S3.3.
Terms: Atlas, Thread.
Diagram: the need list of ssf-92 on the left, and content on the right. He joins each need to the content that drops it.
Example: Darkness Enthroned drops from the Abyssal Liches. In 3.30 an Abyss does not come at random: it needs points or a Thread.
Q1 Find: on poedb, the monsters that drop Darkness Enthroned (the Abyssal Liches). Why: a need with one source.
Q2 Change: ssf-92: wear the belt of ssf-95 with its two jewels; read the chance to poison and the damage of all weapons (test). Why: what the farm gives.
Q3 Compare: Atlas points for Abyss, for Essence or for Ritual first (test with the need list)? Why: his list decides.
Q4 Explain: why is a currency strategy of a trade player the wrong Atlas for her? Why: she cannot buy with it.
Q5 Transfer (outcome): for ssf-80, write the swap plan: each missing piece, its source and the content that drops it. Why: the outcome of topic S3.
Game: join each line of your need list to one kind of content.
Sources: poedb Version 3.30.0; poedb Darkness Enthroned; poedb Atlas passive skills.
Options: none.
