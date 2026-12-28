# The teaching plan of the SSF section

docs/SSF.md is the spec. This plan has one file for each topic, ssf-0.md to ssf-5.md, and ssf-cases.md for the three case studies.
Read docs/plan/README.md first: the lines of a lesson and the rules for every lesson are the same here.

## What differs from topics 1 to 14

- **Build** names a stage build in builds/ssf/: ssf-12, ssf-24, ssf-36, ssf-48, ssf-60, ssf-70, ssf-80, ssf-92, ssf-95. A name without "ssf-" is a practice build of the Elementalist.
- A number in brackets is from the engine on 27/12/2026, on the stage build that the lesson names. "v2" is the input and the number of version 2. `npm run answers` works each number out again when you build the lesson, so write the place of the number, not the number.
- Step 23 tried every input of the 33 lessons. An input that moved no number, or that showed an answer too early, has changed. "What step 23 changed" below has the list.
- A lesson here can have up to 300 words, because each question has the numbers of two versions.
- No question asks for a price. Question 3 of a craft lesson is the three-way choice: craft now, farm first, or wear something else.
- From 27/12/2026 the section stands alone (docs/adr/0011, and <stand_alone> in docs/SSF.md). ssf-0.md plans topic S0, which teaches what the section needs from part 1. A lesson of topics 1 to 14 under "Know first" in ssf-1.md to ssf-5.md is now only a note for the builder: it names the ideas that the lesson leans on. Topic S0, the lesson itself or a click on the word must give each of them.
- A fact about the game that the engine does not hold needs its poedb page in **Sources**. Step 23 read each page on 27/12/2026. "Facts that step 23 read on poedb" below has them. Read the page again when you build the lesson.

## What the engine showed on 26/12/2026

- The level 95 build keeps all 128 of its tree points on the 3.30 tree, and no number changes. PoB 2.69.1 has every gem of the build and of the guide.
- Her own Hit DPS is 0. The output holds a table `Minion` with the rows of the minion of the main skill. `ActiveMinionLimit` is the number at one time.
- Level 95: 18 Animated Weapons. One has Hit DPS 16,087, poison DPS 8,937 and Combined DPS 25,024. That is 450,425 for all 18. Chance to poison 100%, 7.68 poisons at one time.
- What each piece holds, as the change in the damage of all weapons: no wand -61.8%, but a white Convening Wand in its place only -21.7% (step 29), because an empty hand also takes the weapon from the Animated Weapons; the wand without "+1 to Level of all Minion Skill Gems" -8.1%; without "Minions deal 60% increased Damage" -14.8%; no belt -22.0% (chance to poison 50%); one Ghastly Eye Jewel less -12.5% (chance 78%); gem quality 0 -11.1% (16 weapons); gem level 16 -27.5%; gem level 1 -85.4% (8 weapons).
- Gems: Chance to Poison in place of Pierce +15.6%. Vile Toxins off -6.2%. Vile Toxins and Pierce off -17.3%. Minion Damage in place of Vile Toxins shows +30.6%: PoB does not know how many poisons the enemy has. Find that option first.
- Defence: no Bone Offering: block 64% and 36%, effective hit pool -41.9%. No shield -63.4%. No Purity of Elements: fire resistance 63%, lowest elemental maximum hit 25,971 from 43,286. No body armour -29.3%.
- ssf-24: life 922, resistances 73/75/75. Three Sentinels of Absolution with Hit DPS 607.4 each, at gem level 5. Without the prefix of the helmet: gem level 4 and 476.8. Without the helmet: 461.1, because its socket colours go too.
- Odds of "+1 to Level of all Minion Skill Gems" with one Orb of Alteration: Iron Hat 1 in 54 at item level 14 and 1 in 92 at 24; Iron Circlet 1 in 62 and 1 in 108. On a helmet the prefix needs item level 14 and has weight 250. On a wand and on a spirit shield it needs item level 60 and has weight 400.

## What the builders must add to the engine

- `minion`: done in step 21. A text can say {base.minion.combinedDps}. engine.lua lists the fields.
- `odds`: the chance of one modifier from one try of a method, and the average count of the currency. Done in step 21 for the Orb of Transmutation, Alteration and Augmentation, the Regal Orb, the Chaos Orb, the Orb of Alchemy and every essence. It works for jewels and flasks. A small cluster jewel (lesson S4.7) still needs its enchantment in the item, because the enchantment changes the weights.
- `source`: each item of a stage build names its source. tools/ssf/check.lua stops an item without one, and an item level that the stage cannot reach. Done in step 22.
- Done in step 23, and engine.lua says how each works:
  - `["minionSkill", "Absolution"]` chooses the skill that the minions use. A new minion gem starts on the first skill of its minion (lesson S1.4).
  - `["treeDiff", "builds/ssf/ssf-70.xml"]` reads the points that leave and the new points against another build, with the ascendancy points apart (lesson S3.5).
  - `["guardian", "Leer Cast, Festival Mask"]` gives the Animate Guardian an item set of its own. PoB counts its items for the other minions (lessons S3.6 and S5.4). Before this change the guardian of a stage build wears her item set, which is the default of PoB.
  - `["flaskOn", "Flask 3"]` ticks a flask. The flasks of the stage builds have no tick (lesson S4.8).
  - `odds` and `pool` take the type of a cluster jewel in place of an influence: "affliction_armour" (lesson S4.7).
