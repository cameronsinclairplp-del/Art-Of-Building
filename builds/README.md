# Practice builds

`bash tools/builds/make.sh` makes all 14 builds, their numbers and this page. Do not write here by hand: change tools/builds/defs.lua.
`bash tools/builds/check.sh` loads the 14 codes in a new engine and compares them with this page. It must print BUILDS READY.

Folders: builds/practice/ holds the 14 builds, builds/cases/ the ten real characters, builds/ssf/ the nine stages of the SSF course character, and builds/source/ the start points.

## What each build is for

| Build | Level | Class | What it is for | Cost level | Unique items, in divine |
|---|---|---|---|---|---|
| level-1 | 1 | Witch | The first hour: one skill, one wand, no points. | none | none |
| level-36 | 36 | Elementalist | The middle of the story. Lesson 0.0 uses the same character. | low | 2.8 (no price for String of Servitude) |
| level-70 | 70 | Elementalist | The first maps, with magic and simple rare items. | very low | none |
| level-92 | 92 | Elementalist | Exam 1: it reaches all of the marks, so the marks are possible. | low to middle | 0.0 |
| level-97 | 97 | Elementalist | The last stage of the course character, with Chaos Inoculation and expensive items. | high | 9.6 |
| low-life | 92 | Elementalist | Low life against the life version, both at level 92. | middle | 1.0 |
| chaos-inoculation | 92 | Elementalist | Chaos Inoculation against the life version, both at level 92. | middle | 0.0 |
| repair-damage | 92 | Elementalist | A build to repair: the damage is too low. | as level-92 | 0.0 |
| repair-mana | 92 | Elementalist | A build to repair: she cannot pay for the skill. | as level-92 | 0.0 |
| repair-defence | 92 | Elementalist | A build to repair: one kind of hit kills her. | as level-92 | 0.0 |
| ethereal-knives | 80 | Assassin | A projectile spell with physical damage and critical strikes. | low | none |
| penance-brand | 80 | Elementalist | A brand that ignites: damage over time that starts from a hit. | low | none |
| righteous-fire | 80 | Chieftain | Damage over time without a hit, paid with life. | low | none |
| arc | 80 | Inquisitor | A spell that chains, and that is not a channelling skill. | low | none |

The price of the unique items is from poe.ninja, league Covens, 23/12/2026. The price of a rare item is not in any list, so the cost level is a judgement. Price the rare items on the trade site before an exam.

## The eight numbers

The damage is against a Pinnacle boss, but at level 1 it is against a normal enemy. The lowest maximum hit leaves out chaos. The last column is the lowest elemental maximum hit, which the exams use.

| Build | Damage | Hits per second | Critical strike chance | Life and energy shield | Effective hit pool | Lowest maximum hit | Fire, cold, lightning, chaos | Mana cost and regeneration, each second | Lowest elemental maximum hit |
|---|---|---|---|---|---|---|---|---|---|
| level-1 | 22 Hit DPS | 5.00 | 37.3% | 57 and 0 | 49 | 57 | 0, 0, 0, 0 | 5.0 and 1.0 | 57 |
| level-36 | 16,174 Hit DPS | 9.30 | 43.7% | 876 and 139 | 2,312 | 1,043 | 75, 75, 75, 30 | 46.5 and 58.2 | 3,625 |
| level-70 | 330,365 Hit DPS | 8.15 | 66.4% | 3,249 and 739 | 38,743 | 7,993 | 75, 75, 75, -52 | 57.0 and 108.6 | 32,525 |
| level-92 | 5,578,232 Hit DPS | 10.35 | 72.0% | 6,276 and 1,961 | 119,698 | 20,926 | 79, 79, 79, 63 | 93.1 and 123.1 | 56,080 |
| level-97 | 25,653,393 Hit DPS | 13.70 | 79.7% | 1 and 8,222 | 589,627 | 16,952 | 81, 81, 82, -60 | 123.3 and 208.0 | 59,494 |
| low-life | 18,206,942 Hit DPS | 13.00 | 87.8% | 1,706 and 8,545 | 49,126 | 15,196 | 75, 75, 76, -52 | 143.0 and 146.8 | 48,750 |
| chaos-inoculation | 12,149,007 Hit DPS | 12.27 | 89.7% | 1 and 9,904 | 75,587 | 16,549 | 75, 75, 76, -52 | 98.2 and 174.4 | 53,356 |
| repair-damage | 4,164,471 Hit DPS | 10.35 | 41.1% | 6,276 and 1,961 | 119,698 | 20,926 | 79, 79, 79, 63 | 103.5 and 123.1 | 56,080 |
| repair-mana | 6,713,091 Hit DPS | 10.35 | 74.1% | 6,276 and 1,961 | 98,176 | 15,838 | 79, 79, 79, 63 | 93.1 and 123.1 | 51,766 |
| repair-defence | 5,578,232 Hit DPS | 10.35 | 72.0% | 6,326 and 1,961 | 100,505 | 21,036 | 52, 79, 79, 63 | 93.1 and 123.1 | 33,188 |
| ethereal-knives | 597,927 Hit DPS | 3.60 | 100.0% | 5,344 and 469 | 18,591 | 6,342 | 75, 75, 75, -14 | 104.4 and 108.3 | 20,761 |
| penance-brand | 717,797 Total DoT DPS | 1.97 | 7.2% | 4,293 and 1,412 | 18,588 | 6,581 | 75, 75, 80, 25 | 136.2 and 140.7 | 20,375 |
| righteous-fire | 269,514 Total DoT DPS | 0.00 | 0.0% | 6,493 and 0 | 24,897 | 9,376 | 76, 76, 76, 71 | 0.0 and 16.0 | 24,048 |
| arc | 1,091,022 Hit DPS | 5.43 | 74.1% | 4,543 and 1,228 | 16,297 | 6,832 | 75, 75, 75, -6 | 100.5 and 106.8 | 22,403 |

