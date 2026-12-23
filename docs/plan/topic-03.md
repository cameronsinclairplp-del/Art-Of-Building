# Topic 3. Damage

Outcome: "I can name the next thing that raises my damage most, and prove it."

## 3.1 Base damage and added damage
Build: level-36; v2 level-70. Part 1.
Idea: A spell gem has its own base damage. Added damage from items and support gems joins it, multiplied by the damage effectiveness of the gem.
Know first: 1.6.
Terms: base damage, added damage, damage effectiveness.
Diagram: a gem level slider, 1 to 20. A base damage bar and an added damage bar grow at different rates.
Example: gem level 6 to 7: 16,174 to 17,273 Hit DPS. The damage effectiveness at level 6 is 55%.
Q1 Find: the damage effectiveness on the gem (55%). Why: it prices all added damage.
Q2 Change: untick Added Lightning Damage; read Hit DPS (13,704). Why: one source, measured.
Q3 Compare: without Added Lightning Damage (13,704; mana cost 27.9) or without Ring 1 (13,027). Which source is cheaper to keep? Why: a support gem costs mana.
Q4 Explain: Ring 1 adds 1 to 65. Why does a pulse get about half? Why: 55%.
Q5 Transfer: arc: read the damage effectiveness (120%); untick Added Lightning Damage (827,862). Why: worth more there.
Game: added damage is worth its number times damage effectiveness times hits per second.
Sources: PoB CalcOffence.lua; poedb Added Lightning Damage Support; docs/pob-map/one-hit.md.
Options: none.

## 3.2 Increased adds, more multiplies
Build: level-36; v2 level-70. Part 1. Gold lesson: damage.
Idea: PoB adds every "increased" line into one sum. Each "more" line multiplies alone.
Know first: 3.1.
Terms: "increased", "more".
Diagram: a slider for the "increased" sum and two "more" switches. The bar shows what the next line of each kind adds.
Example: one point with 16% "increased" Lightning Damage gives 4.1% on level-36 and 2.8% on level-70.
Q1 Find: in Calcs, the sum of "increased" for lightning damage. Why: he sees one sum.
Q2 Change: take that point; read Hit DPS (16,835). Why: 16% became 4.1%.
Q3 Compare: 16% Lightning Damage (16,835) against 12% Spell Damage (16,874). Which point first? Why: the smaller line reaches more of her damage.
Q4 Explain: without Infused Channelling, Hit DPS is 13,255. Divide 16,174 by it. Where is that number on the gem? Why: "more" stands alone.
Q5 Transfer: righteous-fire: untick Burning Damage (199,575). Is its line "increased" or "more"? Why: the size of the fall proves it.
Game: before you buy "increased" damage, read how much you have. A "more" line keeps its worth.
Sources: PoB CalcOffence.lua; PoB ModStore.lua; docs/pob-map/one-hit.md.
Options: none.

## 3.3 Cast speed and pulses
Build: level-36; v2 level-70. Part 1.
Idea: Hits per second is one divided by the cast time, times her cast speed. More pulses deal more damage and cost more mana.
Know first: 3.2.
Terms: cast time, cast speed, channelling skill.
Diagram: a cast speed slider moves pulses each second, Hit DPS and the mana cost each second together.
Example: level-36: cast time 0.2 gives 5 pulses, and her cast speed makes 9.30.
Q1 Find: hits per second (9.30). Why: the start of the sum.
Q2 Change: take the point "Cast Speed", 4%; read hits per second (9.50). Why: the mana cost rises to 47.5.
Q3 Compare: that point (16,522) against 16% Lightning Damage (16,835). Which first? Why: speed has a price.
Q4 Explain: tick Killed Recently: 17,913. Find its cause on the Boots. Is the tick honest against one boss? Why: nothing dies in that fight.
Q5 Transfer: arc: untick Spell Echo; read hits per second (3.53, from 5.43). Why: a support gem can be speed.
Game: after any cast speed change, read the mana cost each second again.
Sources: PoB CalcOffence.lua; poedb Seven-League Step; wiki Cast speed.
Options: Killed Recently.

