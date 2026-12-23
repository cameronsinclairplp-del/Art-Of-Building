# Case builds

Ten real characters from the Covens ladder, patch 3.30. Each case study takes one of them apart. They were copied from poe.ninja on 23/12/2026 and they do not change.

| Case | Build | Damage in PoB | Hit pool in PoB | Lowest maximum hit | poe.ninja showed | Same |
| - | - | - | - | - | - | - |
| 1 | Penance Brand, Elementalist | Total DoT DPS 7,162,269 | 135,381 | 15,283 | 7.20M and 135k | yes |
| 2 | Lightning Tendrils of Eccentricity, Elementalist | Hit DPS 8,559,201 | 130,303 | 10,743 | 8.60M and 131k | yes |
| 3 | Ethereal Knives of the Massacre, Elementalist | Total DoT DPS 5,504,309 | 141,193 | 6,657 | 5.50M and 140k | yes |
| 4 | Divine Retribution, Gladiator | Hit DPS 9,248,659 | 1,061,705 | 32,212 | 9.20M and 1.10M | yes |
| 5 | Righteous Fire, Chieftain | Total DoT DPS 6,692,839 | 147,199 | 26,516 | 6.70M and 147k | yes |
| 6 | Kinetic Blast of Clustering, Necromancer | Hit DPS 5,423,457 | 162,889 | 10,378 | 7.00M and 164k | **no** |
| 7 | Cyclone, Slayer | Hit DPS 5,656,822 | 121,409 | 11,209 | 6.20M and 122k | **no** |
| 8 | Forbidden Rite of Soul Sacrifice, Occultist | Hit DPS 6,477,892 | 285,723 | 29,986 | 8.30M and 303k | **no** |
| 9 | Dominating Blow of Inspiring, Guardian | Hit DPS 7,893,659 | 185,869 | 16,666 | 8.00M and 186k | yes |
| 10 | Essence Drain, Occultist | Total DoT DPS 7,597,548 | 227,325 | 15,940 | 7.60M and 227k | yes |

"Lowest maximum hit" leaves out chaos, because several builds are immune to it.

## How they were chosen
1. The filter: 100,000 or more effective hit pool, and 1 to 10 million DPS (up to 50 million for Essence Drain).
2. For each skill, the character nearest to the middle of the list for hit pool and DPS, at level 92 or higher. So each one is a normal strong character, not the richest one.
3. Names, account IDs and item IDs were removed.

## How they were checked
`bash tools/engine/run.sh tools/engine/check-cases.lua` must print CASES READY. It loads all ten in PoB v2.69.1, compares the numbers with cases.lua, and proves that none has a custom modifier.

Three builds do not match poe.ninja. Use the engine's number, and say which skill part PoB shows:
- Case 6: PoB shows 5.42M Hit DPS and 9.00M Combined DPS. poe.ninja showed 7.0M.
- Case 7: PoB shows 9% less damage than poe.ninja.
- Case 8: PoB shows 6.48M with the skill part "1 Projectile" and 25.9M with "All Primary Projectiles". It also shows 12,403 energy shield, and poe.ninja showed 13,167.

## Read this before you write a case study
- poe.ninja sets the Configuration ticks, not the player. Run ticks.lua (below) and name the cause of each tick that moves a number. Only case 1 has had every cause checked.
- All ten have "Disable EHP gain when hit" ticked. It hides what a block gives back. Without it, the hit pool of case 1 goes from 135,381 to 393,649, case 5 goes up by 268%, and case 9 becomes infinite.
- In cases 4, 6, 8 and 10, the 15 Withered stacks are worth 40% to 55% of the damage. Ask how fast the build can apply them.
- PoB counts a guard skill as always active and writes "Guard" beside the hit pool.
- PoB does not remove a golem when the limit falls. Without Liege of the Primordial, the limit in case 1 falls from 4 to 2, and PoB still counts all four.

## Tools
- `CASE=01-penance-brand bash tools/engine/run.sh tools/engine/worth.lua` removes one item, gem, notable or keystone at a time and shows what is lost. About 90 seconds. Start every case study here.
- `CASE=01-penance-brand bash tools/engine/run.sh tools/engine/ticks.lua` shows which Configuration options move the numbers. About 30 seconds.
- `node tools/engine/code.mjs encode builds/cases/01-penance-brand.xml` makes the code that the learner imports.
- ladder.md shows which ascendancies play each skill.

## What each one teaches
1. **Penance Brand, Elementalist.** Ignite. The wand and Herald of Ash add new damage types, heralds multiply them, and block refills energy shield from armour.
2. **Lightning Tendrils of Eccentricity, Elementalist.** The main build of the course at its strongest. One amulet is worth 50% of the damage and costs critical strike chance. Without one flask she loses more than 90% of the hit pool.
3. **Ethereal Knives of the Massacre, Elementalist.** The same core as case 1 with a different skill. +3 gem levels on the amulet are worth 48%. Her physical maximum hit is only 6,657.
4. **Divine Retribution, Gladiator.** Life is damage and defence at the same time, through Rathpith Globe. Four supports that fit one skill are worth 44% to 65% each.
5. **Righteous Fire, Chieftain.** Damage over time with no hits. Fire resistance also protects against cold and lightning. 7,798 life regeneration each second.
6. **Kinetic Blast of Clustering, Necromancer.** One stat with many jobs: 6,381 mana becomes chaos damage through Whispers of Infinity. Chaos Inoculation: 1 life, 7,626 energy shield.
7. **Cyclone, Slayer.** An attack: without the weapon she loses 94% of the damage. 13 small hits each second. Evasion, suppression, block and Fortification together.
8. **Forbidden Rite of Soul Sacrifice, Occultist.** A trigger build. Cyclone casts the spell. Cast On Critical Strike is worth 72% and Cooldown Recovery 50%. A ring allows more curses.
9. **Dominating Blow of Inspiring, Guardian.** A strike skill with minions that help it. One ascendancy notable, Unwavering Crusade, is worth 73%.
10. **Essence Drain, Occultist.** Chaos damage over time. Gem levels do most of the work: the staff is worth 68% and Empower 31%. One jewel holds the whole hit pool.
