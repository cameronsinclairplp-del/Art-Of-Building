# Topic 10. Craft methods

Outcome: "I can pick the method that gives the modifier I need."

## 10.1 Item level, modifier weights and odds
Build: level-92; v2 level-70.
Idea: Each modifier has a modifier weight. Its odds are its weight, divided by the weight of all that the item level allows.
Know first: 11.1.
Terms: modifier weight.
Diagram: the prefixes of a Prophecy Wand as bars. A slider for the item level adds bars.
Example: Prophecy Wand, item level 84: 162 prefixes, weight 88,436. "+1 to Level of all Lightning Spell Skill Gems" has 250, or 0.28%.
Q1 Find: the weight and level of "(100-109)% increased Spell Damage" (40; 84). Why: the best tier is rare.
Q2 Change: item level 84 to 68; count the prefixes (136). Why: a smaller pool.
Q3 Compare: Spell Damage from 77% to 109% gives +4.4%. Her "+1" line is worth 9.7%. Which has better odds? Why: odds against worth.
Q4 Explain: her Ring 2 is item level 75. "+(31-35)% to Chaos Resistance" needs 81. Which currency gives it? Why: none.
Q5 Transfer: Generate, Rare item, ten times on a Two-Stone Ring. Count the rings with Chaos Resistance. Its tiers hold 1,500 of 121,700. Why: he feels 1.2%.
Game: read the item level before you craft.
Sources: Craft of Exile calculator; PoB Data/ModItem.lua; poedb Modifiers.
Options: none.

## 10.2 Currencies: white item to rare item
Build: level-70; v2 level-92.
Idea: A white item has no modifiers. A magic item holds two, a rare item six. Each currency does one step.
Know first: 10.1.
Terms: none.
Diagram: white, magic and rare as boxes. Each arrow names its currency.
Example: her wand as a white Imbued Wand: Hit DPS -15.5%. Magic, with two of its lines: -4.9%.
Q1 Find: the open places on "Reed Point" (one prefix, two suffixes). Why: an Exalted Orb fills one.
Q2 Change: add "20% increased Cast Speed" in PoB; read Hit DPS and the mana cost (+12.3%; 64.1). Why: one result, valued.
Q3 Compare: wand of level-92: Divine Orb (Spell Damage 70% to 84%: -1.0% to +1.0%) or Orb of Annulment (cast speed lost: -11.6%)? Why: small gain, big risk.
Q4 Explain: for one modifier, why Orb of Alteration and not Chaos Orb? Why: a cheaper try.
Q5 Transfer: in the emulator, use "Alt + Aug" on a Prophecy Wand until the "+1" line shows. Count the orbs. Why: his first craft.
Game: count the open places on your weapon.
Sources: Craft of Exile emulator; PoB Item.lua; poedb Currency.
Options: none.

## 10.3 Essences and fossils
Build: level-92; v2 level-97.
Idea: An essence gives one modifier for sure. A fossil changes the weights of whole tags.
Know first: 4.1, 10.2.
Terms: essence, fossil.
Diagram: the wand bars by tag. He picks a fossil, and bars grow or go.
Example: Deafening Essence of Woe gives a wand "(83-94)% increased Spell Damage". At 94%: Hit DPS +2.4%.
Q1 Find: what Deafening Essence of Zeal gives a ring (cast speed). Why: no ring rolls it.
Q2 Change: add 16% cast speed to Ring 2; read Hit DPS and the mana cost (+8.0%; 100.6). Why: its value.
Q3 Compare: Essence of Woe (+2.4%) or Essence of Torment, "Adds 18 to 227 Lightning Damage to Spells" (+10.6%)? Why: a line she has, a line she lacks.
Q4 Explain: Aetheric Fossil: "Fewer Attack modifiers". Attack holds 19.2% of the wand weight. Why do the odds of "+1" rise? Why: less weight below it.
Q5 Transfer: level-97 used Essence of Woe for energy shield. For level-92, Essence of Greed: +174 life for +67 energy shield, effective hit pool -3.5%. Use it? Why: test first.
Game: find a line that only an essence gives.
Sources: Craft of Exile calculator; PoB Data/Essence.lua; poedb Essence.
Options: none.

## 10.4 Crafting bench and meta-methods
Build: level-70; v2 level-92.
Idea: The crafting bench adds one modifier that you choose, into an open place. A meta-modifier protects one half of the item.
Know first: 10.2.
Terms: crafting bench, meta-modifier, veiled modifier.
Diagram: "Reed Point" and the list of the bench. He picks a line, and the numbers move.
Example: bench, "(14-17)% increased Cast Speed" at 17% on her wand: Hit DPS +10.4%, mana cost 63.0.
Q1 Find: the open prefixes on Ring 2 of level-92 (two). Why: the bench needs a place.
Q2 Change: add "Channelling Skills have -2 to Total Mana Cost"; read the mana cost (72.4, from 93.1). Why: a veiled modifier, from Unveil in the Misc group.
Q3 Compare: bench cast speed (+10.4%, cost 63.0) or "+24% to Global Critical Strike Multiplier" (+5.1%)? Why: damage against mana.
Q4 Explain: bench "Suffix Modifiers cannot be changed", then Orb of Scouring. What stays, and why pay for it? Why: the good half is safe.
Q5 Transfer: the shield of level-97 has "Can have up to 3 Crafted Modifiers". What did that cost? Why: one place.
Game: fill your open places at the bench.
Sources: Craft of Exile emulator; PoB Data/ModMaster.lua; poedb Crafting Bench.
Options: none.

