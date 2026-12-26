# The teaching plan of the SSF section

docs/SSF.md is the spec. This plan has one file for each topic, ssf-1.md to ssf-5.md, and ssf-cases.md for the three case studies.
Read docs/plan/README.md first: the lines of a lesson and the rules for every lesson are the same here.

## What differs from topics 1 to 14

- **Build** names a stage build in builds/ssf/: ssf-12, ssf-24, ssf-36, ssf-48, ssf-60, ssf-70, ssf-80, ssf-92, ssf-95. A name without "ssf-" is a practice build of the Elementalist.
- A number in brackets is from the engine on 26/12/2026. It was read on the proof stage of level 24 (tools/ssf/proof-stage.lua) or on builds/source/ssf-level95.xml.
- "(test)" marks an input that no engine run has tried yet, because its stage build did not exist. The nine builds exist since step 22. Step 23 tries every one on the real stage builds, changes an input that moves no number, and writes the numbers in.
- No question asks for a price. Question 3 of a craft lesson is the three-way choice: craft now, farm first, or wear something else.
- "Know first" can name a lesson of topics 1 to 14. He does part 1 before this section.
- A fact about the game that the engine does not hold needs its poedb page in **Sources**. "(confirm)" marks a fact that the builder must read on that page before the lesson says it.

## What the engine showed on 26/12/2026

- The level 95 build keeps all 128 of its tree points on the 3.30 tree, and no number changes. PoB 2.69.1 has every gem of the build and of the guide.
- Her own Hit DPS is 0. The output holds a table `Minion` with the rows of the minion of the main skill. `ActiveMinionLimit` is the number at one time.
- Level 95: 18 Animated Weapons. One has Hit DPS 16,087, poison DPS 8,937 and Combined DPS 25,024. That is 450,425 for all 18. Chance to poison 100%, 7.68 poisons at one time.
- What each piece holds, as the change in the damage of all weapons: no wand -61.8%; the wand without "+1 to Level of all Minion Skill Gems" -8.1%; without "Minions deal 60% increased Damage" -14.8%; no belt -22.0% (chance to poison 50%); one Ghastly Eye Jewel less -12.5% (chance 78%); gem quality 0 -11.1% (16 weapons); gem level 16 -27.5%; gem level 1 -85.4% (8 weapons).
- Gems: Chance to Poison in place of Pierce +15.6%. Vile Toxins off -6.2%. Vile Toxins and Pierce off -17.3%. Minion Damage in place of Vile Toxins shows +30.6%: PoB does not know how many poisons the enemy has. Find that option first.
- Defence: no Bone Offering: block 64% and 36%, effective hit pool -41.9%. No shield -63.4%. No Purity of Elements: fire resistance 63%, lowest elemental maximum hit 25,971 from 43,286. No body armour -29.3%.
- Level 24, proof stage: life 922, resistances 75/75/73. Three Sentinels of Absolution with Hit DPS 302.5 each, at gem level 5. Without the helmet: gem level 4 and 236.8.
- Odds of "+1 to Level of all Minion Skill Gems" with one Orb of Alteration: Iron Hat 1 in 54 at item level 14 and 1 in 92 at 24; Iron Circlet 1 in 62 and 1 in 108. On a helmet the prefix needs item level 14 and has weight 250. On a wand and on a spirit shield it needs item level 60 and has weight 400.

## What the builders must add to the engine

- `minion`: done in step 21. A text can say {base.minion.combinedDps}. engine.lua lists the fields.
- `odds`: the chance of one modifier from one try of a method, and the average count of the currency. Done in step 21 for the Orb of Transmutation, Alteration and Augmentation, the Regal Orb, the Chaos Orb, the Orb of Alchemy and every essence. It works for jewels and flasks. A small cluster jewel (lesson S4.7) still needs its enchantment in the item, because the enchantment changes the weights.
- `source`: each item of a stage build names its source. tools/ssf/check.lua stops an item without one, and an item level that the stage cannot reach. Done in step 22.
- An Animate Guardian with the item set that its gem names, and a spectre by its name (lessons S3.6 and S5.4).
- The count of points that differ between two trees of builds/source/ssf-guide.xml (lesson S3.5).

## Facts of patch 3.30 that the plan uses

Each line has its source. Read the page again when you build the lesson.