## 3.4 Critical strike chance
Build: level-36; v2 level-70. Part 1.
Idea: The chance of a critical strike is the 6% of the gem times her "increased" chance. The Stronger Pulse always is one.
Know first: 3.3.
Terms: critical strike multiplier.
Diagram: a slider for "increased" chance shows a normal pulse and the average of five.
Example: level-36: a normal pulse has 29.58%; the average is 43.66%.
Q1 Find: the chance with the skill part "Normal pulse" (29.58). Why: most pulses.
Q2 Change: take the point "Spell Critical Strike Chance", 20%; read the chance (44.62). Why: Hit DPS rises 0.1% only.
Q3 Compare: that point against 16% Lightning Damage (16,835). Which first? Why: her critical strike multiplier is 273%.
Q4 Explain: Weapon 1 has 135%, and without it the chance is 37.18%. Why so small a fall? Why: one sum, and one sure pulse.
Q5 Transfer: ethereal-knives: 100% chance; take off Ring 1 (98.4%). What is more chance worth above 100%? Why: 100% is the top.
Game: chance and critical strike multiplier are a pair. Raise the weaker one.
Sources: PoB CalcOffence.lua; poedb Lightning Tendrils of Eccentricity; wiki Critical strike.
Options: none.

## 3.5 Critical multiplier and Marylene's Fallacy
Build: level-92; v2 level-70.
Idea: The critical strike multiplier is the size of a critical strike. Marylene's Fallacy gives a very large one and takes 40% of the chance.
Know first: 2.4, 3.4.
Terms: "less".
Diagram: a chance slider and a multiplier slider with four dots: normal and Eccentricity, each with and without the amulet.
Example: level-92 with Marylene's Fallacy: multiplier 580% to 773%, chance 72.0% to 56.5%, Hit DPS 5,597,990.
Q1 Find: the critical strike multiplier (580). Why: the size before the swap.
Q2 Change: wear Marylene's Fallacy; read Hit DPS (5,597,990). Why: +0.4% only.
Q3 Compare: her Amulet against Marylene's Fallacy with Eccentricity: 6,331,404 Hit DPS, 348 life gone, effective hit pool 104,381, chaos resistance 40. Take it? Why: the centre of the main build.
Q4 Explain: why 0.4% with normal and 13.5% with Eccentricity? Why: the Stronger Pulse keeps its chance.
Q5 Transfer: ethereal-knives with Marylene's Fallacy: 525,490, from 597,927. Why does it lose? Why: no sure critical strike.
Game: an item with "less" needs a part of your build that the "less" cannot reach.
Sources: PoB Data/Uniques/amulet.lua; poedb Marylene's Fallacy; PoB CalcOffence.lua.
Options: none.

## 3.6 Enemy resistance, exposure and penetration
Build: level-92; v2 level-70.
Idea: The enemy keeps a share of each hit: its resistance. Exposure lowers it for everyone. Penetration ignores a part of it for her hits only.
Know first: 3.2.
Terms: exposure, penetration.
Diagram: the lightning resistance of a Pinnacle boss, 50, with switches for Conductivity, exposure and penetration. Hit DPS moves.
Example: level-92: set the enemy Lightning Resistance to 75: Hit DPS falls 19.4%.
Q1 Find: in Calcs, the enemy lightning resistance after all effects. Why: the last number of the chain.
Q2 Change: Lightning Penetration in place of Added Lightning Damage; read Hit DPS (5,881,143). Why: +5.4%.
Q3 Compare: the same swap with its mana cost, 103.5 against 123.1. Take it? Why: damage and a thinner margin.
Q4 Explain: Cold Resistance 75 moves nothing on level-92 and 1.4% on level-36. Why: Roiling Tempest leaves lightning only.
Q5 Transfer: arc: Lightning Resistance 75 costs 1.5%, and Lightning Penetration loses 22.1%. Why: Inevitable Judgement ignores resistance.
Game: lower the resistance that the enemy has left. At zero, penetration buys little.
Sources: PoB CalcOffence.lua; PoB ConfigOptions.lua; poedb Mastermind of Discord.
Options: Lightning Resistance; Cold Resistance; Fire Resistance.

