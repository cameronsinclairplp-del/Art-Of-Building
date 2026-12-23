# Topic 8. Gear and trade

Outcome: "I can find the best item for my money."

## 8.1 Read an item: base, item level, modifiers
Build: level-92; v2 level-70.
Idea: An item is a base type, an item level, and at most three prefixes and three suffixes.
Know first: 1.3, 11.1.
Terms: base type, implicit modifier.
Diagram: the Ring "Twin Coil" taken apart: base type, implicit modifier, item level, three lines and three open places.
Example: Twin Coil is a Two-Stone Ring. As an Amethyst Ring: chaos resistance 75, chaos maximum hit +48.0%, fire resistance 77.
Q1 Find: the open prefixes and suffixes of Twin Coil (2; 1). Why: room to craft.
Q2 Change: add the suffix "+25% to Global Critical Strike Multiplier"; read Hit DPS (5,803,555). Why: +4.0%.
Q3 Compare: her Body Armour lines on Saintly Chainmail, or on Sacred Chainmail (armour 15,835, effective hit pool +8.3%, level 84)? Why: "increased" multiplies the base type.
Q4 Explain: her Ring cannot roll "+(31-35)% to Chaos Resistance". Why: that tier needs item level 81, and hers is 75.
Q5 Transfer: the wand "Storm Needle": name each part. Which line holds 9.7% of her Hit DPS? Why: a new item, alone.
Game: read base type, item level and open places before the price.
Sources: PoB Item.lua; PoB Data/ModExplicit.lua; poedb Two-Stone Ring.
Options: none.

## 8.2 What each slot must give you
Build: level-92; v2 level-70.
Idea: Each slot has a job. The weapon carries damage, the shield and Body Armour carry defence, and small slots fill holes.
Know first: 5.1, 8.1.
Terms: none.
Diagram: the ten slots of level-92. A click takes an item off and shows the loss.
Example: level-92 without Weapon 1: Hit DPS -36.0%. Without Weapon 2: effective hit pool -61.3%. Without the Body Armour: -41.5% and fire resistance 52.
Q1 Find: the slot that holds the most Hit DPS (Weapon 1). Why: damage starts there.
Q2 Change: take off the Boots; read the fire maximum hit (29,049). Why: -58.6% from a slot with no damage.
Q3 Compare: the Gloves (Hit DPS -27.9%, effective hit pool -14.8%) against Ring 1 (-28.7%; -0.8%). Which is harder to replace? Why: one item, two jobs.
Q4 Explain: Ring 2 gives no damage. Without it, Dexterity is 89. What stops in the game? Why: Faster Attacks needs 111.
Q5 Transfer: level-70: which two slots hold her lightning resistance? Take each off (53). Why: the same reading on another build.
Game: write the job of each slot. Search for an item that does that job.
Sources: PoB ItemsTab.lua; builds/README.md; poe.ninja builds.
Options: none.

## 8.3 Stat weights: let PoB score the market
Build: level-70; v2 level-92.
Idea: PoB can test every modifier on an empty item in a slot. The gain is its weight, and a trade search adds weights up.
Know first: 5.3, 8.2.
Terms: stat weight.
Diagram: an empty Ring 1 on level-70 and modifiers with weights. He moves two sliders.
Example: level-70, Ring 1: "+25% to Global Critical Strike Multiplier" 53.1; "+25% to Chaos Resistance" 25.4; "+70 to maximum Life" 11.4.
Q1 Find: the highest weight for Ring 1. Why: this build only.
Q2 Change: repair-defence, Ring 2: read the top modifier ("+40% to Fire Resistance"; 111.6). Why: the hole decides.
Q3 Compare: level-70: "+70 to maximum Life" (effective hit pool +2.3%) against "+25% to Chaos Resistance" (+5.2%). Which? Why: her chaos resistance is -52.
Q4 Explain: "+40 to Dexterity" has weight 0, but without the ring Dexterity is 84. Why: PoB ignores requirements.
Q5 Transfer: level-92, Ring 2: critical strike multiplier 40.4, chaos resistance 39.8. Double the weight of the effective hit pool. Which wins? Why: he sets the weights.
Game: after the weights, check attributes and the resistance cap by hand.
Sources: PoB TradeQueryGenerator.lua; PoB TradeQuery.lua; pathofexile.com/trade.
Options: none.

## 8.4 Trade search, corrupted and Foulborn items
Build: level-92; v2 level-36.
Idea: A search is a list of lines that the item must have, and a top price.
Know first: 8.3, 9.1.
Terms: corrupted item, Foulborn item.
Diagram: a trade search: must have, weights and top price. Each result shows its gain for each Chaos Orb.
Example: level-92: her wand with the corrupted implicit modifier "+1 to Level of all Lightning Spell Skill Gems": Hit DPS +5.8%.
Q1 Find: level-36, Ring 2: the line that makes it a Foulborn item. Why: one line is replaced.
Q2 Change: level-36: wear the normal Berek's Respite; read Hit DPS (15,625). Why: -3.4%.
Q3 Compare: the corrupted wand (+5.8%) against her wand with two open places. Which? Why: a corrupted item never changes again.
Q4 Explain: the Foulborn line makes enemies explode. PoB shows no gain. Why: PoB does not count kills.
Q5 Transfer (outcome): find a ring for level-70 under his own top price. Paste it in PoB. Give the gain for each Chaos Orb, and what it breaks. Why: the outcome of topic 8.
Game: paste the item in PoB before you pay.
Sources: PoB Data/ModCorrupted.lua; PoB Data/ModFoulborn.lua; pathofexile.com/trade.
Options: none.
