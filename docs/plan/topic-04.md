# Topic 4. Gems

Outcome: "I know exactly which 5 gems to support this skill with, and why."

## 4.1 Read a skill gem line by line
Build: level-36; v2 level-92.
Idea: A gem has four parts: its tags, its cost and requirements, the lines that stay, and the lines that grow with the gem level.
Know first: 2.5, 3.4.
Terms: tag.
Diagram: the gem of Lightning Tendrils of Eccentricity, level 6. A click on a line shows the number it feeds.
Example: level 6: cast time 0.20, critical strike chance 6%, damage effectiveness 55%, cost 2 mana, needs level 16.
Q1 Find: the cost on the gem (2) and of one pulse in PoB (5). Why: support gems multiply it.
Q2 Change: gem level 10; read Hit DPS (25,860). Why: the lines that grow.
Q3 Compare: gem level 7 (17,273) against 16% Lightning Damage (16,835). Which is free? Why: gems level as she plays.
Q4 Explain: level 20 shows 126,713 and needs level 70. Why can she not use it now? Why: a requirement is a wall.
Q5 Transfer: ethereal-knives: 0.60, 10%, 250%, cost 20. What does each line mean there? Why: every gem reads this way.
Game: read every line of your main gem. Which lines does your build not use?
Sources: PoB Data/Skills/act_int.lua; poedb Lightning Tendrils of Eccentricity.
Options: none.

## 4.2 Good numbers: base damage, cast time, critical strike chance
Build: arc; v2 level-92.
Idea: Three lines set what a spell can reach: its base damage with its damage effectiveness, its cast time and its critical strike chance.
Know first: 4.1.
Terms: none.
Diagram: six spells with three bars each. A click puts the spell into the arc build and shows Hit DPS.
Example: Arc: 0.60 seconds, 6%, 120%. Freezing Pulse: 0.65, 7.5%, 370%. In this build: 1,091,022 against 724,962.
Q1 Find: the three lines of Arc. Why: the start of every comparison.
Q2 Change: Lightning Tendrils in place of Arc; read hits per second (10.60) and Hit DPS (1,766,952). Why: cast time 0.20.
Q3 Compare: Arc against Lightning Tendrils there: +62% Hit DPS and half the mana cost, but she must stand close. Which for a boss, which for maps? Why: a number and a way to play.
Q4 Explain: Storm Burst has the same cast time and 6%, but shows 230,569. Why: damage effectiveness 45%.
Q5 Transfer: Fireball: 0.75, 5%, 480%. Say above or below Arc, then test (766,025). Why: the build also decides.
Game: compare the three lines of two skills before you compare two builds.
Sources: PoB Data/Skills/act_int.lua; poedb Arc; poedb Freezing Pulse.
Options: none.

## 4.3 Added damage: when it is strong or weak
Build: level-92; v2 arc.
Idea: An added damage support gem is strong when the spell has little base damage of its own, and when the gem has a high level.
Know first: 3.1, 4.2.
Terms: none.
Diagram: a slider for the level of Added Lightning Damage, 1 to 21. Hit DPS moves against the empty socket.
Example: without Added Lightning Damage: level-92 -18.3%, arc -24.1%, level-36 -15.3%.
Q1 Find: the damage that the gem adds at level 20. Why: he reads the gem.
Q2 Change: set that gem to level 1; read Hit DPS (4,674,633). Why: level 1 gives 2.6% over an empty socket, and level 20 gives 22.4%.
Q3 Compare: Added Lightning Damage against Faster Casting in that socket (+3.9% Hit DPS, mana cost 118.4 against 123.1). Which? Why: a thin margin has a price.
Q4 Explain: in ethereal-knives, Added Lightning Damage gives nothing. Why: Brutality allows physical damage only.
Q5 Transfer: arc loses 24.1% and level-92 loses 18.3%. Find in Calcs the base damage of each spell and give the reason. Why: the share decides.
Game: an added damage gem needs levels. Check its level first.
Sources: PoB CalcOffence.lua; poedb Added Lightning Damage Support.
Options: none.