## One good choice

- **level-1**: Lightning Tendrils from the first level, so each later level makes the same skill stronger.
- **level-36**: Four golems at level 36: Liege of the Primordial gives two more, and each golem gives its own buff.
- **level-70**: Sigil of Power and Infused Channelling: she stands still to channel, so a buff on the ground always counts.
- **level-92**: More maximum resistance and life in place of more Hit DPS, because the damage was already above the mark.
- **level-97**: Cluster jewels: they add strong points after the main tree has no more good ones near.
- **low-life**: Discipline with Arrogance: it reserves life, so she is on low life and Pain Attunement works.
- **chaos-inoculation**: Chaos Inoculation: life is 1, chaos damage does nothing, and every defence point goes into energy shield.
- **ethereal-knives**: Brutality: all of the damage is physical, so it loses nothing.
- **penance-brand**: Shaper of Flames: every hit ignites, so she needs no chance to ignite.
- **righteous-fire**: Life regeneration on five items: it is larger than the fire that he burns with.
- **arc**: Inevitable Judgement: a critical strike ignores the enemy's elemental resistances.

## The cause of each Configuration tick

Every build also sets the boss and the resistance penalty. A build that is not here has no tick.

### level-70

| Option | Value | Cause |
|---|---|---|
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Effect of Shock | 12 | The script works out this number from the average critical strike and the game's own formula. |
| Time spent stationary | 1 | Lightning Tendrils: she stands still while she channels. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### level-92

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 28 | The script works out this number from the average critical strike and the game's own formula. |
| Time spent stationary | 1 | Lightning Tendrils: she stands still while she channels. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### level-97

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 53 | The script works out this number from the average critical strike and the game's own formula. |
| Have you used a Movement Skill Recently | on | Flame Dash: one use in the last 4 seconds. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Channeling for # seconds | 3 | Lightning Tendrils: 3 seconds of channelling without a stop. |
| Do you use Power Charges | on | Power Charge On Critical Support. |

### low-life

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 49 | The script works out this number from the average critical strike and the game's own formula. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### chaos-inoculation

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 33 | The script works out this number from the average critical strike and the game's own formula. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### repair-damage

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 28 | The script works out this number from the average critical strike and the game's own formula. |
| Time spent stationary | 1 | Lightning Tendrils: she stands still while she channels. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### repair-mana

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 30 | The script works out this number from the average critical strike and the game's own formula. |
| Time spent stationary | 1 | Lightning Tendrils: she stands still while she channels. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### repair-defence

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Shocked | on | Lightning Tendrils: a critical strike with lightning damage always shocks. |
| Is the enemy Unnerved | on | Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second. |
| Effect of Shock | 28 | The script works out this number from the average critical strike and the game's own formula. |
| Time spent stationary | 1 | Lightning Tendrils: she stands still while she channels. |
| Is Infusion active | on | Infused Channelling: it gives Infusion while she channels. |
| Stages | 4 | Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum. |
| Do you use Power Charges | on | Caster Mastery: a Power Charge each second while channelling. |

### ethereal-knives

| Option | Value | Cause |
|---|---|---|
| Do you use Power Charges | on | Unstable Infusion: 15% chance of a Power Charge on a critical strike, 30% on other hits. |

### penance-brand

| Option | Value | Cause |
|---|---|---|
| Do you have Convergence | on | Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight. |
| Is the enemy Ignited | on | Shaper of Flames: every hit ignites. |

### righteous-fire

| Option | Value | Cause |
|---|---|---|
| Time spent stationary | 1 | Righteous Fire: it burns without a cast, so he can stand still beside the boss. |

### arc

| Option | Value | Cause |
|---|---|---|
| Is the enemy Shocked | on | Arc: a critical strike with lightning damage always shocks. |
| Effect of Shock | 13 | The script works out this number from the average critical strike and the game's own formula. |

# SSF stage builds

