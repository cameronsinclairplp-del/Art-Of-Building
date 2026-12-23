# Topic 1. Path of Building

Outcome: "I can open any build and say which numbers are real."
Read README.md in this folder first. It explains each line.

## 1.1 Import a build and find the nine tabs
Build: level-36; v2 level-70. Part 1.
Idea: A build code holds one whole character. PoB opens it, and each of nine tabs answers one question about her.
Know first: 0.0.
Terms: build code, tab, side bar, main skill, Hit DPS, class, ascendancy.
Diagram: the nine tab buttons. A click shows the question of that tab and one real value of level-36.
Example: level-36: the side bar shows level 36, Elementalist, Lightning Tendrils of Eccentricity, 16,174 Hit DPS.
Q1 Find: her level and her ascendancy class. Why: it proves that the import worked.
Q2 Change: set the level box to 37; read Life (892, from 876). Why: PoB works the build out again after each change.
Q3 Compare: level-36 against level-70, side bar only: one number that rose and one that fell. Why: every later lesson repeats this act.
Q4 Explain: the level changed Life, and Hit DPS stayed. Why: a number moves only when its cause moves.
Q5 Transfer: import ethereal-knives; give class, level and main skill. Why: any code opens the same way.
Game: import your own character. Write its level and main skill before any change.
Sources: PoB ImportTab.lua; PoB v2.69.1 release page.
Options: none.

## 1.2 Read the eight numbers that matter
Build: level-36; v2 level-70. Part 1.
Idea: Eight numbers describe any build. Four belong to the skill, and four belong to the character.
Know first: 1.1.
Terms: pulse, hits per second, critical strike, critical strike chance, life, energy shield, effective hit pool, maximum hit, resistance, mana cost, mana regeneration.
Diagram: eight tiles; a switch for level-1, level-36, level-70, level-92 moves them.
Example: level-36: 16,174 Hit DPS; 9.30 hits per second; 43.7%; 876 life and 139 energy shield; 2,312; 1,043; 75, 75, 75, 30; mana cost 46.5 against 58.2.
Q1 Find: the effective hit pool. Why: first search.
Q2 Change: choose Frostblink as main skill; read the mana cost each second (6.73). Why: skill numbers move, character numbers stay.
Q3 Compare: level-36 against level-70: which number is nearest to failure in each? Why: the weakest number decides.
Q4 Explain: life plus energy shield is 1,015; the effective hit pool is 2,312. Why: defence is more than life.
Q5 Transfer: righteous-fire: 0 hits per second, 269,514 Total DoT DPS. Which numbers lose meaning? Why: other skills use other damage lines.
Game: write your eight numbers before you spend currency; the weakest is your next job.
Sources: PoB BuildDisplayStats.lua; builds/README.md.
Options: none.

## 1.3 Items tab
Build: level-36; v2 level-70. Part 1.
Idea: An item is a list of modifiers. Take it off, and the eight numbers show what it gave.
Know first: 1.2.
Terms: modifier, slot, unique item, rare item, attribute, requirement.
Diagram: the ten slots. A click takes one item off, and the eight numbers move.
Example: take off Ring 1, Berek's Grip: 16,174 to 13,027 Hit DPS, and 876 to 829 life.
Q1 Find: the resistance modifier on the Belt (42%). Why: he reads an item line.
Q2 Change: take off the Belt; read cold resistance (67, from 75). Why: one item, one resistance.
Q3 Compare: take off Ring 1, then Ring 2 (13,027 and 12,972). Which ring stays longer? Why: equal damage, different rest.
Q4 Explain: without the Amulet, Strength is 39, the requirement is 83, and PoB still shows 16,174. In the game? Why: PoB counts gems that she cannot use.
Q5 Transfer: ethereal-knives: find by test the slot that gives most Hit DPS (Weapon 1, -42.5%). Why: the method fits any build.
Game: take an item off in PoB before you sell it or replace it.
Sources: PoB ItemsTab.lua; PoB Item.lua; poedb Berek's Grip.
Options: none.

## 1.4 Skills tab
Build: level-36; v2 level-70. Part 1.
Idea: A socket group is one skill gem and the support gems linked to it. A support gem changes only the skill in its own group.
Know first: 1.3.
Terms: socket group, skill gem, support gem, link, gem level, skill part, Stronger Pulse, spell.
Diagram: the main socket group; a switch on each of five support gems moves Hit DPS.
Example: Increased Critical Damage off: 16,174 to 10,579. The skill part "Average DPS" mixes four pulses and one Stronger Pulse.
Q1 Find: the gem level of Lightning Tendrils of Eccentricity (6). Why: he reads a gem line.
Q2 Change: untick Arcane Surge; read Hit DPS (12,231). Why: one tick prices a support gem.
Q3 Compare: untick Inspiration (13,975), then Added Lightning Damage (13,704; mana cost 27.9). Which stays in a five-link? Why: damage is one side only.
Q4 Explain: untick Faster Attacks beside Frostblink; Hit DPS stays. Why: a link is the only road.
Q5 Transfer: arc: untick Spell Echo; read Hit DPS (705,069). Why: same tab, other spell.
Game: a support gem helps only the skill it is linked to. Check every link.
Sources: PoB SkillsTab.lua; poedb Lightning Tendrils of Eccentricity.
Options: none.