## 4.4 What one gem level gives
Build: level-92; v2 level-36.
Idea: A gem level raises the base damage of a spell and its cost. So "+1 to gem level" is a strong modifier.
Know first: 4.1.
Terms: none.
Diagram: a gem level slider, 1 to 21, with Hit DPS and the mana cost each second.
Example: level-92, gem level 20 to 21: +7.7% Hit DPS, mana cost 93.1 to 103.5. Level 19: -6.8%.
Q1 Find: the modifier on Weapon 1 that changes a gem level. Why: items give levels too.
Q2 Change: gem level 21; read the mana cost each second (103.48). Why: against 123.1.
Q3 Compare: a level 21 gem (+7.7%) against Empower at level 4 in place of Added Lightning Damage (+7.6%, mana cost 113.8). Read both prices. Which? Why: same gain.
Q4 Explain: on level-36, level 6 to 7 gives 6.8% and level 6 to 10 gives 59.9%. Why so much? Why: base damage grows fast.
Q5 Transfer: arc: level 21 gives 8.2%. righteous-fire: level 21 gives nothing. Why: its damage comes from life.
Game: check the level of your main gem first.
Sources: PoB Data/Skills/act_int.lua; poedb Empower Support; poedb Righteous Fire.
Options: none.

## 4.5 Tags: which bonuses reach the skill
Build: level-92; v2 ethereal-knives.
Idea: A modifier reaches a skill only when its words fit a tag or a damage type of the skill.
Know first: 4.1.
Terms: none.
Diagram: the five tags of Lightning Tendrils and eight modifiers. A click shows if one reaches the skill.
Example: Lightning Tendrils: Critical, Spell, AoE, Lightning, Channelling. Spell Echo in place of Added Lightning Damage: 4,557,718, the same as an empty socket.
Q1 Find: the five tags. Why: every bonus must fit one.
Q2 Change: Faster Attacks in that socket; read Hit DPS (4,557,718). Why: a spell is not an attack.
Q3 Compare: Concentrated Effect (+16.0%) against Controlled Destruction (-22.6%). Both fit a tag. Which fits the build? Why: a tag is the first test.
Q4 Explain: Added Cold Damage fits a spell and gives nothing. Why: Roiling Tempest allows lightning damage only.
Q5 Transfer: ethereal-knives: Spell, Projectile, Physical. Which of Infused Channelling, Lightning Penetration, Concentrated Effect and Spell Echo works? Test (Spell Echo: 739,391). Why: tags answer first.
Game: for each damage modifier on an item, name the tag that it needs.
Sources: PoB Data/Gems.lua; PoB CalcActiveSkill.lua; wiki Gem tag.
Options: none.

## 4.6 Links, sockets and colours
Build: level-92; v2 level-70.
Idea: A socket takes a gem of its own colour. The colours follow the attributes that the item needs.
Know first: 2.1, 4.5.
Terms: socket colour.
Diagram: six sockets and five links. A click removes the last link, and its gem stops.
Example: level-92: a Saintly Chainmail needs Strength and Intelligence. Her gems: five blue, and Inspiration is red.
Q1 Find: the colour of each gem in the main socket group. Why: she must roll them.
Q2 Change: untick Added Lightning Damage; read Hit DPS (4,557,718). Why: the worth of the sixth link.
Q3 Compare: with five links, which support gem goes? The losses: -21.7%, -34.7%, -24.7%, -18.3%, -22.4%. Without Inspiration the mana cost is 124.2 against 123.1. Why: the smallest loss.
Q4 Explain: level-70 wears a Sage's Robe, which needs Intelligence only. Why is red Inspiration hard there? Why: colours follow the base.
Q5 Transfer: ethereal-knives: name the colour of each gem and the attributes its Body Armour should need. Why: same rule.
Game: count the colours your gems need before you buy a body armour.
Sources: PoB ItemsTab.lua; wiki Item socket; poedb Saintly Chainmail.
Options: none.