`bash tools/ssf/make.sh` makes the nine builds in builds/ssf/, their numbers and this part. Do not write here by hand: change tools/ssf/defs.lua.
`bash tools/builds/check.sh` loads the nine codes in a new engine and compares them with this part. It must print STAGES READY, then BUILDS READY.
She is the SSF course character of docs/SSF.md: a Witch, and a Necromancer after the first Labyrinth. Each tree is a tree of builds/source/ssf-guide.xml, but ssf-95 is a real character.

## The stages

| Build | Level | Where she is | Level of the area | Resistance penalty | Enemy in PoB | Tree of the guide |
|---|---|---|---|---|---|---|
| ssf-12 | 12 | Act 1, before Merveil | 13 | 0% | a normal enemy | LvLing Tree lvl 12 |
| ssf-24 | 24 | The start of Act 3, before the first Labyrinth | 23 | 0% | a normal enemy | LvLing Tree lvl 24 |
| ssf-36 | 36 | Act 4, after the first Labyrinth | 36 | 0% | a normal enemy | LvLing Tree lvl 36 |
| ssf-48 | 48 | Act 6, after the first resistance penalty | 48 | -30% | a normal enemy | LvLing Tree lvl 48 |
| ssf-60 | 60 | Act 9, after the second Labyrinth | 61 | -30% | a normal enemy | LvLing Tree lvl 60 |
| ssf-70 | 70 | The first maps, after the third Labyrinth | 70 | -60% | a Pinnacle boss | LvLing Tree lvl 70 |
| ssf-80 | 80 | Maps of tier 10, on the day of the swap to Animate Weapon of Ranged Arms | 77 | -60% | a Pinnacle boss | LvLing Tree lvl 80 (Respec 18 points) |
| ssf-92 | 92 | Maps of tier 16 | 83 | -60% | a Pinnacle boss | LvLing Tree lvl 92 (Respec 11) {1} |
| ssf-95 | 95 | The end target: a real character | 83 | -60% | a Pinnacle boss | its own tree |

## The eight numbers of a minion build

The damage of all minions is the Combined DPS of one minion, times the minion limit. PoB shows these two numbers, and not the product.
For ssf-12 the limit is 20 spirits. She has fewer at one time in a fight, because each cast makes one and it lasts some seconds.
The lowest maximum hit leaves out chaos. The last column is the cost of the main skill each second, against what pays for it.

| Build | Main skill, gem level | Combined DPS of one | Minion limit | Damage of all minions | Chance to poison | Life | Effective hit pool | Lowest maximum hit | Fire, cold, lightning, chaos | Cost and regeneration, each second |
|---|---|---|---|---|---|---|---|---|---|---|
| ssf-12 | Summon Raging Spirit, 4 | 85 | 20 | 1,696 | 40% | 426 | 529 | 482 | 0, 25, 9, 0 | 14.7 and 7.9 mana |
| ssf-24 | Absolution, 5 | 607 | 3 | 1,822 | 0% | 922 | 1,150 | 1,029 | 73, 75, 75, 0 | 38.9 and 13.7 mana |
| ssf-36 | Absolution, 8 | 3,617 | 3 | 10,851 | 0% | 1,538 | 1,919 | 1,738 | 75, 75, 75, 8 | 60.7 and 35.8 mana |
| ssf-48 | Absolution, 12 | 11,053 | 3 | 33,159 | 0% | 2,438 | 3,206 | 2,767 | 75, 75, 75, -22 | 51.0 and 62.6 mana |
| ssf-60 | Absolution, 16 | 32,236 | 3 | 96,707 | 0% | 3,556 | 10,675 | 4,286 | 76, 76, 76, -22 | 51.4 and 88.7 mana |
| ssf-70 | Absolution, 21 | 50,450 | 3 | 151,350 | 0% | 4,553 | 16,811 | 5,527 | 78, 79, 78, -13 | 59.1 and 96.9 mana |
| ssf-80 | Animate Weapon of Ranged Arms, 17 | 17,443 | 14 | 244,196 | 40% | 6,336 | 87,139 | 11,117 | 79, 79, 78, 3 | 55.7 and 361.8 life |
| ssf-92 | Animate Weapon of Ranged Arms, 21 | 26,213 | 16 | 419,416 | 66% | 6,770 | 95,162 | 12,123 | 79, 79, 78, 52 | 60.1 and 189.6 life |
| ssf-95 | Animate Weapon of Ranged Arms, 21 | 25,024 | 18 | 450,425 | 100% | 6,830 | 129,993 | 14,612 | 80, 79, 79, 75 | 63.0 and 234.2 life |

Two more rows for a swap sheet: the life of one minion and its lowest elemental resistance.

| Build | Minion | Life of one minion | Lowest elemental resistance |
|---|---|---|---|
| ssf-12 | Raging Spirit | 101 | 40% |
| ssf-24 | Sentinel of Absolution | 577 | 40% |
| ssf-36 | Sentinel of Absolution | 1,164 | 70% |
| ssf-48 | Sentinel of Absolution | 2,352 | 75% |
| ssf-60 | Sentinel of Absolution | 6,539 | 75% |
| ssf-70 | Sentinel of Absolution | 11,778 | 75% |
| ssf-80 | Animated Weapon | 6,847 | 75% |
| ssf-92 | Animated Weapon | 19,649 | 83% |
| ssf-95 | Animated Weapon | 14,362 | 75% |