- Skills: the 3.30 notes change nothing in Animate Weapon, Absolution, Summon Raging Spirit, Raise Zombie, Raise Spectre, Animate Guardian, Herald of Purity, poison, wither or the Necromancer. Stone Golem gives less. A Bone Helmet has "Minions deal (20-30)% increased Damage". Source: poedb, Version 3.30.0.
- Animate Weapon of Ranged Arms: tags Duration, Minion, Spell, Physical. It animates a ranged weapon item or a Lingering Blade. 5 to 14 weapons by gem level, and quality gives up to 2 more. Source: poedb, Animate Weapon of Ranged Arms.
- A transfigured gem comes from the Divine Font of the Labyrinth: it changes a gem into a transfigured version. Source: poedb, Divine Font. (confirm) which Labyrinth, and how many uses.
- Drops: from Act 6, magic and rare items have an Item Tier from 2 to 5. The tier changes the tier of the modifiers, the base level, the quality and the sockets. Source: poedb, Version 3.30.0.
- Vendor recipes in 3.30: two rare items with the same name give a Chaos Orb, and three give an Exalted Orb. One normal, one magic, one rare and one unique item of one base type give one Orb of Chance. No vendor sells an Orb of Chance. Source: poedb, Version 3.30.0.
- Crafting bench in 3.30: an option that cost an Orb of Chance costs an Orb of Alteration. The recipes for meta-modifiers are in Nightmare Maps. Four new meta-modifiers protect one or two prefixes or suffixes. Source: poedb, Version 3.30.0.
- Bestiary has only red beasts. A flask craft needs a red beast. Harvest: Sacred Flora grow anywhere in a map, and a change of resistance costs 300 Lifeforce of two kinds. Source: poedb, Version 3.30.0.
- Abyss, Breach and Blight do not come at random in a map. Each has a Thread, and Threads replace scarabs. The Atlas tree is new and has 150 points. Source: poedb, Version 3.30.0.
- A veiled item comes only from Betrayal. Source: poedb, Version 3.30.0.
- Darkness Enthroned drops from the Abyssal Liches. Source: poedb, Darkness Enthroned.
- The guide levels with Summon Raging Spirit to the end of Act 1, then Absolution, and changes to Animate Weapon of Ranged Arms near level 80. Its notes say: gem level matters more than quality for a minion gem, but quality gives Animate Weapon two more weapons; all Ghastly Eye Jewels need chance to poison; do not use the Animate Guardian below gem level 15. Source: builds/source/ssf-guide.xml, Notes.
- The league content of 3.30 (Fates, Viscera and the Wickerman) gives lasting bonuses to a character. No stage build uses it, so that a later patch does not break the builds. Lesson S3.7 names it as a source. Source: poedb, Version 3.30.0.

## What the stage builds showed (step 22)

`BUILD=ssf-36 bash tools/engine/run.sh tools/engine/worth.lua` takes one gem, item or point away at a time. The damage is that of all minions. builds/README.md has the eight numbers of each stage and the source of every item.

- **The skill of the Sentinel.** A Sentinel of Absolution has three skills in PoB: Default Attack, Absolution and Empowered Absolution. PoB starts on Default Attack, which is the wrong one. The stage builds choose Absolution. The numbers 302.5 and 236.8 above, and "+27.7%" for one gem level, come from Default Attack. On ssf-24 one Sentinel has 607.4, and three have 1,822. Step 23 works these lines out again.
- ssf-12: Chance to Poison -24.0%, shield: effective hit pool -16.5%.
- ssf-24: wand -25.4%, Minion Damage -25.2%, helmet -24.1%, shield: effective hit pool -18.7%.
- ssf-36: Physical to Lightning -25.8%, wand -18.7%, helmet -18.3%.
- ssf-48: Physical to Lightning -35.6%, Spell Echo -31.0%, helmet -20.4%.
- ssf-60: Physical to Lightning -39.4%, Conductivity -23.7%, body armour: effective hit pool -42.2%.
- ssf-70: Conductivity -41.9%, wand -22.9%, shield: effective hit pool -37.8%.
- ssf-80: wand -57.4%, Added Chaos Damage -33.9%, Bone Offering: effective hit pool -51.0%.
- ssf-92: wand -56.5%, Added Chaos Damage -33.3%, Bone Offering: effective hit pool -48.9%.
- ssf-95: wand -61.8%, Added Chaos Damage -42.4%, Bone Offering: effective hit pool -41.9%.
- No stage below 80 has poison from Absolution, and ssf-12 only from Chance to Poison. ssf-80 has 40% chance to poison, ssf-92 has 66% and ssf-95 has 100%.
- "+1 to Level of all Minion Skill Gems" is on the helmet from ssf-24 on, on the shield never, and on the wand from ssf-92 on. ssf-80 has a wand without it, for lesson S4.2.