## 3.7 Shock and other damage the enemy takes
Build: level-92; v2 level-36.
Idea: Some effects sit on the enemy and raise the damage that it takes. They multiply everything before them.
Know first: 1.5, 3.6.
Terms: ailment, chill.
Diagram: switches for Shocked, Unnerved, Covered in Ash and Covered in Frost. Hit DPS moves.
Example: level-92: without Shocked, Hit DPS falls 20.3%. Without Unnerved, 7.2%. The Gloves cause Unnerved.
Q1 Find: the Effect of Shock (28). Why: her hit size sets it.
Q2 Change: set Effect of Shock to 15; read Hit DPS. Why: a smaller hit, a smaller shock.
Q3 Compare: on level-36, Covered in Ash (+3.2%) against Covered in Frost (+0.8%). Is either honest? Why: no cause, no tick.
Q4 Explain: Chilled moves nothing. With Effect of Chill 20 the effective hit pool rises 3.5%. Why defence? Why: Shaper of Winter.
Q5 Transfer: penance-brand: tick Covered in Ash (861,356 Total DoT DPS). Name one thing that could cause it. Why: a tick needs a source.
Game: list each effect that you put on the enemy, with its cause.
Sources: PoB ConfigOptions.lua; PoB CalcOffence.lua; wiki Shock.
Options: Unnerved; Covered in Ash; Covered in Frost; Chilled; Effect of Chill.

## 3.8 Curses and marks
Build: level-92; v2 arc.
Idea: A curse weakens every enemy in its area. A mark is a curse on one enemy. The curse limit is one.
Know first: 3.6.
Terms: curse, mark, curse limit.
Diagram: switches for Conductivity, Assassin's Mark and Ring 1. Hit DPS and the curse limit move.
Example: level-92: without Conductivity 3,978,274. Without Assassin's Mark 4,719,289. Without both 3,365,695.
Q1 Find: the curse limit in Calcs (2). Why: Doedre's Damning gives the second.
Q2 Change: take off Ring 1; read Hit DPS (3,978,274). Why: PoB drops the curse above the limit.
Q3 Compare: Doedre's Damning against Berek's Grip in that slot (4,087,117; 104 more life). Which? Why: a second curse against a damage ring.
Q4 Explain: why is Hit DPS without the ring the same as without Conductivity? Why: one cause.
Q5 Transfer: ethereal-knives: untick Vulnerability (459,943). Which line of that curse helps physical damage? Why: a curse fits a damage type.
Game: count your curses against your curse limit.
Sources: PoB CalcPerform.lua; poedb Conductivity; poedb Doedre's Damning.
Options: none.

## 3.9 Power, frenzy and endurance charges
Build: level-92; v2 level-70.
Idea: A charge is a small bonus that she gains in a fight. PoB counts it only when its box has a tick.
Know first: 1.5, 3.4.
Terms: frenzy charge, endurance charge.
Diagram: three charge switches and their number boxes. Hit DPS and the effective hit pool move.
Example: level-92 without Power Charges: Hit DPS falls 14.7%, and the critical strike chance falls to 62.0%.
Q1 Find: her maximum power charges in Calcs. Why: the box cannot go above it.
Q2 Change: set Number of Power Charges to 2; read Hit DPS. Why: it falls 7.5%.
Q3 Compare: tick Frenzy Charges (+18.8% Hit DPS), then Endurance Charges (+18.5% effective hit pool). Which is worth a source? Why: she has no source.
Q4 Explain: Number of Inspiration Charges at 0 costs 21.7%. Why is the full number honest for her? Why: she spends mana without a stop.
Q5 Transfer: ethereal-knives: tick Power Charges. Nothing moves. Why: 100% already.
Game: for each charge type, name what gives it to you and how often.
Sources: PoB ConfigOptions.lua; PoB CalcPerform.lua; wiki Charges.
Options: Number of Power Charges; Frenzy Charges; Endurance Charges; Number of Endurance Charges; Number of Inspiration Charges.