## 1.5 Configuration tab: tell PoB the truth about the fight
Build: level-70; v2 level-92. Part 1. Gold lesson: PoB.
Idea: The Configuration tab describes the fight. PoB believes every tick, so each needs a cause in the build.
Know first: 1.4.
Terms: honest tick, Pinnacle boss, shock, power charge, Custom Modifiers.
Diagram: a switch for each option below; Hit DPS and the effective hit pool move.
Example: untick Shocked: 330,365 to 294,969. Her hit causes a 12% shock on a Pinnacle boss, so the tick is honest.
Q1 Find: the Boss setting and Effect of Shock (Pinnacle, 12). Why: the fight comes first.
Q2 Change: Boss to None; read Hit DPS (660,730). Why: one box doubles it.
Q3 Compare: Effect of Shock 12 against 50 (442,453): what does 50 gain and cost? Why: no cause, no number.
Q4 Explain: Time spent stationary 0: the effective hit pool falls to 34,634, Hit DPS stays. Why: the cause is Arctic Armour.
Q5 Transfer: builds/source/guide-starter.xml: remove the Custom Modifiers line; read the lowest elemental maximum hit (63,519 to 17,609). Why: guides hide placeholders.
Game: name the gem, item or point behind each tick, or untick it.
Sources: PoB ConfigOptions.lua; docs/pob-map/one-hit.md.
Options: Boss; Shocked; Effect of Shock; Time spent stationary; Power Charges.

## 1.6 Calcs tab: see how PoB gets a number
Build: level-36; v2 level-70. Part 1.
Idea: The Calcs tab shows each step from the gem to Hit DPS. Hover over a number, and PoB lists its causes.
Know first: 1.5.
Terms: breakdown, average hit.
Diagram: the steps of tools/engine/one-hit.lua, run on level-36; a click opens a breakdown.
Example: the average hit is 1,739. 1,739 times 9.30 hits per second is 16,174 Hit DPS.
Q1 Find: the average hit. Why: it is the centre of the chain.
Q2 Change: in Calcs, set the skill part to "Stronger pulse"; read the average hit (6,340). Why: Calcs has its own selector.
Q3 Compare: take off Weapon 1 (13,468), then Weapon 2 (13,393; effective hit pool 2,084). Which hand gives more? Why: the breakdown names each cause.
Q4 Explain: a normal pulse is 585 and a Stronger Pulse is 6,340, but the average hit is 1,739. Why: four of five pulses are normal.
Q5 Transfer: penance-brand: Hit DPS is 1,915 and Total DoT DPS is 717,797. Find in Calcs the cause of the second number. Why: Calcs explains skills he does not know.
Game: when a number surprises you, open its breakdown first.
Sources: PoB CalcsTab.lua; PoB CalcBreakdown.lua.
Options: none.

## 1.7 Tree tab: add points and find the strongest node
Build: level-36; v2 level-70. Part 1.
Idea: Each passive point adds modifiers. Node power colours the tree by what each point gives to one number.
Know first: 1.6.
Terms: passive point, notable, keystone, node power.
Diagram: four points near her path: Fire Walker, Frost Walker, Deep Wisdom, Heart and Soul. A click takes or drops one.
Example: Fire Walker, 1 passive point: 16,174 to 16,524 Hit DPS. Frost Walker: 16,246.
Q1 Find: the passive points used (42). Why: the budget comes first.
Q2 Change: take Deep Wisdom, 2 passive points; read Life (909). Why: PoB takes the path too.
Q3 Compare: Fire Walker (+2.2% Hit DPS) against Deep Wisdom (+6.9% effective hit pool, 2 passive points). Which first? Why: he divides by the cost.
Q4 Explain: Lord of the Dead changes no number. Why: a point gives only what the build can use.
Q5 Transfer: level-70: set node power to Hit DPS; take the strongest point one step away; read Hit DPS (400,741). Why: node power finds what he would miss.
Game: take a point in PoB, read the change, then spend it in the game.
Sources: PoB TreeTab.lua; PoB PassiveSpec.lua; poedb Roiling Tempest.
Options: none.

## 1.8 Compare tab
Build: level-92 beside builds/source/guide-starter.xml, item set "2 Stone".
Idea: The Compare tab puts a second build beside yours. You see each difference before you believe a number.
Know first: 1.5, 1.7.
Terms: none.
Diagram: the eight numbers of both builds; five switches each remove one guide setting.
Example: the guide shows an effective hit pool of 255,194; without its Custom Modifiers line, 78,431.
Q1 Find: Hit DPS of each build (5,578,232 and 5,254,294). Why: he reads two columns.
Q2 Change: in the guide, set Effect of Shock from 65 to 28; read Hit DPS (4,143,386). Why: both builds need the same fight.
Q3 Compare: the guide with Stance on Sand, then on Blood (effective hit pool 204,696). Is the tick honest? Why: a tick is a choice too.
Q4 Explain: the guide ticks Chilled, effect 40, against a Pinnacle boss. Why is that not real? Why: an effect on a boss needs a big hit.
Q5 Transfer (outcome): builds/source/guide-uber.xml: list its ticks with the cause of each; say which of its eight numbers are real. Why: the outcome of topic 1.
Game: before you copy a guide, compare its Configuration tab with yours.
Sources: PoB CompareTab.lua; PoB ConfigOptions.lua.
Options: none.
