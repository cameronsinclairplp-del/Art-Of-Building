# Topic 5. Staying alive

Outcome: "I can say what kills me, and fix it."

## 5.1 Resistances and the penalty
Build: level-92; v2 level-36.
Idea: A resistance takes a share from each hit of its type. The resistance cap is 75%. The game takes 60 points after Act 10.
Know first: 1.5, 2.2.
Terms: resistance cap, overcap.
Diagram: four resistance bars and the resistance cap. Item switches and the Resistance penalty list move them.
Example: level-92 without the Boots: fire resistance 79 to 52, fire maximum hit 70,100 to 29,049.
Q1 Find: her resistances and the overcap of each (79, 79, 79, 63; 12, 36, 34). Why: fire is thin.
Q2 Change: level-36: Resistance penalty "Act 10"; read fire and cold resistance (54, 49). Why: the game does this.
Q3 Compare: at "Act 5" level-36 keeps 75, with 9, 4 and 27 spare. Repair now or at Act 10? Why: he plans the fall.
Q4 Explain: 27 points took 59% of the fire maximum hit. Why: near the resistance cap a point is worth more.
Q5 Transfer: ethereal-knives: find the least overcap (lightning, 1) and the slot that holds it. Why: every build has one.
Game: write your resistances and the overcap of each. Repair the thinnest first.
Sources: PoB CalcDefence.lua; PoB ConfigOptions.lua; wiki Resistance.
Options: Resistance penalty.

## 5.2 Maximum hit
Build: level-92; v2 level-70.
Idea: The maximum hit is the biggest single hit of one damage type that she survives. Each type has its own number.
Know first: 5.1.
Terms: flask.
Diagram: five bars, one for each damage type. Switches for Arctic Armour, the Granite flask and a point of maximum fire resistance.
Example: level-92: physical 20,926; fire 70,100; cold and lightning 56,080; chaos 27,716.
Q1 Find: her lowest maximum hit and its type. Why: that hit kills first.
Q2 Change: set Time spent stationary to 0; read the fire maximum hit (56,080). Why: Arctic Armour held 20%.
Q3 Compare: a point with +1% to maximum Fire Resistance (fire maximum hit +4.3%) against level 93 (+0.4% to all). Which? Why: one type against all.
Q4 Explain: fire and cold resistance are both 79. Why is the fire number higher? Why: a second layer acts on fire.
Q5 Transfer: righteous-fire: physical 9,376 and chaos 22,390, with 6,493 life. Why is physical so low with 20,817 Armour? Why: a question for the next lessons.
Game: compare your lowest maximum hit with the biggest hit of your next boss.
Sources: PoB CalcDefence.lua; poedb Arctic Armour; wiki Damage reduction.
Options: none.

## 5.3 Effective hit pool
Build: level-92; v2 level-70.
Idea: The effective hit pool is the damage that she takes before she dies, with every layer and with average luck. Luck is the weak part.
Know first: 5.2.
Terms: none.
Diagram: the effective hit pool with four controls: EHP calc unlucky, Damage Type, and the enemy Critical strike chance and multiplier.
Example: level-92: 119,698. With "EHP calc unlucky" on Unlucky: 76,334. On the worst setting: 63,672.
Q1 Find: the effective hit pool and the "EHP calc unlucky" setting. Why: Average is kind.
Q2 Change: set Damage Type to Melee; read it (102,253). Why: spells meet more layers: 144,544.
Q3 Compare: take off Weapon 2: 46,359. Is a pool that needs luck as good as one from life? Why: he judges the number.
Q4 Explain: enemy Critical strike chance 50 lowers the pool by 13.2%, and her maximum hit stays. Why: a pool is many hits.
Q5 Transfer: ethereal-knives: Melee 32,266, Spell 12,251. Name the layer that makes the difference. Why: it works on attacks only.
Game: plan with your effective hit pool at "Unlucky".
Sources: PoB CalcDefence.lua; PoB ConfigOptions.lua; wiki Evasion.
Options: EHP calc unlucky; Damage Type; Critical strike chance; Critical strike multiplier.