## Options

`BUILD=ssf-36 bash tools/engine/run.sh tools/engine/ticks.lua` sets each option that PoB shows, one at a time, and lists each one that moves a number by 1% or more. The four numbers are the damage of all minions, the effective hit pool, the lowest maximum hit without chaos, and the regeneration that pays for the main skill. The nine builds need three lists.

**1. Options with a home in this section.** The same names are in content/ssf-options.json. The check stops a lesson with an option that is in no list.

| Option | Home | Stage builds | What it moves | Cause in her build |
| - | - | - | - | - |
| Boss | S1.2 | all nine | ssf-95 at "None": damage +30.0% | The enemy that she fights |
| Resistance penalty | S2.3 | ssf-12, ssf-70, ssf-80, ssf-92 | ssf-12 at -30%: lowest maximum hit -23.1% | Her act |
| Frostbite | S2.6 | ssf-70, ssf-80, ssf-92 | ssf-92 at level 1: effective hit pool -8.4% | None: a map or a monster curses her |
| Feeding Frenzy active | S2.5 | ssf-36 to ssf-95 | ssf-36: damage +16.3% | The gem Feeding Frenzy, when its minion hits |
| Summoned Minions | S3.1 | ssf-80, ssf-92, ssf-95 | ssf-80 with 1 minion: lowest maximum hit -9.1% | Bone Barrier |
| Animating Lingering Blades | S3.1 | ssf-80, ssf-92, ssf-95 | ssf-95: damage +13.5% | Bladefall of Trarthus in ssf-95 only |
| Withered Stacks | S3.2 | ssf-80, ssf-92, ssf-95 | 15 stacks: damage +90.0% | Unnatural Strength gives Unholy Might: 25% chance to wither |
| Chaos Resistance | S3.2 | ssf-80, ssf-92, ssf-95 | ssf-95 at 1%: damage +29.0% | None: a fact about the enemy |
| Ailment calculation mode | S3.2 | ssf-12, ssf-80, ssf-92, ssf-95 | ssf-95 at "Crits Only": damage -32.1% | None: a choice of what PoB shows |
| Poison on enemy | S3.4 | ssf-95 | 8 poisons: damage +25.6% | Her poisons. Vile Toxins counts them, and only ssf-95 has this gem |
| Minion Died Recently | S3.5 | ssf-92 | life regeneration +71.4% | Life from Death, on the tree |
| Minions use Frenzy Charges | S3.6 | all nine | ssf-95: damage +18.7% | The Carnage Chieftain in ssf-92 only |
| Disable EHP gain when hit | S4.3 | ssf-60, ssf-80, ssf-92, ssf-95 | ssf-60: effective hit pool -6.3% | Safeguard, on the tree: 50 energy shield when she blocks spell damage |
| Endurance Charges | S4.7 | all nine | ssf-95: effective hit pool +33.8% | Enduring Composure, in ssf-92 and ssf-95 |

**2. Options that topics 1 to 14 teach.** They move a number of a stage build too, and docs/config-coverage.md names their lessons: Bandit quest, Major God, Minor God, EHP calc unlucky, Stone Golem Life override, the map prefixes and suffixes, Conductivity, Despair, Elemental Weakness, Flammability, Poacher's Mark, Vulnerability, Fortified, Adrenaline, Mana Burn Stacks, Consecrated Ground, Unnerved, Covered in Ash, Level, Delirious Effect, Lightning Resistance, Block Chance, Boss Skill Preset, Damage Type, the critical strike chance and multiplier of the enemy, and the damage, penetration and overwhelm of its skill.

**3. Options without a cause in any stage build.** They move a number, but nothing in the nine builds gives them. No tick without a cause, so they have no home lesson. A lesson can use one as a wrong choice.

| Option | Largest change |
| - | - |
| Do your minions have Onslaught? | ssf-12: damage +20.0% |
| Do your minions have Chaotic Might? | ssf-24: damage +26.4% |
| Do your minions have Unholy Might? | ssf-24: damage +12.5%. From ssf-80 the tree already gives it |
| Do your Minions use Power Charges? | ssf-12: damage +17.2% |
| Do you have Arcane Surge? | ssf-24: mana regeneration +29.9% |
| Is the enemy Intimidated? | ssf-80: damage +8.2% |
| Is the enemy Crushed? | ssf-24: damage +6.6% |
| Enemy Base Armour | ssf-24 at 1: damage +12.4% |