## 4.7 What a support does: the types
Build: level-92; v2 level-70.
Idea: Each support gem has a job: "more" damage, added damage, speed, critical strikes, cost, or a new effect. Name the job before you test the gem.
Know first: 4.5.
Terms: none.
Diagram: her five support gems, each with its job and a switch.
Example: level-92 without each gem: Arcane Surge -34.7%, Increased Critical Damage -24.7%, Infused Channelling -22.4%, Inspiration -21.7%, Added Lightning Damage -18.3%.
Q1 Find: the support gem that also changes mana regeneration. Why: Arcane Surge has two jobs.
Q2 Change: untick Inspiration; read the mana cost each second (124.18). Why: its first job is cost.
Q3 Compare: Arcane Surge against Increased Critical Damage: one must go. Which? Why: he weighs two jobs.
Q4 Explain: without Infused Channelling the effective hit pool is 101,371. Why does a damage gem hold defence? Why: infusion.
Q5 Transfer: penance-brand: untick each of its five support gems (558,169; 533,240; 493,947; 579,340; 526,320). Name the job of each. Why: jobs exist in every link.
Game: write the job of each support gem. Two with one job need a reason.
Sources: PoB Data/Skills/sup_int.lua; poedb Arcane Surge Support; poedb Inspiration Support.
Options: none.

## 4.8 Supports that do nothing or do harm
Build: level-92; v2 ethereal-knives.
Idea: PoB accepts any gem in any socket. A support gem can do nothing, do harm, or look strong because it broke a tick.
Know first: 1.5, 4.7.
Terms: none.
Diagram: one socket and six gems to try. Hit DPS shows, with a warning when a tick lost its cause.
Example: Elemental Focus in place of Added Lightning Damage: +12.1%. But her hits can no longer shock. With Shocked off: 4,986,309, which is -10.6%.
Q1 Find: the line on Elemental Focus that stops ailments. Why: the gem says it.
Q2 Change: Controlled Destruction in that socket; read the critical strike chance (41.07) and Hit DPS (4,316,979). Why: a "less" line.
Q3 Compare: Elemental Focus at +12.1% or at -10.6%: which number goes into the build guide? Why: he repairs the tick himself.
Q4 Explain: Brutality shows 0 Hit DPS. Why: it removes all lightning damage.
Q5 Transfer: ethereal-knives: Controlled Destruction in place of Faster Casting shows 238,047. An empty socket shows 476,127. Why worse than nothing? Why: she had 100%.
Game: after a gem swap, read each tick in the Configuration tab again.
Sources: PoB Data/Skills/sup_int.lua; poedb Elemental Focus Support; poedb Controlled Destruction Support.
Options: none.

## 4.9 Infused Channelling against Faster Casting
Build: level-36; v2 level-70. Part 1. Gold lesson: gems.
Idea: Infused Channelling gives "more" damage. While she holds the button it also gives infusion: she takes less damage. Faster Casting gives pulses.
Know first: 3.4.
Terms: infusion.
Diagram: one socket with two gems and the tick "Infusion active". Hit DPS, mana cost and the effective hit pool move.
Example: Faster Casting in that socket: Hit DPS 16,174 to 14,965; hits per second 9.30 to 10.50; mana cost 46.5 to 31.5.
Q1 Find: the tick "Infusion active" in the Configuration tab. Why: it has no tick yet.
Q2 Change: tick it; read the effective hit pool (2,627, from 2,312). Why: the hidden half of the gem.
Q3 Compare: Infused Channelling (16,174; 46.5; 2,627) against Faster Casting (14,965; 31.5; 2,312). Which? Why: three numbers decide.
Q4 Explain: why is the tick honest for her? Why: Lightning Tendrils is a channelling skill.
Q5 Transfer: arc: Infused Channelling in place of Spell Echo shows 705,069, the same as an empty socket. Why: Arc has no button to hold.
Game: compare two support gems on damage, cost and defence. Never on damage alone.
Sources: PoB Data/Skills/sup_int.lua; PoB ConfigOptions.lua; poedb Infused Channelling Support.
Options: Infusion active.