## 5.4 Armour and physical hits
Build: level-92; v2 righteous-fire.
Idea: Armour takes a large share from a small physical hit and a small share from a large one.
Know first: 5.2.
Terms: armour, physical damage reduction.
Diagram: a slider for "Skill Physical Damage", the size of the enemy hit. The physical damage reduction falls as the hit grows.
Example: level-92, armour 12,816: 79% against a hit of 1,000, 43% against 5,000, 16% against 20,000.
Q1 Find: her armour and physical damage reduction in Calcs (12,816; 62%). Why: one layer.
Q2 Change: switch the Granite flask off; read both (7,389; 49%). Why: a flask is 42% of her armour.
Q3 Compare: tick Fortified (effective hit pool +25.4%), or keep the Granite flask (+8.9%). Which is worth a source? Why: she has no source of Fortified.
Q4 Explain: Physical Overwhelm 30 lowers the physical maximum hit by 15.0%. What does it do? Why: bosses ignore a part.
Q5 Transfer: righteous-fire: armour 20,817. Set Skill Physical Damage to 20,000; read the reduction (17%). Why: more armour, the same law.
Game: test your armour against the size of the hit that you fear.
Sources: PoB CalcDefence.lua; wiki Armour; poedb Granite Flask.
Options: Physical Overwhelm; Fortified; Skill Physical Damage.

## 5.5 Block and spell suppression
Build: level-92; v2 level-70.
Idea: Block stops a whole hit by chance. Spell suppression halves a spell hit by chance. Chance helps the pool, not the maximum hit.
Know first: 5.3.
Terms: block, spell suppression, evasion.
Diagram: two chance bars, for attacks and for spells. Switches for the shield, Tempest Shield and the Stance of Flesh and Stone.
Example: level-92: block 49% for attacks and 62% for spells. Without Tempest Shield: 36% for spells, and the effective hit pool is 91,815.
Q1 Find: both block numbers. Why: two chances.
Q2 Change: take 2 points "Shield Spell Block"; read the effective hit pool (131,806). Why: 8 points of chance give 10.1%.
Q3 Compare: Glancing Blows gives 75% and 78%, and the effective hit pool falls to 72,538. Take it? Why: a keystone has a second line.
Q4 Explain: set Stance to Sand: +23.5%. Which gem needs this option, and what does PoB then believe? Why: Flesh and Stone.
Q5 Transfer: penance-brand: find its spell suppression (8%). Is that a layer? Why: a small chance is no plan.
Game: name your layers of chance. Read the pool at "Unlucky" again.
Sources: PoB CalcDefence.lua; poedb Glancing Blows; poedb Flesh and Stone.
Options: Stance.

## 5.6 Leech, regeneration, recharge and flasks
Build: level-92; v2 level-97.
Idea: Recovery fills the pool again between hits. Four sources do it: regeneration, leech, recharge and a flask.
Know first: 2.5, 5.3.
Terms: life regeneration, leech, recharge.
Diagram: a life bar that fills. Switches for the Stone golem, Consecrated Ground and the life flask show life each second.
Example: level-92: life regeneration 262 each second; without the Stone golem, 63. Energy shield recharge: 654, after 2 seconds without a hit.
Q1 Find: life regeneration and energy shield recharge. Why: two of four sources.
Q2 Change: tick Consecrated Ground; read life regeneration (654.5). Why: nothing gives her that ground.
Q3 Compare: Mana Burn Stacks 5: mana regeneration 63.1 against a cost of 93.1. Repair the cost or the regeneration? Why: a map can break mana.
Q4 Explain: take Zealot's Oath: life regeneration 0, energy shield regeneration 219. When is that a gain? Why: a keystone moves recovery.
Q5 Transfer: level-97: find her three sources (regeneration 1,026; leech 921; recharge 5,310). Which one works during a fight? Why: recharge needs a pause.
Game: name what fills your pool during a fight, and what after.
Sources: PoB CalcDefence.lua; poedb Summon Stone Golem; wiki Recovery.
Options: Consecrated Ground; Mana Burn Stacks.

