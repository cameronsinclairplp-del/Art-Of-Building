# The teaching plan of the SSF section

docs/SSF.md is the spec. This plan has one file for each topic, ssf-1.md to ssf-5.md, and ssf-cases.md for the three case studies.
Read docs/plan/README.md first: the lines of a lesson and the rules for every lesson are the same here.

## What differs from topics 1 to 14

- **Build** names a stage build in builds/ssf/: ssf-12, ssf-24, ssf-36, ssf-48, ssf-60, ssf-70, ssf-80, ssf-92, ssf-95. A name without "ssf-" is a practice build of the Elementalist.
- A number in brackets is from the engine on 26/12/2026. It was read on the proof stage of level 24 (tools/ssf/proof-stage.lua) or on builds/source/ssf-level95.xml.
- "(test)" marks an input that no engine run has tried yet, because its stage build does not exist. Step 23 tries every one on the real stage builds, changes an input that moves no number, and writes the numbers in.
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
- `source`: each item of a stage build names its source. tools/builds/check.lua stops an item without one, and an item level that the stage cannot reach.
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

## Options

Step 22 runs tools/engine/ticks.lua on the nine stage builds and writes the list here: each Configuration option that moves a number by 1% or more, with its home lesson. The same names go in content/ssf-options.json, which has three so far. The check stops a lesson with an option that is in no list. Known homes: Withered stacks in S3.2, the count of poisons on the enemy in S3.4, "Is the enemy a Boss?" in S1.2, the buffs of a spectre in S3.6.