## 4.10 Why a second support of one type is weaker
Build: level-92; v2 ethereal-knives.
Idea: A support gem that adds to a large sum gives little. A support gem for the smallest sum gives most.
Know first: 3.12, 4.7.
Terms: none.
Diagram: the damage chain with her five support gems on its links. A new gem shows its gain.
Example: Increased Critical Strikes in place of Added Lightning Damage: critical strike chance 72.0% to 91.6%, and Hit DPS -1.0%.
Q1 Find: the worth of Increased Critical Damage (untick it: -24.7%). Why: the first number.
Q2 Change: wear Marylene's Fallacy, then untick that gem (5,597,990 to 4,590,267). Why: now it is worth 18.0%.
Q3 Compare: Increased Critical Strikes against Added Lightning Damage. Why does 20 more chance lose? Why: the chance sum is large already.
Q4 Explain: two "more" gems do not share a sum. What do they still share? Why: the mana cost multiplies too.
Q5 Transfer: ethereal-knives: Spell Echo in place of Faster Casting gives +23.7%. Add Faster Casting in place of Arcane Surge: +3.6% in total. Why: speed took the place of "more".
Game: find the smallest sum in your damage chain first.
Sources: PoB CalcOffence.lua; docs/pob-map/one-hit.md; poedb Increased Critical Strikes Support.
Options: none.

## 4.11 Quality, Empower and imbued gems
Build: level-92; v2 arc.
Idea: Quality adds one small line to a gem. Empower raises the level of the skill gem. An imbued support is a seventh support gem at level 1.
Know first: 4.4, 4.10.
Terms: quality, imbued support.
Diagram: a quality slider for each gem, and the "Imbued Support" box with five gems.
Example: Lightning Tendrils with quality 0: -6.5%. With quality 23: +1.0%.
Q1 Find: the quality line of Lightning Tendrils. Why: each gem has its own.
Q2 Change: Inspiration quality 0; read the mana cost (103.48). Why: not always damage.
Q3 Compare: as imbued support: Concentrated Effect (+25.3%, mana cost 134.5, radius 34), Lightning Penetration (+15.5%, 124.2) or Power Charge On Critical (+16.1%, 103.5). Regeneration is 123.1. Which? Why: the best number does not run.
Q4 Explain: why does a level 1 support gem cost so much mana? Why: the multiplier has no level.
Q5 Transfer: arc and ethereal-knives: quality 0 on the skill gem changes nothing. Read both quality lines. Why: PoB counts what a line does.
Game: read the quality line before you pay for quality.
Sources: PoB SkillsTab.lua; PoB CalcSetup.lua; poedb Empower Support.
Options: none.

## 4.12 Pick the best 5 for a skill you have never used
Build: ethereal-knives; v2 arc.
Idea: Read the gem, list the support gems that fit its tags, test each in PoB, then check the cost and what each one breaks.
Know first: 4.1 to 4.11.
Terms: none.
Diagram: four steps: tags, candidates, test, cost. Seven candidates show their Hit DPS.
Example: Spell Echo: 739,391, +23.7%, and the mana cost falls to 79.5. Unleash: 638,528. Pierce: 567,810. Controlled Destruction: 238,047.
Q1 Find: the tags of Ethereal Knives. Why: step one.
Q2 Change: Spell Echo in place of Inspiration; read Hit DPS and the mana cost (898,755; 141.5). Why: the best number.
Q3 Compare: Spell Echo for Faster Casting (+23.7%, 79.5) or for Inspiration (+50.3%, 141.5 against 108.3 regeneration). Which is real? Why: she must pay.
Q4 Explain: Greater Multiple Projectiles shows 352,676. Why does PoB show a loss? Why: PoB counts one projectile.
Q5 Transfer (outcome): level-92: name the five support gems for Lightning Tendrils, prove each with a test, and say why Concentrated Effect and Elemental Focus are in or out. Why: the outcome of topic 4.
Game: a guide gives candidates. PoB gives answers.
Sources: PoB Data/Skills/act_dex.lua; poedb Ethereal Knives; poe.ninja builds.
Options: none.
