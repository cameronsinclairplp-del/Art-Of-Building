# Practice builds

`bash tools/builds/make.sh` makes all 14 builds, their numbers and this page. Do not write here by hand: change tools/builds/defs.lua.
`bash tools/builds/check.sh` loads the 14 codes in a new engine and compares them with this page. It must print BUILDS READY.

Folders: builds/practice/ holds the 14 builds, builds/cases/ the ten real characters, and builds/source/ the three start points.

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