## 5.7 Ailments, stun and curses on you
Build: level-92; v2 level-70.
Idea: An enemy can put an ailment, a stun or a curse on her. PoB shows what each curse costs.
Know first: 3.7, 3.8, 5.1.
Terms: stun.
Diagram: the eight curse boxes, each at level 10. The eight numbers move.
Example: level-92 with Flammability: fire resistance 65, fire maximum hit -36.8%. Conductivity: nothing, because lightning has 34 overcap.
Q1 Find: her chance to avoid freeze, shock and stun (100, 100, 50). Why: her answers.
Q2 Change: set Elemental Weakness to 10; read fire resistance (69). Why: 12 overcap was not enough.
Q3 Compare: Enfeeble (Hit DPS -21.0%), Temporal Chains (-9.6%), Vulnerability (physical maximum hit -15.4%), Despair (chaos maximum hit -37.3%). Which map does she skip? Why: numbers choose.
Q4 Explain: Poacher's Mark changes no number. Is it safe? Why: PoB does not count all effects.
Q5 Transfer: level-70 with Elemental Weakness: lightning resistance 64, that maximum hit -28.2%. Name the repair. Why: less overcap.
Game: before you run a map with a curse, type the curse into PoB.
Sources: PoB ConfigOptions.lua; PoB CalcDefence.lua; wiki Curse.
Options: Conductivity; Despair; Elemental Weakness; Enfeeble; Flammability; Poacher's Mark; Temporal Chains; Vulnerability.

## 5.8 Low life setup
Build: low-life; v2 level-92.
Idea: She reserves most of her life for auras and lives on energy shield. Below half life, Pain Attunement gives "more" spell damage.
Know first: 2.6, 5.6.
Terms: low life.
Diagram: a life bar with reserved blocks and an energy shield bar. Switches for Arrogance, Pain Attunement and the Body Armour.
Example: low-life: 1,706 life with 505 unreserved, 8,545 energy shield, 18,206,942 Hit DPS.
Q1 Find: unreserved life and energy shield. Why: life is the fuel here.
Q2 Change: untick Arrogance; read Hit DPS (14,005,333) and unreserved mana (-81). Why: the setup is one machine.
Q3 Compare: low-life (18,206,942; effective hit pool 49,126) against chaos-inoculation (12,149,007; 75,587). Which for her? Why: damage against safety.
Q4 Explain: without Shavronne's Wrappings the chaos maximum hit is 495. What does that item do? Why: chaos damage goes past energy shield.
Q5 Transfer: level-92 has 6,276 life. Name three things that she must change to go low life. Why: a setup is a set of changes.
Game: a low life build needs an answer to chaos damage before anything else.
Sources: PoB CalcDefence.lua; poedb Shavronne's Wrappings; poedb Pain Attunement.
Options: none.

## 5.9 Chaos Inoculation setup
Build: chaos-inoculation; v2 level-97.
Idea: Chaos Inoculation sets life to 1 and stops all chaos damage. Energy shield is then the whole pool.
Know first: 5.8.
Terms: none.
Diagram: one energy shield bar. Switches for Chaos Inoculation and Discipline, and the chaos maximum hit beside it.
Example: chaos-inoculation: life 1, energy shield 9,904, effective hit pool 75,587. Without the keystone: life 1,815 and a pool of 37,892.
Q1 Find: energy shield and the chaos maximum hit. Why: one is the pool, one has no limit.
Q2 Change: untick Discipline; read energy shield (9,190) and recharge (3,523). Why: an aura holds 28% of recharge.
Q3 Compare: tick "Always on Full Energy Shield" on level-97: Hit DPS +3.1%. Honest? Why: the first hit ends it.
Q4 Explain: why does the pool double when life falls from 1,815 to 1? Why: chaos damage went past the shield.
Q5 Transfer (outcome): repair-defence: say what kills her, with the number. Repair it two ways and prove both. Why: the outcome of topic 5.
Game: find the hit that kills you in PoB. Then repair that hit only.
Sources: PoB CalcDefence.lua; poedb Chaos Inoculation; marking/repairs.md.
Options: Always on Full Energy Shield.