- A spectre by its name is not needed: ssf-92 names its Carnage Chieftain, and Raise Spectre as the main skill shows its rows. "Raise Spectre: Enable buffs" moves no number there. The buff of the spectre is the option "Minions use Frenzy Charges".

## Facts of patch 3.30 that the plan uses

Each line has its source. Read the page again when you build the lesson.

- Skills: the 3.30 notes change nothing in Animate Weapon, Absolution, Summon Raging Spirit, Raise Zombie, Raise Spectre, Animate Guardian, Herald of Purity, poison, wither or the Necromancer. Stone Golem gives less. A Bone Helmet has "Minions deal (20-30)% increased Damage". Source: poedb, Version 3.30.0.
- Animate Weapon of Ranged Arms: tags Duration, Minion, Spell, Physical. It animates a ranged weapon item or a Lingering Blade. 5 to 14 weapons by gem level, and quality gives up to 2 more. Source: poedb, Animate Weapon of Ranged Arms.
- A transfigured gem comes from the Divine Font of the Labyrinth. One of its options is "Transform a non-Transfigured Skill Gem to a Transfigured version". The Normal Labyrinth gives 1 craft with 2 options, the Cruel 1 with 3, the Merciless 1 with 4 and the Eternal 2 with 4. poedb does not say in which Labyrinth this option can come, so a lesson says only: look at the font after each Labyrinth. Source: poedb, Divine Font and Transfigured Gems.
- Drops: from Act 6, magic and rare items have an Item Tier from 2 to 5. The tier changes the tier of the modifiers, the base level, the quality and the sockets. Source: poedb, Version 3.30.0.
- Vendor recipes in 3.30: two rare items with the same name give a Chaos Orb, and three give an Exalted Orb. One normal, one magic, one rare and one unique item of one base type give one Orb of Chance. No vendor sells an Orb of Chance. Source: poedb, Version 3.30.0.
- Crafting bench in 3.30: an option that cost an Orb of Chance costs an Orb of Alteration. The recipes for meta-modifiers are in Nightmare Maps. Four new meta-modifiers protect one or two prefixes or suffixes. Source: poedb, Version 3.30.0.
- Bestiary has only red beasts. A flask craft needs a red beast. Harvest: Sacred Flora grow anywhere in a map, and a change of resistance costs 300 Lifeforce of two kinds. Source: poedb, Version 3.30.0.
- Abyss, Breach and Blight do not come at random in a map. Each has a Thread, and Threads replace scarabs. The Atlas tree is new and has 150 points. Source: poedb, Version 3.30.0.
- A veiled item comes only from Betrayal. Source: poedb, Version 3.30.0.
- Darkness Enthroned drops from the Abyssal Liches. Source: poedb, Darkness Enthroned.
- The guide levels with Summon Raging Spirit to the end of Act 1, then Absolution, and changes to Animate Weapon of Ranged Arms near level 80. Its notes say: gem level matters more than quality for a minion gem, but quality gives Animate Weapon two more weapons; all Ghastly Eye Jewels need chance to poison; do not use the Animate Guardian below gem level 15. Source: builds/source/ssf-guide.xml, Notes.
- The league content of 3.30 (Fates, Viscera and the Wickerman) gives lasting bonuses to a character. No stage build uses it, so that a later patch does not break the builds. Lesson S3.7 names it as a source. Source: poedb, Version 3.30.0.

## Facts that step 23 read on poedb (27/12/2026)