## The cause of each Configuration tick

Every stage sets two options. The enemy is a normal enemy in the story and a Pinnacle boss from level 70. The resistance penalty is that of her act: 0% before the end of Act 5, -30% after it, and -60% after Act 10.
No stage has another tick. The options that her build can cause are in docs/plan/ssf-README.md, and the lessons set them one at a time.

## The items and their sources

"First level" is the first level at which she can have the item: the level of its area, or the level that the item needs. An item level is at most 2 above the area.

### ssf-12

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Healthy Jade Amulet | 9 | Drop | The Upper Prison (Act 1) | 9 | A magic amulet. Its Dexterity lets her use Chance to Poison. |
| Belt | Healthy Leather Belt | 9 | Drop | The Upper Prison (Act 1) | 9 | A magic belt from the ground. |
| Body Armour | Sanguine Simple Robe | 13 | Drop | The Cavern of Wrath (Act 1) | 12 | A magic robe with three linked sockets. |
| Boots | Runner's Wool Shoes | 8 | Drop | The Lower Prison (Act 1) | 8 | A magic pair with movement speed. Look at the vendor's list after each level too. |
| Flask 1 | Large Life Flask | 7 | Vendor | The Climb (Act 1) | 7 | The vendor's list in Lioneye's Watch. |
| Flask 2 | Large Life Flask | 7 | Vendor | The Climb (Act 1) | 7 | The vendor's list in Lioneye's Watch. |
| Flask 3 | Large Mana Flask | 7 | Vendor | The Climb (Act 1) | 7 | The vendor's list in Lioneye's Watch. |
| Flask 4 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission. |
| Gloves | Healthy Wool Gloves of the Cloud | 9 | Drop | The Upper Prison (Act 1) | 9 | A magic pair from the ground. |
| Helmet | Sanguine Vine Circlet | 13 | Drop | The Ship Graveyard Cave (Act 1) | 12 | A magic helmet with two linked sockets. |
| Ring 1 | Sapphire Ring | 11 | Vendor recipe | The Ship Graveyard (Act 1) | 11 | One Iron Ring and one blue skill gem to a vendor. The ring needs level 8. It is for Merveil, who deals cold damage. |
| Ring 2 | Healthy Coral Ring of the Brute | 9 | Drop | The Upper Prison (Act 1) | 9 | A magic ring from the ground. Its Strength lets her use Shield Charge. |
| Weapon 1 | Cobalt Goat's Horn of Excitement | 13 | Drop | The Ship Graveyard (Act 1) | 11 | A magic wand with mana. No wand below level 20 can have minion damage, and her spells cost much mana. |
| Weapon 2 | Healthy Twig Spirit Shield | 9 | Vendor | The Upper Prison (Act 1) | 9 | A magic shield from the vendor's list in Lioneye's Watch, or from the ground. |

### ssf-24

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sanguine Amber Amulet of the Salamander | 24 | Drop | The Caverns (Act 2) | 22 | A magic amulet from the ground. |
| Belt | Plain Cord, Leather Belt | 24 | Drop | The Ancient Pyramid (Act 2) | 23 | A rare belt from the ground. |
| Body Armour | Dust Wrap, Scholar's Robe | 24 | Drop | The Ancient Pyramid (Act 2) | 23 | A rare robe with three linked sockets. |
| Boots | Runner's Wool Shoes of the Seal | 24 | Drop | The Caverns (Act 2) | 22 | A magic pair with movement speed. |
| Flask 1 | Grand Life Flask | 20 | Vendor | The Vaal Ruins (Act 2) | 20 | The vendor's list in The Forest Encampment. |
| Flask 2 | Grand Life Flask | 20 | Vendor | The Vaal Ruins (Act 2) | 20 | The vendor's list in The Forest Encampment. |
| Flask 3 | Grand Mana Flask | 20 | Vendor | The Vaal Ruins (Act 2) | 20 | The vendor's list in The Forest Encampment. |
| Flask 4 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Ash Grasp, Wool Gloves | 24 | Drop | The Caverns (Act 2) | 22 | A rare pair from the ground. |
| Helmet | Taskmaster's Iron Circlet of the Salamander | 24 | Craft | The Caverns (Act 2) | 22 | Orbs of Alteration on a magic helmet with three linked sockets, until it has +1 to Level of all Minion Skill Gems. Then an Orb of Augmentation. |
| Ring 1 | Twin Loop, Two-Stone Ring | 24 | Drop | The Ancient Pyramid (Act 2) | 23 | A rare ring from the ground. |
| Ring 2 | Sanguine Sapphire Ring of the Wrestler | 24 | Vendor recipe | The Caverns (Act 2) | 22 | One Iron Ring and one blue skill gem to a vendor, then an Orb of Transmutation and Orbs of Alteration. |
| Weapon 1 | Marchioness's Calling Wand of Coercion | 24 | Craft | The Ancient Pyramid (Act 2) | 23 | A normal Calling Wand from the ground. An Orb of Transmutation, then Orbs of Alteration until minions deal more damage. |
| Weapon 2 | Elm Ward, Yew Spirit Shield | 24 | Drop | The Caverns (Act 2) | 22 | A rare shield from the ground. |

