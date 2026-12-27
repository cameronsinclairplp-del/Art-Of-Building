# Case builds of the SSF section

Three real characters from the SSF Covens ladder, patch 3.30. All three are Necromancers with Animate Weapon of Ranged Arms. Case studies SC1 to SC3 take them apart. They were copied from poe.ninja on 27/12/2026 and they do not change.

Her own Hit DPS is 0. The damage is that of one Animated Weapon, in the row "Total DPS inc. Poison" under "Minion:" on the left side of PoB.

| Case | Build | One weapon in PoB | Weapons | All weapons | Hit pool in PoB | Lowest maximum hit | Life, energy shield | Block | poe.ninja showed | Same |
| - | - | - | - | - | - | - | - | - | - | - |
| SC1 | 01-early, level 91 | Hit DPS 17,079, poison 10,158, Total DPS inc. Poison 27,266 | 17 | 463,526 | 55,557 | 10,340 | 7,191 and 359 | 75% and 38% | 17k and 56k | yes |
| SC2 | 02-middle, level 98 | Hit DPS 64,206, poison 39,855, Total DPS inc. Poison 104,061 | 20 | 2,081,218 | 119,960 | 11,599 | 5,349 and 620 | 75% and 67% | 64k and 120k | yes |
| SC3 | 03-strong, level 98 | Hit DPS 148,848, poison 251,667, Total DPS inc. Poison 445,016 | 22 | 9,790,354 | 245,107 | 16,028 | 5,230 and 1,600 | 78% and 78% | 252k and 245k | yes |

"Lowest maximum hit" leaves out chaos. The DPS of poe.ninja is the larger of Hit DPS and poison DPS of one weapon: Hit DPS for the first two, poison DPS for the third.

## How they were chosen
1. The list: 1,261 characters of the SSF Covens ladder with this main skill. 1,178 of them have level 85 or higher.
2. **Early.** Levels 85 to 92 hold 263 characters. Their middle is 55k hit pool and 17k DPS. The nearest one has 56k and 17k, at level 91. She wears two unique items.
3. **Middle.** Levels 93 to 100 hold 915 characters. Their middle is 114k hit pool and 63k DPS. The nearest one, with 110k and 64k, has more unique items, Aegis Aurora and The Jinxed Juju among them. The second nearest, with 120k and 64k, wears two unique items, and her other items are rare with bench lines. The plan of SC2 asks for crafted rare items, so she is the build.
4. **Strong.** Levels 95 to 100 hold 712 characters. 95 of 100 have less than 245k DPS, and 90 of 100 have less than 243k hit pool. The nearest one to that place has 252k and 245k. So she is strong, and she is not the richest: the top of the list shows 823k.
5. Names, account IDs and item IDs were removed. The stat lines that PoB saves in a file were left out too, because PoB makes them again when it loads a build.

## How they came here
The builds pages of poe.ninja open only in the learner's own Chrome. A Cowork session read the import code of each character on its page, took the IDs out in the page, and carried the text over in parts of 900 characters. Each part and each whole code was checked against a SHA-256 made in the page. No file was downloaded.

## How they were checked
`bash tools/engine/run.sh tools/engine/check-cases.lua` must print CASES READY. It loads the ten case builds and these three in PoB v2.69.1. For these three it compares the numbers with cases.lua, and it proves that none has a custom modifier, an item ID or account data.

## Read this before you write a case study
- **The weapon of an Animated Weapon.** PoB gives each Animated Weapon the item in Weapon 1 of an item set. The gem names the set, in "Item Set:" beside the minion on the left side of PoB. In 01-early that is her own wand. In 02-middle and 03-strong, poe.ninja named the set "Animate Guardian". So the weapons of 02-middle hit with Dying Breath, an Iron Staff, and those of 03-strong hit with Kingmaker, a Despot Axe with 398 to 539 physical damage. In the game they use the ranged weapon or the Lingering Blade that she animates. With the set "Default", her own wand: 02-middle shows 109,785 for one weapon in place of 104,061, and 03-strong shows 288,543 in place of 445,016. So 03-strong is 54% too high in PoB.
- **The Animate Guardian.** 02-middle and 03-strong hold its items in the second item set, "Animate Guardian", and PoB counts them for the other minions. Without the gem, 02-middle loses 15.3% of the damage, and 03-strong loses 18.3% and 9.8% of the hit pool. 01-early has the gem and no items for it.
- **Ticks.** poe.ninja sets the Configuration ticks, not the player. `SSFCASE=01-early bash tools/engine/run.sh tools/engine/ticks.lua` clears one at a time. These move a number:
  - "Feeding Frenzy active": 13% to 14% of the damage in all three. The cause is the gem Feeding Frenzy with Raise Zombie.
  - "Endurance Charges" in 02-middle and 03-strong: 27.2% and 30.3% of the hit pool. The cause is Enduring Composure on the small cluster jewel.
  - "Disable EHP gain when hit" is ticked in all three. Without it the hit pool of 03-strong rises by 344%, because Aegis Aurora gives energy shield back on a block. 01-early rises by 0.8% and 02-middle by 3.0%.
  - "Is the enemy Blinded?" in 01-early: 4.0% of the hit pool. One jewel gives her minions a 4% chance to blind.
- **What poe.ninja did not tick.** No build has Withered Stacks, "Are you animating Lingering Blades?" or a number of poisons on the enemy. The stage builds of the course have honest ticks, so a number of a case build and a number of a stage build do not compare without the same ticks. "Are you animating Lingering Blades?" alone adds 7.9% in 01-early, 9.0% in 02-middle and 5.0% in 03-strong.
- **League content.** Each build fills the four slots Head, Body, Arm and Leg with an item of patch 3.30, and 01-early wears Foulborn Skin of the Loyal. The stage builds do not use this content. In 02-middle, Infected Leg is worth 4.0% of the damage.
- All three have Blood Magic, Eternal Blessing and Purity of Elements. In 02-middle and 03-strong, Bone Offering with Mistress of Sacrifice holds 43.0% and 53.7% of the hit pool. 01-early does not have Mistress of Sacrifice, so Bone Offering gives her nothing.

## Tools
- `SSFCASE=01-early bash tools/engine/run.sh tools/engine/worth.lua` removes one item, gem, notable or keystone at a time and shows what is lost. The damage is that of all weapons. `TOP=22` shows more rows. Start every case study here.
- `SSFCASE=01-early bash tools/engine/run.sh tools/engine/ticks.lua` shows which Configuration options move the numbers.
- `node tools/engine/code.mjs encode builds/ssf-cases/01-early.xml` makes the code that the learner imports.
- ladder.md shows who plays this skill on the SSF ladder.

## What each one teaches
1. **01-early, level 91.** A character with drops and bench lines. One rare wand is worth 52.2% of the damage, and it has the trigger line from the bench. Her body armour is a unique item with six linked sockets that cannot change. The shield is worth 68.6% of the hit pool. Chance to poison is 100% with Chance to Poison in the links.
2. **02-middle, level 98.** The Covenant is worth 63.6% of the damage, and Despair 40.2%. Her wand has three bench lines. The helmet, the gloves and the boots have Eldritch implicit modifiers. The large cluster jewel is worth 25.0%. Endurance Charges hold 27.2% of the hit pool.
3. **03-strong, level 98.** Aegis Aurora is worth 65.4% of the hit pool. Ashes of the Stars is worth 19.1% of the damage. Her links have Unbound Ailments and Vile Toxins, so the poison is larger than the hit. The Animate Guardian carries Kingmaker. PoB shows 54% too much, because of the weapon that poe.ninja named.