- Quests: Summon Raging Spirit is a Witch's reward of "Breaking Some Eggs". Nessa has Absolution for a Witch after "The Siren's Cadence". Raise Spectre is a reward of "Sever the Right Hand". Chance to Poison is a Witch's reward of "Mercy Mission", and Nessa does not have it for a Witch. Source: the table "Quest" on the page of each gem.
- Vendor recipes: an Iron Ring and a blue skill gem give a Sapphire Ring (red: Ruby, green: Topaz). Nessa gives 1 Orb of Alteration for 4 Orbs of Augmentation. A Bestiary recipe gives 2 Orbs of Regret. Source: poedb, Vendor recipe system.
- Merveil, the Siren deals cold damage. Source: poedb, Merveil, the Siren.
- One Orb of Regret gives one passive skill refund point. Source: poedb, Orb of Regret.
- Crafting bench, as "line: cost, the place that the column Unlock names". Source: poedb, Crafting Bench.
  - +(16-20)% to one resistance: 1 Orb of Transmutation, from the start. +(21-28)%: 1 Orb of Alchemy, The Belly of the Beast Level 2. +(29-35)%: 3 Chaos Orbs, Doedre's Cesspool.
  - Five linked sockets: 150 Orbs of Fusing, "Excavation". Six: 1,500 Orbs of Fusing, "Port". The page says that socket recipes are in the Azurite Mine, and that other recipes are in areas of the story and in maps.
  - "Trigger a Socketed Spell when you Use a Skill, with a 8 second Cooldown": 3 Chaos Orbs, The Refinery. It is not an unveil.
  - "Minions deal increased Damage" on a one-hand weapon: (25-34)% for 4 Orbs of Augmentation, The Lunaris Temple Level 2. (35-44)% for 2 Orbs of Alchemy, "Fields". (45-54)% for 4 Chaos Orbs, "Armoury".
  - "Minions have (11-15)% increased maximum Life" on a shield or ring: 4 Orbs of Augmentation, The Lunaris Temple Level 2.
- The Carnage Chieftain is in The Old Fields, and its skill gives Frenzy Charges. Source: poedb, Carnage Chieftain.
- poewiki.net does not answer a script from the cloud session. Use poedb.

## What step 23 changed

- The Sentinel numbers are those of its skill Absolution: 607.4 on ssf-24, not 302.5.
- Another build, because the first one could not show the number: S2.6 (the gem level on ssf-95), S3.4 (only ssf-95 has Vile Toxins), S4.1 (a Bone Helmet needs level 73), S4.5, S4.6 (only ssf-95 has Eldritch implicit modifiers).
- An input that moved no number: a shield base type with more block (she is at the cap of 75%), so S4.3 is about the cap. "Raise Spectre: Enable buffs", so S3.6 uses "Minions use Frenzy Charges". The flasks had no tick, so S4.8 ticks one.
- A claim that the engine did not hold: Mindless Aggression gives less damage than Commander of Darkness on ssf-36 (S2.4). Pierce off shows -11.1% (S3.4). With 8 poisons, Minion Damage still shows 4.0% more than Vile Toxins (S3.4). The respec at level 80 is 8 points and 2 ascendancy points, not 18 (S3.5). The wand of S4.2 with the prefix alone is worse than the wand that ssf-80 wears.
- The trigger line needs no unveil from Betrayal: its recipe is in The Refinery (S4.2).

## What step 26b changed
Every "(test)" of ssf-0.md is tried, on 27/12/2026. These inputs are different from the plan:
- S0.2: the lowest resistance does not move for most slots, so the diagram shows Effective Hit Pool in its place. Question 1 asks which line comes with the base type, because the engine cannot count the lines. Question 3 uses Total Life and one resistance, because S0.4 teaches the maximum hit later.
- S0.3: PoB joins the tiers in one row with a slider, and the middle of a tier is hard to reach. So question 2 uses the far left: +6% fire (524, from 493) and +5% chaos (971, from 922). Question 3 uses the best Sanguine, +39: fire maximum hit 516 and Total Life 449. PoB does offer a tier above the item level, and question 4 says so.
- S0.4: at 75% for each element, PoB shows one row, "Elemental Max Hit". The lesson says it. Question 3 tests +6% on the belt: fire 524, cold 714.
- S0.5: the answers are Hit DPS, not the damage with the poison, so the row is there with and without Chance to Poison: 52.4, from 68.6. With Minion Damage in its place: 66.1.
- S0.6: the "more" line is 30% on ssf-36, 33% on ssf-48 and 36% on ssf-60. The sum of "increased" of one sentinel is 278%, 315% and 360%. Without the wand line: 3,290.9 and 9,815.2. ssf-60 without the wand: 24,801.4, and without Minion Damage: 23,385.7.

## What the stage builds showed (step 22)

`BUILD=ssf-36 bash tools/engine/run.sh tools/engine/worth.lua` takes one gem, item or point away at a time. The damage is that of all minions. builds/README.md has the eight numbers of each stage and the source of every item.

- **The skill of the Sentinel.** A Sentinel of Absolution has three skills in PoB: Default Attack, Absolution and Empowered Absolution. PoB starts on Default Attack, which is the wrong one. The stage builds choose Absolution. On ssf-24 one Sentinel has 607.4, and three have 1,822. One gem level, from 4 to 5, gives +27.4%.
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
