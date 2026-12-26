# Topic S2. The story, self-found

Outcome: "I can take a character through the story with drops, vendors and the bench."

## S2.1 Levels 1 to 12
Build: ssf-12; v2 level-1.
Idea: In Act 1 the vendor is the best source. Look at the vendor in each town, and take magic items with one useful line.
Know first: S1.3, 7.1.
Terms: vendor recipe.
Diagram: her slots at level 12. Each shows vendor, drop or recipe.
Example: an Iron Ring and a blue gem, sold together, give a Sapphire Ring (confirm on poedb). Its cold resistance is for the boss of Act 1 (test).
Q1 Find: the cold resistance of ssf-12 with the Sapphire Ring (test). Why: one recipe, one boss.
Q2 Change: take the ring off; read the cold maximum hit (test). Why: what the recipe gave.
Q3 Compare: at the vendor: a wand with "Minions deal increased Damage", or boots with movement speed, for the same currency (test)? Why: speed is not in PoB.
Q4 Explain: why does a magic item with one right line beat a rare item with six wrong ones? Why: read the lines.
Q5 Transfer: level-1 of the Elementalist: which vendor items would she want by level 12? Why: another class.
Game: at each new town, open the vendor before you leave.
Sources: poedb Vendor recipe system; builds/source/ssf-guide.xml; PoB Data/ModItem.lua.
Options: none.

## S2.2 Levels 12 to 24 and the first craft
Build: ssf-24; v2 ssf-36. Gold lesson: SSF craft.
Idea: A magic helmet can have "+1 to Level of all Minion Skill Gems" from item level 14. A low item level and the right base type make the craft cheap.
Know first: 11.1, S1.3.
Terms: none.
Diagram: the prefixes of a helmet as blocks. He chooses Iron Hat or Iron Circlet, and moves the item level.
Example: Iron Hat, item level 14: "Type %" 2.70, 1 try in 54. Item level 24: 1 in 92. Iron Circlet: 1 in 62 and 1 in 108.
Q1 Find: in the calculator, the chance on an Iron Hat of item level 14 (1.854%). Why: step 2.
Q2 Change: wear the helmet with the prefix; read the gem level and the Hit DPS of one sentinel (5; 302.5, from 236.8). Why: step 4, +27.7%.
Q3 Compare: 54 Orbs of Alteration at level 14: craft now, farm first, or wear a white helmet with three links? Why: the three-way choice.
Q4 Explain: why is the Iron Hat cheaper than the Iron Circlet? What does the Iron Hat cost her? Why: a shorter list, and Strength.
Q5 Transfer: the sceptre of lesson 11.1 in SSF: the four steps, with the cost in orbs and no price. Why: the same method.
Game: keep each helmet of item level 14 or more until you have the prefix.
Sources: Craft of Exile calculator; PoB Data/ModItem.lua; tools/ssf/proof-odds.lua.
Options: none.

## S2.3 Resistances and the two penalties
Build: ssf-36; v2 ssf-70.
Idea: The story takes 30% of each resistance after Act 5, and 30% more after Act 10. The bench repairs resistance on any item with an open suffix.
Know first: 5.1, 7.2, 10.4.
Terms: none.
Diagram: her three resistances. A switch sets the penalty to 0, -30 and -60. He adds bench lines.
Example: the proof stage has 75/75/73 with penalty 0. With -30: 45/45/43.
Q1 Find: her lowest resistance on ssf-36, and the open suffixes on her items (test). Why: room for the bench.
Q2 Change: Resistance penalty to -60; read the lowest elemental maximum hit (test). Why: the fall is steep.
Q3 Compare: before Act 10: a bench line on three items, or new rings from the vendor (test)? Count the currency. Why: the cheapest source.
Q4 Explain: why plan the resistance before the act ends, and not after? Why: the next area hits a weak character.
Q5 Transfer: level-70 of the Elementalist with penalty -60: which items have an open suffix? Why: the same repair.
Game: before Act 5 and Act 10 end, count your open suffixes.
Sources: PoB Data/ModMaster.lua; poedb Crafting Bench; PoB ConfigOptions.lua.
Options: Resistance penalty (for the stage builds).