## 10.5 Harvest and Bestiary
Build: level-92; v2 level-70.
Idea: Harvest and Bestiary change an item in a known way: a tag for sure, a resistance changed, or a copy.
Know first: 5.1, 10.3.
Terms: imprint, catalyst.
Diagram: her Helmet and five buttons: Augment, Convert, Enchants, Reforge, Special.
Example: Convert, cold to fire, on the Helmet of level-92: fire overcap 51, from 12. Cold resistance 76, cold maximum hit -11.1%.
Q1 Find: her three overcaps (12, 36, 34). Why: Convert moves only spare resistance.
Q2 Change: level-70 wears that Helmet: fire resistance 66. Convert; read it and the effective hit pool (75; 42,085). Why: it repairs 9.4.
Q3 Compare: Reforge with a Lightning or a Caster modifier, for the "+1" line? Read both odds. Why: the line has both tags.
Q4 Explain: Bestiary "Create an Imprint", Regal Orb, "Restore imprint". Why pay for a copy? Why: a bad step costs nothing.
Q5 Transfer: a catalyst on Ring 2 of level-92: Prismatic (chaos resistance 67), Fertile (life +0.8%) or Intrinsic (Dexterity 131)? Why: quality for one tag.
Game: find one item where Convert repairs a resistance.
Sources: Craft of Exile emulator; PoB Item.lua; poedb Harvest.
Options: none.

## 10.6 Influences, Exarch and Eater
Build: level-92; v2 level-97.
Idea: An influence opens more modifiers. The Searing Exarch and The Eater of Worlds give implicit modifiers to an item with no influence.
Know first: 8.1, 10.1.
Terms: influence.
Diagram: a Faithful Helmet with switches for Shaper and Elder. New bars come into the pool.
Example: Faithful Helmet, item level 84: 58 prefixes. As an Elder item: 78, with "Socketed Gems are Supported by Level 20 Concentrated Effect".
Q1 Find: the Eater line on her Gloves. Why: two sources, two currencies.
Q2 Change: lightning exposure from -11% to -16%; read Hit DPS (+3.9%). Why: five tiers of Eldritch Ichor.
Q3 Compare: which implicit modifier is worth most: Body Armour critical strike multiplier (3.4%), "Wrath" effect (3.1%), Helmet (2.2%), Boots (3.8%)? Why: where the next Ember goes.
Q4 Explain: without the exposure line: Hit DPS -27.9%, mana regeneration -17.5%. Why so much? Why: Mastermind of Discord needs exposure.
Q5 Transfer: Awakener's Orb puts two influences on one item. Which Shaper and Elder supports suit Lightning Tendrils? Why: the start of 11.7.
Game: read the implicit modifiers on your four armour items.
Sources: Craft of Exile calculator; PoB Data/ModEldritch.lua; poedb Eldritch.
Options: none.

## 10.7 Fractured modifiers and recombinators
Build: level-92; v2 level-97.
Idea: A fractured modifier never changes. A recombinator makes one item from two.
Know first: 9.4, 10.3.
Terms: fractured modifier, recombinator.
Diagram: two rings and a recombinator. He picks lines, and one ring comes out.
Example: level-97 wears four items with fractured energy shield. Its guide: buy that base, then use the essence again.
Q1 Find: the fractured lines on the Helmet of level-97 (two). Why: he reads the lock.
Q2 Change: "Twin Coil" with the cast speed and mana regeneration of "Death Coil"; read Hit DPS and regeneration (+8.0%; 155.3). Why: the ring he wants.
Q3 Compare: a Fracturing Orb locks one of her four wand lines at random: "+1" (worth 9.7%), cast speed (11.6%), Spell Damage (10.7%), critical strike chance (4.6%). Which result is bad? Why: one in four.
Q4 Explain: why buy a fractured base, and not make it? Why: the orb picks.
Q5 Transfer: The Genteel's Ducat changes one attribute to another. Her Gloves, Dexterity to Strength: Dexterity 89. What stops? Why: the Ducats group, and 9.3 again.
Game: search trade for your base with a fractured line.
Sources: Craft of Exile emulator; PoB Item.lua; poedb Recombinator.
Options: none.

## 10.8 Corruption and tainted currency
Build: level-92; v2 level-36.
Idea: A Vaal Orb changes an item once, at random. After that, only tainted currency works on it.
Know first: 8.4, 10.2.
Terms: tainted currency.
Diagram: ten copies of one item. He uses a Vaal Orb on each, and counts.
Example: the wand of level-92 with the corrupted "+1 to Level of all Lightning Spell Skill Gems": Hit DPS +5.8%, mana cost 103.5.
Q1 Find: the implicit modifiers on Weapon 1 of level-36 (two). Why: Locus of Corruption, Misc group.
Q2 Change: remove its "+1" line; read Hit DPS (-6.4%). Why: what the corruption gave.
Q3 Compare: a Vaal Orb on her wand (+5.8% at best) or on Lightning Tendrils (level 21: +7.7%)? Why: what can he lose?
Q4 Explain: Tainted Exalted Orb "adds or removes a modifier". The Implants group needs a Graft. Which works on a corrupted wand? Why: each group has its item.
Q5 Transfer (outcome): she needs "+1" on a wand, cast speed on a ring, and fire resistance for spare cold. Name a method for each. Why: the outcome of topic 10.
Game: corrupt only what you can replace.
Sources: Craft of Exile emulator; PoB Data/ModCorrupted.lua; poedb Vaal Orb.
Options: none.