### ssf-36

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Stout Amber Amulet of Elation | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A magic amulet from the ground. |
| Belt | Ox Strap, Heavy Belt | 34 | Drop | The Dried Lake (Act 4) | 34 | A rare belt from the ground. Heavy Belt gives Strength. |
| Body Armour | Pale Shroud, Mage's Vestment | 34 | Drop | The Dried Lake (Act 4) | 34 | A rare robe with four linked sockets. Two suffixes are still open. |
| Boots | Soft Tread, Silk Slippers | 32 | Drop | The Archives (Act 3) | 31 | A rare pair with movement speed. |
| Flask 1 | Simmering Giant Life Flask of Warding | 30 | Craft | The Lunaris Temple Level 2 (Act 3) | 30 | Orbs of Alteration on a normal flask. |
| Flask 2 | Colossal Life Flask | 33 | Vendor | The Aqueduct (Act 4) | 33 | The vendor's list in Highgate. |
| Flask 3 | Colossal Mana Flask | 33 | Vendor | The Aqueduct (Act 4) | 33 | The vendor's list in Highgate. |
| Flask 4 | Granite Flask | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Thread Hold, Silk Gloves | 32 | Drop | The Archives (Act 3) | 31 | A rare pair from the ground. |
| Helmet | Taskmaster's Iron Circlet of the Drake | 25 | Craft | The Crematorium (Act 3) | 25 | The craft of level 24 on a helmet of item level 25 or more: it can have four sockets. The links come from Orbs of Fusing. |
| Ring 1 | Twin Loop, Two-Stone Ring | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A rare ring from the ground. Two suffixes are still open. |
| Ring 2 | Ember Coil, Ruby Ring | 30 | Vendor recipe | The Lunaris Temple Level 2 (Act 3) | 30 | One Iron Ring and one red skill gem to a vendor, then an Orb of Alchemy. |
| Weapon 1 | Grave Whisper, Calling Wand | 34 | Craft | The Aqueduct (Act 4) | 33 | The craft of level 24 on a new wand, then a Regal Orb. |
| Weapon 2 | Marrow Guard, Bone Spirit Shield | 32 | Crafting bench | The Archives (Act 3) | 31 | A rare shield with life. Two suffixes are still open. Bench: "+(16-20)% to Lightning Resistance", 1 Orb of Transmutation. |

### ssf-48

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sun Drop, Citrine Amulet | 45 | Drop | The Coast (Act 6) | 45 | A rare amulet from the ground. |
| Belt | Ox Strap, Heavy Belt | 45 | Drop | The Coast (Act 6) | 45 | A rare belt from the ground. |
| Body Armour | Pale Shroud, Mage's Vestment | 45 | Drop | The Twilight Strand (Act 6) | 45 | A rare robe with four linked sockets. |
| Boots | Soft Tread, Scholar Boots | 45 | Drop | The Coast (Act 6) | 45 | A rare pair with movement speed. |
| Flask 1 | Simmering Hallowed Life Flask of Warding | 45 | Craft | The Coast (Act 6) | 45 | Orbs of Alteration on a normal flask. |
| Flask 2 | Hallowed Life Flask | 45 | Vendor | The Coast (Act 6) | 45 | The vendor's list in Lioneye's Watch, Act 6. |
| Flask 3 | Hallowed Mana Flask | 45 | Vendor | The Coast (Act 6) | 45 | The vendor's list in Lioneye's Watch, Act 6. |
| Flask 4 | Granite Flask | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Thread Hold, Embroidered Gloves | 45 | Drop | The Coast (Act 6) | 45 | A rare pair from the ground. |
| Helmet | Still Brow, Bone Circlet | 41 | Craft | The Slave Pens (Act 5) | 41 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. Four linked sockets. |
| Ring 1 | Twin Loop, Two-Stone Ring | 45 | Drop | The Coast (Act 6) | 45 | A rare ring from the ground. |
| Ring 2 | Clear Facet, Prismatic Ring | 45 | Vendor recipe | The Coast (Act 6) | 45 | Three different Two-Stone Rings to a vendor, then an Orb of Alchemy, then the bench. Bench: "+(16-20)% to Cold Resistance", 1 Orb of Transmutation. |
| Weapon 1 | Grave Whisper, Calling Wand | 46 | Craft | The Mud Flats (Act 6) | 46 | Orbs of Alteration on a new Calling Wand until minions deal more damage, then a Regal Orb. |
| Weapon 2 | Tusk Wall, Ivory Spirit Shield | 46 | Crafting bench | The Mud Flats (Act 6) | 46 | A rare shield with life. Bench: "+(21-28)% to Lightning Resistance", 1 Orb of Alchemy. |