## S2.4 The first Labyrinth and the order of ascendancy points
Build: ssf-36; v2 ssf-70.
Idea: The first ascendancy points go where the character is weak now. A later Labyrinth can change them.
Know first: 6.3, 13.2.
Terms: none.
Diagram: the Necromancer notables. He takes two, and her numbers and the minion numbers move.
Example: Commander of Darkness gives resistance to her and to the minions, and damage. The guide takes it first, and drops it later.
Q1 Find: what Commander of Darkness gives to the lowest resistance of ssf-36 (test). Why: read the notable.
Q2 Change: Mindless Aggression in its place; read the Hit DPS of one sentinel and the resistance (test). Why: damage against a cap.
Q3 Compare: which notable first, for a character with self-found items (test)? Why: the answer changes with her items.
Q4 Explain: on ssf-95 Commander of Darkness is gone. What replaced its resistance? Why: Purity of Elements and items.
Q5 Transfer: the Elementalist at level 36: which notable would an SSF player take first, and why? Why: 6.3 again, without bought items.
Game: before each Labyrinth, name your weakest number.
Sources: PoB TreeData/3_30/tree.lua; builds/source/ssf-guide.xml; poedb Necromancer.
Options: none.

## S2.5 Levels 36 to 60: auras, spectres and minions that stay alive
Build: ssf-48; v2 ssf-60.
Idea: A dead minion deals no damage. Minion life, minion resistance and one mastery keep them alive.
Know first: 2.6, S1.2.
Terms: spectre.
Diagram: the life and the resistances of one zombie. Switches: Minion Life, the mastery, Purity of Elements.
Example: the proof stage: a Raised Zombie has 1,251 life and 40% resistance. A minion has no resistance penalty.
Q1 Find: the life and the lowest resistance of one zombie on ssf-48 (test). Why: the minion rows of defence.
Q2 Change: switch Minion Life off; read the life (test). Why: one link for the minion.
Q3 Compare: Purity of Elements near level 46, or keep Clarity and Vitality at a high level (test)? Why: reservation is one budget.
Q4 Explain: the mastery "Minions Recover 5% of Life on Minion Death" moves no number in PoB. Why does the guide call it the most important point? Why: PoB does not count a fight.
Q5 Transfer: case build 9: read the life and the resistances of its minion. Is it safe (test)? Why: another minion.
Game: watch which minion dies first, and read its rows.
Sources: PoB Data/Minions.lua; poedb Raise Spectre; builds/source/ssf-guide.xml.
Options: none.

## S2.6 Levels 60 to 70: what to keep for maps
Build: ssf-60; v2 ssf-70.
Idea: Before maps, keep the base types and the gems that the real skill needs. An item level decides if a base type is worth the place in the stash.
Know first: 8.1, 10.1, S1.4.
Terms: none.
Diagram: a stash of eight items. He keeps or sells each one. The reason shows.
Example: "+1 to Level of all Minion Skill Gems" needs item level 60 on a wand, and 14 on a helmet. A Convening Wand of item level 59 can never have it.
Q1 Find: the item level that the prefix needs on a Convening Wand, and its weight (60; 400). Why: the number to read on each wand.
Q2 Change: ssf-95: Animate Weapon of Ranged Arms at gem level 1; read the limit and the Combined DPS of one (8; 8,221). Why: -85.4%.
Q3 Compare: the weapon swap: level the gems for the Animate Guardian and two spectres, or carry a second wand? Why: gems take time, items do not.
Q4 Explain: gem level 16 gives -27.5%. When must the gem start to level? Why: count back from the swap.
Q5 Transfer: the Elementalist: which base type and which gems would she keep at level 60 for level-70? Why: another build.
Game: put the gems of your next skill in the weapon swap today.
Sources: PoB Data/ModItem.lua; builds/source/ssf-guide.xml; poedb Convening Wand.
Options: none.

## S2.7 Vendor recipes and the currency that the story gives
Build: ssf-70; v2 ssf-36.
Idea: A vendor recipe turns drops into the currency that a craft needs. Know the few that pay.
Know first: 10.2, S2.1.
Terms: none.
Diagram: recipes as arrows from items to currency. He drops items in, and the count shows.
Example: 3.30: two rare items with the same name give a Chaos Orb, and three give an Exalted Orb.
Q1 Find: on poedb, what three rare items with the same name give in 3.30 (Exalted Orb). Why: a new recipe.
Q2 Change: the helmet of S2.2 needs 54 Orbs of Alteration. Count the items for them by one recipe (confirm). Why: a cost becomes a task.
Q3 Compare: pick up every rare item for recipes, or only the base types of S2.6? Why: time against currency.
Q4 Explain: no vendor sells an Orb of Chance in 3.30. What changes for a plan that needs one unique item? Why: farm, not chance.
Q5 Transfer (outcome): plan ssf-36 to ssf-70: each slot, its source, and the currency from recipes. Test the result against ssf-70 (test). Why: the outcome of topic S2.
Game: choose two recipes, and pick up only for them.
Sources: poedb Version 3.30.0; poedb Vendor recipe system; poedb Currency.
Options: none.