## 3.10 Buffs, golems and auras
Build: level-92; v2 level-70.
Idea: A buff is a bonus with a source and a time. A golem is a helper that gives her a buff while it lives.
Know first: 2.6, 3.9.
Terms: buff, golem.
Diagram: switches for the four golems, Wrath and Sigil of Power. Hit DPS and the effective hit pool move.
Example: level-92: without the Flame golem -6.2%, Lightning -7.5%, Ice -4.1%. Without Sigil of Power -28.3%.
Q1 Find: the golem limit in Calcs (4). Why: Liege of the Primordial gives two.
Q2 Change: untick Convergence; read Hit DPS (4,290,976). Why: Heart of Destruction gives it for a part of the fight.
Q3 Compare: tick Onslaught (+10.1%), Tailwind (+7.7%), Adrenaline (+28.2%). Which has a cause that she can get? Why: a buff needs a source.
Q4 Explain: Hit Recently moves nothing. Why: PoB counts it when the main skill hits.
Q5 Transfer: arc: untick Wrath (887,007). Why: one aura, another build.
Game: for each buff write its source and how long it lasts.
Sources: PoB CalcPerform.lua; poedb Liege of the Primordial; poedb Sigil of Power.
Options: Onslaught; Tailwind; Adrenaline; Convergence; Hit Recently.

## 3.11 Area of effect
Build: level-92; v2 level-70.
Idea: The area of effect decides how many enemies a pulse reaches. A boss needs damage, and a pack needs radius.
Know first: 2.3, 3.2.
Terms: area of effect, radius.
Diagram: a circle with her radius. Switches for Concentrated Effect, Increased Area of Effect and Convergence change it.
Example: level-92: radius 41. The Stronger Pulse of Eccentricity has 65. Without Convergence: 50.
Q1 Find: the radius in Calcs (41). Why: a number for the circle.
Q2 Change: Concentrated Effect in place of Added Lightning Damage; read Hit DPS (6,473,377). Why: the radius falls to 34.
Q3 Compare: that swap against Increased Area of Effect (4,654,401; radius 49). Which for maps, which for a boss? Why: one socket, two jobs.
Q4 Explain: why does the radius grow without Convergence? Why: Heart of Destruction gives 60% without it.
Q5 Transfer: righteous-fire: Concentrated Effect in place of Inspiration (298,183; radius 28 to 23). Why: same trade.
Game: a gem swap for bosses and one for maps is a plan, not a fault.
Sources: PoB CalcOffence.lua; poedb Concentrated Effect Support; poedb Heart of Destruction.
Options: none.

## 3.12 The whole damage sum
Build: level-92; v2 level-70.
Idea: Hit DPS is a chain of six links: base, "increased", "more", the enemy, the critical strike and the speed. The weakest link gives most.
Know first: 3.5 to 3.11.
Terms: none.
Diagram: the chain of docs/pob-map/one-hit.md: 216 to 4,108; times 7.22; times 3.59; times 1.78; times 5.80 at 72.0%; times 10.35.
Example: one point each on level-92: 16% Lightning Damage +2.2%, 4% cast speed +2.0%, 20% critical strike chance +1.1%.
Q1 Find: the product of all "more" lines (3.59). Why: one link.
Q2 Change: gem level 21; read Hit DPS (6,008,876). Why: the base link.
Q3 Compare: Light of Divinity (+5.8%), Precision (+5.0%, with mana cost) and Overcharge (+3.8%), 2 points each. Which next? Why: a test ranks them.
Q4 Explain: which link do Wrath, Conductivity, Arcane Surge and shock each change? Why: a place for every source.
Q5 Transfer (outcome): repair-damage: name the change that raises her damage most, prove it, and name the second. Why: the outcome of topic 3.
Game: test three candidates before you buy one.
Sources: docs/pob-map/one-hit.md; PoB CalcOffence.lua; marking/repairs.md.
Options: none.