### ssf-60

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sun Drop, Citrine Amulet | 56 | Drop | Doedre's Cesspool (Act 8) | 56 | A rare amulet from the ground. |
| Belt | Ox Strap, Heavy Belt | 58 | Drop | The Grain Gate (Act 8) | 57 | A rare belt from the ground. |
| Body Armour | Hollow Mail, Loricated Ringmail | 60 | Drop | The Lunaris Temple Level 2 (Act 8) | 59 | A rare body armour with armour and energy shield, and four linked sockets. Life from the tree: the body armour has no life line, because of the Life Mastery. |
| Boots | Long Tread, Zealot Boots | 56 | Drop | Doedre's Cesspool (Act 8) | 56 | A rare pair with movement speed. |
| Flask 1 | Ebullient Sanctified Life Flask of Warding | 58 | Craft | The Grain Gate (Act 8) | 57 | Orbs of Alteration on a normal flask. |
| Flask 2 | Sanctified Life Flask | 55 | Vendor | The Sarn Ramparts (Act 8) | 55 | The vendor's list in The Sarn Encampment, Act 8. |
| Flask 3 | Sanctified Mana Flask | 55 | Vendor | The Sarn Ramparts (Act 8) | 55 | The vendor's list in The Sarn Encampment, Act 8. |
| Flask 4 | Granite Flask | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Iron Hold, Zealot Gloves | 56 | Drop | Doedre's Cesspool (Act 8) | 56 | A rare pair from the ground. |
| Helmet | Still Brow, Necromancer Circlet | 58 | Craft | The Grain Gate (Act 8) | 57 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. Four linked sockets. |
| Ring 1 | Twin Loop, Two-Stone Ring | 56 | Drop | Doedre's Cesspool (Act 8) | 56 | A rare ring from the ground. |
| Ring 2 | Knuckle Band, Bone Ring | 56 | Drop | Doedre's Cesspool (Act 8) | 56 | A rare Bone Ring: its own line gives resistance to minions. |
| Weapon 1 | Grave Whisper, Calling Wand | 58 | Craft | The Grain Gate (Act 8) | 57 | Orbs of Alteration on a new Calling Wand until minions deal more damage, then a Regal Orb. A Convening Wand needs 183 Intelligence, and she has less. |
| Weapon 2 | Tusk Wall, Ivory Spirit Shield | 58 | Crafting bench | The Grain Gate (Act 8) | 57 | A rare shield with life. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |

### ssf-70

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sun Drop, Citrine Amulet | 66 | Drop | The Desecrated Chambers (Act 10) | 65 | A rare amulet from the ground. |
| Belt | Ox Strap, Heavy Belt | 68 | Drop | The Feeding Trough (Act 10) | 67 | A rare belt from the ground. |
| Body Armour | Hollow Mail, Conquest Chainmail | 70 | Crafting bench | The Haunted Reliquary | 68 | A rare body armour with armour and energy shield, and four linked sockets. Life from the tree: the body armour has no life line, because of the Life Mastery. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |
| Boots | Long Tread, Legion Boots | 66 | Drop | The Desecrated Chambers (Act 10) | 65 | A rare pair with movement speed. |
| Flask 1 | Effusive Divine Life Flask of Warding | 68 | Craft | The Feeding Trough (Act 10) | 67 | Orbs of Alteration on a normal flask. |
| Flask 2 | Divine Life Flask | 64 | Vendor | The Cathedral Rooftop (Act 10) | 64 | The vendor's list in Oriath, Act 10. |
| Flask 3 | Divine Mana Flask | 64 | Vendor | The Cathedral Rooftop (Act 10) | 64 | The vendor's list in Oriath, Act 10. |
| Flask 4 | Granite Flask | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Iron Hold, Legion Gloves | 66 | Drop | The Desecrated Chambers (Act 10) | 65 | A rare pair from the ground. |
| Helmet | Still Brow, Magistrate Crown | 68 | Crafting bench | The Feeding Trough (Act 10) | 67 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. The bench line gives the Intelligence for the wand. Four linked sockets. Bench: "+(21-25) to Intelligence", 2 Orbs of Alchemy. |
| Ring 1 | Twin Loop, Two-Stone Ring | 66 | Drop | The Desecrated Chambers (Act 10) | 65 | A rare ring from the ground. |
| Ring 2 | Knuckle Band, Bone Ring | 66 | Drop | The Desecrated Chambers (Act 10) | 65 | A rare Bone Ring: its own line gives resistance to minions. |
| Weapon 1 | Choir Splinter, Convening Wand | 68 | Craft | The Feeding Trough (Act 10) | 67 | Orbs of Alteration on a normal Convening Wand until minions deal more damage, then a Regal Orb. |
| Weapon 2 | Old Tide, Fossilised Spirit Shield | 68 | Crafting bench | The Feeding Trough (Act 10) | 67 | A rare shield with life. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |

