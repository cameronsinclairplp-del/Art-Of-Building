# Topic 9. Trade-offs

Outcome: "I can say what a swap gives, what it takes and what it breaks."

## 9.1 Read a swap
Build: level-70. Part 1. Gold lesson: trade-offs.
Idea: A swap gives something, takes something and can break something. Read the eight numbers, then the requirements.
Know first: 1.2, 1.3.
Terms: swap, swap sheet.
Diagram: a swap sheet: the eight numbers before and after, then "You gain", "You lose" and "You must repair".
Example: level-70, Ring 1: Berek's Grip for Copper Coil. Hit DPS +2.8%. Dexterity falls from 114 to 84, and three gems stop.
Q1 Find: the Dexterity on Copper Coil (30). Why: nobody reads it.
Q2 Change: wear Berek's Grip in Ring 1; read Hit DPS and life (339,618; 3,169). Why: PoB shows a gain.
Q3 Compare: Berek's Grip in Ring 1 (Dexterity 84, 111 needed) or Ring 2 (Strength 144, 155 needed)? Why: each breaks other gems.
Q4 Explain: switch off Arctic Armour, Summon Ice Golem and Faster Attacks: Hit DPS 329,042, effective hit pool 31,945. Why did +2.8% become -0.4%? Why: PoB ignores requirements.
Q5 Transfer: level-36 wears Berek's Grip. Take it off: Hit DPS -19.5%, life 829. Does a gem stop? Why: same ring, other build.
Game: read the attributes on the item that leaves.
Sources: PoB ItemsTab.lua; poedb Berek's Grip; poe.ninja builds.
Options: none.

## 9.2 Full DPS: what it counts and leaves out
Build: penance-brand; v2 level-92.
Idea: Hit DPS is the hits of one skill. Full DPS adds each skill that you tick, and the damage over time.
Know first: 1.6, 9.1.
Terms: Full DPS.
Diagram: the socket groups of level-92, each with a box "Include in Full DPS".
Example: penance-brand: Hit DPS 1,915, Full DPS 719,711. Level-92 with Lightning Tendrils and the golems: 5,581,988.
Q1 Find: penance-brand: Hit DPS and Total DoT DPS (1,915; 717,797). Why: one number hides the build.
Q2 Change: level-92: tick Lightning Tendrils and the golems; read Full DPS (5,581,988). Why: four golems add 3,756.
Q3 Compare: Delirious Effect 20% (Hit DPS -16.0%, effective hit pool -6.7%) against enemy Block Chance 30 (-30.0%). Is either an honest tick for a Pinnacle boss? Why: they change every sum.
Q4 Explain: enemy Level 85: the same damage, effective hit pool -1.0%. Why: the level sets how hard the enemy hits.
Q5 Transfer: tick Shield Charge and Arcanist Brand too: 5,617,581. Is that honest? Why: she channels.
Game: tick in Full DPS only the skills that you use at the same time.
Sources: PoB CalcOffence.lua; PoB ConfigOptions.lua; wiki Path of Building.
Options: Level; Delirious Effect; Block Chance.

## 9.3 All-or-nothing numbers: resistance cap, attributes, mana
Build: level-92; v2 level-70.
Idea: Some numbers work in steps. One point under the line, and a gem, an aura or a resistance stops.
Know first: 2.6, 5.1, 9.1.
Terms: none.
Diagram: four bars with a line: resistance cap, attribute requirement, unreserved mana, mana cost against regeneration.
Example: level-92: Zealotry for Flesh and Stone: Hit DPS +18.6%, unreserved mana -86. The aura cannot be on.
Q1 Find: her four margins: unreserved mana, spare Dexterity, lowest overcap, regeneration less cost (128; 13; 12; 30.0). Why: room for a swap.
Q2 Change: Lightning Penetration for Inspiration; read Hit DPS and the mana cost (+0.3%; 165.6). Why: above her regeneration.
Q3 Compare: Ring 2 as a Moonstone Ring: Hit DPS +4.5%, fire resistance 77 against a cap of 79, fire maximum hit -7.7%. Take it? Why: two points cost 7.7%.
Q4 Explain: without Ring 2, PoB shows effective hit pool -12.1%. With the three gems off: -27.3%. Why: Dexterity 89 is under 98 and 111.
Q5 Transfer: level-70 with the Ring 2 of level-92: chaos resistance -29, Strength 144. What stops? Why: another build.
Game: write your four margins. Read them after each swap.
Sources: PoB CalcPerform.lua; PoB CalcDefence.lua; poedb Attributes.
Options: none.

## 9.4 Rare against rare
Build: level-92; v2 level-70.
Idea: Two rare items for one slot differ line by line. Count what each line holds up.
Know first: 8.1, 9.3.
Terms: none.
Diagram: two rare rings, line against line, and the swap sheet.
Example: level-92, Ring 2: Death Coil of level-97 for Twin Coil. Hit DPS +17.8%, mana cost 70.8. Life 6,002, chaos resistance 40, Dexterity 89.
Q1 Find: the lines of Twin Coil that Death Coil lacks (life, Dexterity, chaos resistance). Why: the loss is on the old item.
Q2 Change: wear Death Coil; read the chaos maximum hit (16,345). Why: -41.0% for one line.
Q3 Compare: the shield of level-97: Hit DPS -12.3%, effective hit pool +17.1%. Does level-92 take it? Why: her damage is above the mark.
Q4 Explain: the Helmet of level-92 on level-70: armour +126.8%, fire resistance 66. Why does the better item hurt? Why: its resistance is cold, hers was fire.
Q5 Transfer: level-70: the Gloves of level-92 (+22.0%) or its wand (+26.8%, mana cost 65.1)? Which first? Why: he ranks two swaps.
Game: write the lines that you lose first. Then look at the lines that you gain.
Sources: PoB ItemsTab.lua; builds/README.md; pathofexile.com/trade.
Options: none.

