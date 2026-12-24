# The reference build of exam 1

`tools/builds/exam.lua` makes this file and `exam-1.xml`. It is for the marker. It shows one way to the marks, and not the only way.

| Mark | The build | The mark |
|---|---|---|
| Level | 92 | 92 |
| Hit DPS, skill part “Average DPS”, Pinnacle boss | 5,109,554 | 5,000,000 |
| Lowest elemental maximum hit | 57,913 | 55,000 |
| Fire, cold and lightning resistance | 83%, 83%, 83% | 75% |
| Strength, Dexterity, Intelligence | 254, 119, 310 | 155, 111, 245 |
| Mana each second | 122.0 comes back | the skill costs 96.9 |
| Price | 13.8 divine | under 20 |

## What it costs to make

The trade site does not answer a script. So this list has the cost to make each item, with the modifier weights of PoB and the prices of poe.ninja from 24/12/2026 (league Covens, one Divine Orb is 222.8 Chaos Orbs). It is the average: with bad luck it is more. The bases and the crafting bench cost little, and they are not in the list.

| Item | How | Chaos Orbs |
|---|---|---|
| Weapon 1: Prophecy Wand | 108 times Deafening Essence of Misery | 910 |
| Body Armour: Saintly Chainmail | 16 times Deafening Essence of Greed, then Lesser Eldritch Embers and Ichors | 139 |
| Helmet: Faithful Helmet | 15 times Deafening Essence of Greed, then Lesser Eldritch Embers and Ichors | 126 |
| Gloves: Crusader Gloves | 15 times Deafening Essence of Greed, then Lesser Eldritch Embers and Ichors | 130 |
| Boots: Crusader Boots | 15 times Deafening Essence of Greed, then Lesser Eldritch Embers | 126 |
| Belt: Heavy Belt | 26 times Deafening Essence of Wrath | 319 |
| Ring 2: Two-Stone Ring | 37 times Deafening Essence of Sorrow | 321 |
| Weapon 2: Saffell's Frame | bought | 4 |
| Amulet: Marylene's Fallacy | bought, and anointed | 23 |
| Ring 1: Doedre's Damning | bought | 1 |
| Four Flasks | Orbs of Alteration | 33 |
| Three Cobalt Jewels | Orbs of Alteration | 19 |
| The six main gems, level 20 and quality 20 | bought | 766 |
| Six links in the Body Armour | 1,500 Orbs of Fusing at the bench | 165 |
| All | | 3082, or 13.8 divine |

## The core and the main choices

- Core: Lightning Tendrils of Eccentricity, Elementalist, and the Amulet Marylene's Fallacy. The large pulses always critically strike, so the lower chance costs little.
- Saffell's Frame raises each maximum elemental resistance by 4%. She cannot block attacks with it, so the points for block go to life.
- Heart of Destruction gives Convergence once in 8 seconds. So Hit DPS is the best moment, and not the whole fight.
- Weak place: chaos resistance is -52%, because no mark asks for it. A good answer to “why” names this.

## The cause of each tick

- `conditionConvergence`: Heart of Destruction: a hit on a unique enemy gives Convergence, once in 8 seconds at most. So the damage is the best moment, not the whole fight.
- `conditionEnemyShocked`: Lightning Tendrils: a critical strike with lightning damage always shocks.
- `conditionEnemyUnnerved`: Gloves: 15% chance to Unnerve on Hit, with about 10 hits a second.
- `conditionShockEffect`: The script works out this number from the average critical strike and the game's own formula.
- `conditionStationary`: Lightning Tendrils: she stands still while she channels.
- `infusedChannellingInfusion`: Infused Channelling: it gives Infusion while she channels.
- `sigilOfPowerStages`: Sigil of Power: it gains a stage as she spends mana inside it. 4 is the maximum.
- `usePowerCharges`: Caster Mastery: a Power Charge each second while channelling.