### ssf-80

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sun Drop, Citrine Amulet | 77 | Drop | maps of level 77 | 77 | A rare amulet from the ground. |
| Belt | Ox Strap, Heavy Belt | 77 | Drop | maps of level 77 | 77 | A rare belt from the ground. |
| Body Armour | Hollow Mail, Conquest Chainmail | 77 | Crafting bench | maps of level 77 | 77 | A rare body armour with five linked sockets: Orbs of Fusing, 150 at the bench. Life from the tree: the body armour has no life line, because of the Life Mastery. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |
| Boots | Long Tread, Legion Boots | 77 | Drop | maps of level 77 | 77 | A rare pair with movement speed. |
| Flask 1 | Effusive Divine Life Flask of Warding | 68 | Craft | The Feeding Trough (Act 10) | 67 | Orbs of Alteration on a normal flask. |
| Flask 2 | Divine Life Flask | 64 | Vendor | The Cathedral Rooftop (Act 10) | 64 | The vendor's list in Oriath, Act 10. |
| Flask 3 | Quartz Flask | 70 | Drop | Arcade (map) | 70 | A normal flask from the ground. |
| Flask 4 | Granite Flask | 30 | Drop | The Lunaris Temple Level 2 (Act 3) | 30 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Iron Hold, Legion Gloves | 77 | Drop | maps of level 77 | 77 | A rare pair from the ground, with the Dexterity that Animate Weapon needs. |
| Helmet | Still Brow, Magistrate Crown | 77 | Crafting bench | maps of level 77 | 77 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb. The bench line gives the Intelligence for the wand. Four linked sockets. Bench: "+(21-25) to Intelligence", 2 Orbs of Alchemy. |
| Jewel socket 26196 | Dull Gaze, Ghastly Eye Jewel | 70 | Drop | Arcade (map) | 70 | A rare jewel from an Abyss. |
| Ring 1 | Twin Loop, Two-Stone Ring | 77 | Drop | maps of level 77 | 77 | A rare ring from the ground. |
| Ring 2 | Violet Band, Amethyst Ring | 77 | Drop | maps of level 77 | 77 | A rare ring from the ground. |
| Weapon 1 | Choir Splinter, Convening Wand | 77 | Craft | maps of level 77 | 77 | Orbs of Alteration on a normal Convening Wand until minions deal more damage, then a Regal Orb. |
| Weapon 2 | Old Tide, Mosaic Kite Shield | 77 | Crafting bench | maps of level 77 | 77 | A rare shield with block and life. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |

### ssf-92

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Sun Drop, Citrine Amulet | 83 | Drop | maps of level 83 | 83 | A rare amulet from the ground. The oils of Blight give the notable Decay Ward. |
| Belt | Pit Strap, Stygian Vise | 83 | Drop | maps of level 83 | 83 | A rare belt from an Abyss. |
| Belt Abyssal Socket 1 | Green Gaze, Ghastly Eye Jewel | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration on a jewel from an Abyss until it has chance to poison. |
| Body Armour | Hollow Mail, Saintly Chainmail | 83 | Crafting bench | maps of level 83 | 83 | A rare body armour with six linked sockets: Orbs of Fusing, 1,500 at the bench. Life from the tree: the body armour has no life line, because of the Life Mastery. Bench: "+(29-35)% to Lightning Resistance", 3 Chaos Orbs. |
| Boots | Long Tread, Crusader Boots | 83 | Crafting bench | maps of level 83 | 83 | A rare pair with movement speed. Bench: "+(29-35)% to Cold Resistance", 3 Chaos Orbs. |
| Flask 1 | Effusive Divine Life Flask of Warding | 80 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 2 | Masochist's Quartz Flask of the Lynx | 80 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 3 | Masochist's Granite Flask of the Pangolin | 80 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 4 | Jade Flask | 80 | Drop | maps of level 83 | 83 | A normal flask from the ground. |
| Flask 5 | Quicksilver Flask | 4 | Quest | The Mud Flats (Act 1) | 4 | A reward of the quest Mercy Mission, still in use. |
| Gloves | Iron Hold, Crusader Gloves | 83 | Drop | maps of level 83 | 83 | A rare pair from the ground. |
| Helmet | Still Brow, Praetor Crown | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb and the bench. Four linked sockets. Bench: "+(21-25) to Intelligence", 2 Orbs of Alchemy. |
| Jewel socket 26196 | Dull Gaze, Ghastly Eye Jewel | 83 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 26725 | Wet Gaze, Ghastly Eye Jewel | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration on a jewel from an Abyss until it has chance to poison. |
| Jewel socket 36634 | Cold Gaze, Ghastly Eye Jewel | 83 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 49080 | Early, Small Cluster Jewel | 0 | Craft | maps of level 83 | 83 | Orbs of Alteration on a small cluster jewel from a map until it has Enduring Composure. |
| Jewel socket 55190 | Early, Medium Cluster Jewel | 0 | Craft | maps of level 83 | 83 | Orbs of Alteration on a medium cluster jewel from a map until it has Life from Death. |
| Jewel socket 61419 | Still Gaze, Ghastly Eye Jewel | 83 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Ring 1 | Hollow Band, Unset Ring | 83 | Drop | maps of level 83 | 83 | A rare ring from the ground. Its socket holds Despair. |
| Ring 2 | Violet Band, Amethyst Ring | 83 | Drop | maps of level 83 | 83 | A rare ring from the ground. |
| Weapon 1 | Choir Needle, Convening Wand | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration until it has +1 to Level of all Minion Skill Gems, then a Regal Orb, then the bench line that casts Desecrate and Bone Offering. It has no line with minion damage yet. Bench: "Trigger a Socketed Spell when you Use a Skill, with a 8 second Cooldown", 3 Chaos Orbs. |
| Weapon 2 | Old Tide, Fossilised Spirit Shield | 83 | Crafting bench | maps of level 83 | 83 | A rare shield with life and block. It could still have +1 to Level of all Minion Skill Gems. Bench: "Minions have (11-15)% increased maximum Life", 4 Orbs of Augmentation. |