## 9.5 Unique against the rare it replaces
Build: level-92; v2 level-97.
Idea: A unique item gives one strong line. The rare item that leaves held resistance, life and attributes.
Know first: 9.4.
Terms: none.
Diagram: a unique item beside the rare item of the slot. The lines that leave are marked.
Example: level-92: Shavronne's Wrappings for Grey Mantle: Hit DPS -5.5%, fire resistance 52, effective hit pool -26.1%.
Q1 Find: the strong line of Ashes of the Stars. Why: the reason to wear it.
Q2 Change: wear Ashes of the Stars; read Hit DPS, life and chaos resistance (6,142,110; 5,946; 40). Why: the price.
Q3 Compare: Crown of the Inward Eye (+3.5%, cold resistance 76) against The Tides of Time (+1.9%, chaos resistance 40, effective hit pool -9.7%). Which is cheaper to repair? Why: 3 cold or 23 chaos.
Q4 Explain: Shimmeron: -14.2% on level-92. Level-97 without it: -41.6%. Why: it pays for each power charge.
Q5 Transfer: level-97 without The Tides of Time: fire resistance 68, effective hit pool -46.9%. Which line of the belt held that? Why: flask effect.
Game: list the plain lines that leave, and where each comes back.
Sources: PoB Data/Uniques; poedb Ashes of the Stars; poe.ninja builds.
Options: none.

## 9.6 Unique against unique
Build: level-92; v2 level-97.
Idea: Two unique items for one slot give two rules. Each rule needs other parts of the build.
Know first: 3.8, 9.5.
Terms: none.
Diagram: Ring 1 with four unique rings. Each shows its rule and what it needs.
Example: level-92, Ring 1: Anathema for Doedre's Damning: Hit DPS +11.1%, curse limit 4, mana cost 103.4.
Q1 Find: the rule of Doedre's Damning and of Anathema. Why: two ways to one curse limit.
Q2 Change: wear Anathema; read hits per second and the mana cost (11.49; 103.4). Why: cast speed, with regeneration at 122.0.
Q3 Compare: for level-92: Doedre's Damning, Anathema (+11.1%), Berek's Grip (-26.7%) or Call of the Brotherhood (-56.0%)? Why: four rules, one build.
Q4 Explain: on level-97, Doedre's Damning for Anathema: -38.4%. Why is the loss bigger there? Why: she has 7 power charges and more curses.
Q5 Transfer: level-97: Void Battery for Shimmeron: Hit DPS -21.8%, effective hit pool -45.0%. Which line of Shimmeron is defence? Why: spell block for each power charge.
Game: test a unique item in your own PoB. A gain in another build is not your gain.
Sources: PoB Data/Uniques/ring.lua; poedb Anathema; poe.ninja builds.
Options: none.

## 9.7 Cluster jewel against the same tree points
Build: level-97; v2 level-92.
Idea: A cluster jewel costs points. The fair test is the same points spent on the best of the main tree.
Know first: 6.1, 6.6, 9.1.
Terms: none.
Diagram: the cluster jewel "Fulgent Star" and 11 free points on the main tree. He spends them, and the swap sheet fills.
Example: level-97 without "Fulgent Star": Hit DPS -21.7%, effective hit pool -13.3%, 11 points free.
Q1 Find: the points behind "Fulgent Star" (11) and behind "Entropy Eye" (15). Why: the price of each.
Q2 Change: without "Fulgent Star", take Heart of Thunder, High Voltage and Lightning Walker, 9 points; read Hit DPS (27,636,314). Why: +7.7% above the jewel.
Q3 Compare: all 11 points on the tree: Hit DPS +12.1%, effective hit pool -13.3%. Keep the jewel? Why: damage against defence.
Q4 Explain: the same test for "Entropy Eye": Hit DPS +21.0%, effective hit pool -69.1%. Why? Why: the block notables sit behind it.
Q5 Transfer: level-92 has no cluster jewel. Which 11 points would she free, and what do they hold? Why: the other side.
Game: price a cluster jewel in points first, then in currency.
Sources: PoB PassiveSpec.lua; PoB Data/ClusterJewels.lua; poe.ninja builds.
Options: none.

## 9.8 Mageblood: one belt, whole build changes
Build: level-92; v2 level-92.
Idea: Mageblood keeps four magic flasks on for ever. The build must change round it, step by step.
Know first: 5.2, 9.3, 9.5.
Terms: none.
Diagram: a swap sheet with three steps: the belt, the flasks, the items.
Example: step 1, the belt alone: life 5,913, chaos resistance 40, effective hit pool -12.0%.
Q1 Find: step 1: the lightning overcap (7, from 34). Why: the old belt held resistance.
Q2 Change: step 2: Diamond, Granite, Bismuth and Amethyst flasks with "25% increased effect"; read chaos resistance and the effective hit pool (75; 122,186). Why: +2.1%.
Q3 Compare: a Silver Flask in place of the Amethyst Flask: Hit DPS +14.7%, chaos resistance 40. Which? Why: damage against chaos.
Q4 Explain: without the belt, PoB gives those flasks 127,708. Why wear it? Why: a ticked flask is not always on.
Q5 Transfer (outcome): step 3: the overcap is 75, 99 and 50. Change two items. Write the swap sheet and his decision at the price today. Why: the outcome of topic 9.
Game: plan all the steps, then add up the price.
Sources: PoB Data/Uniques/belt.lua; poedb Mageblood; poe.ninja economy.
Options: none.