### ssf-95

| Slot | Item | Item level | Source | Area | First level | How she gets it |
|---|---|---|---|---|---|---|
| Amulet | Entropy Collar, Jade Amulet | 80 | Crafting bench | maps of level 83 | 83 | A rare Jade Amulet, and Dexterity and Intelligence from the bench. |
| Belt | Darkness Enthroned, Stygian Vise | 85 | Drop | maps of level 83 | 83 | A unique belt from the Abyssal Liches. |
| Belt Abyssal Socket 1 | Whispering Stare, Ghastly Eye Jewel | 69 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss, then a Vaal Orb. |
| Belt Abyssal Socket 2 | Ancient Oculus, Ghastly Eye Jewel | 75 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss, then a Vaal Orb. |
| Body Armour | Phoenix Shell, Elegant Ringmail | 83 | Craft | maps of level 83 | 83 | A rare body armour with life and six links from Orbs of Fusing, then Eldritch currency for the two implicit modifiers. |
| Boots | Damnation Road, Martyr Boots | 84 | Crafting bench | maps of level 83 | 83 | A rare pair with life and two resistances, and movement speed from the bench. |
| Flask 1 | Wary Divine Life Flask of Sealing | 68 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 2 | Investigator's Granite Flask of the Goldfish | 42 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 3 | Masochist's Quartz Flask of Bracing | 65 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 4 | Constant Jade Flask of Composure | 34 | Craft | maps of level 83 | 83 | Orbs of Alteration on a normal flask. |
| Flask 5 | Wide Quicksilver Flask of the Crystal | 4 | Craft | maps of level 83 | 83 | Orbs of Alteration on the flask from the quest Mercy Mission. |
| Gloves | Ghoul Fingers, Legion Gloves | 85 | Craft | maps of level 83 | 83 | A rare pair with life and three resistances, then Eldritch currency for the two implicit modifiers. |
| Helmet | Vortex Visor, Prophet Crown | 84 | Craft | maps of level 83 | 83 | A rare helmet with life and resistance, then Eldritch currency for the two implicit modifiers. |
| Jewel socket 26196 | Foul Gaze, Ghastly Eye Jewel | 77 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 26725 | Whispering Oculus, Ghastly Eye Jewel | 79 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 33631 | Ancient Oculus, Ghastly Eye Jewel | 83 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 36634 | Whispering Vision, Ghastly Eye Jewel | 83 | Drop | maps of level 83 | 83 | A rare jewel from an Abyss. |
| Jewel socket 55190 | Plague Spark, Small Cluster Jewel | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration on a small cluster jewel until it has Enduring Composure, then a Regal Orb. |
| Ring 1 | Honour Turn, Amethyst Ring | 73 | Drop | maps of level 83 | 83 | A rare Amethyst Ring from the ground. |
| Ring 2 | Storm Twirl, Amethyst Ring | 72 | Drop | maps of level 83 | 83 | A rare Amethyst Ring from the ground. |
| Weapon 1 | Empyrean Needle, Convening Wand | 83 | Craft | maps of level 83 | 83 | Orbs of Alteration for +1 to Level of all Minion Skill Gems, a Regal Orb, more tries for the minion damage, then the bench line that casts a spell. |
| Weapon 1 Swap | Burning Coiled Wand of Thirst | 59 | Drop | maps of level 83 | 83 | A magic wand, for Animate Weapon to take. |
| Weapon 2 | Glyph Barrier, Mosaic Kite Shield | 71 | Crafting bench | maps of level 83 | 83 | A rare shield with block and life, and Intelligence from the bench. |
| Weapon 2 Swap | Alpine Coiled Wand | 62 | Drop | maps of level 83 | 83 | A magic wand, for Animate Weapon to take. |
