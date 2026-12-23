# Topic 2. Character and skill

Outcome: "I can say what my skill does each second, and pay for it."

## 2.1 Class, ascendancy and attributes
Build: level-70; v2 level-92.
Idea: The class sets where she starts on the tree. The ascendancy gives eight special points. Attributes pay for gems and items.
Know first: 1.3, 1.7.
Terms: ascendancy point.
Diagram: three attribute bars with their requirements. Item switches move them, and a bar turns red below its requirement.
Example: level-70: Strength 174 against 155 needed, Dexterity 114 against 111.
Q1 Find: Dexterity and its requirement (114, 111). Why: 3 spare points is thin.
Q2 Change: take off the Gloves; read Dexterity (84). Why: one item can hold a requirement.
Q3 Compare: the Amulet against Astramentis (Hit DPS 303,141, mana 943, Strength 257). Which does she wear? Why: attributes cost damage.
Q4 Explain: at 84 Dexterity, which gems stop, and what does PoB still count? Why: Arctic Armour needs 98 and stops in the game only.
Q5 Transfer: ethereal-knives: read the three attributes and requirements; name the one with least spare. Why: another class starts elsewhere.
Game: for each attribute write: have, need, spare. A swap must keep spare above zero.
Sources: PoB CalcPerform.lua; PoB PassiveSpec.lua; wiki Attribute.
Options: none.

## 2.2 Life, energy shield and mana
Build: level-70; v2 level-92.
Idea: Life is the last thing that damage empties. Energy shield lies over it. Mana pays for skills.
Know first: 2.1, 3.2.
Terms: none.
Diagram: three bars; switches for the Helmet, the Belt and one level move them.
Example: level-70: 3,249 life, 739 energy shield, 867 mana. Level 71 gives 23 life.
Q1 Find: life, energy shield and mana. Why: three bars, three jobs.
Q2 Change: take off the Helmet, which says +92 life; read Life (3,073). Why: it fell by 176.
Q3 Compare: without the Belt (life 3,016, effective hit pool 33,726) or without the Body Armour (energy shield 410, effective hit pool 32,754): which loss is worse? Why: two layers, one number.
Q4 Explain: why does +92 life give 176? Why: "increased" life multiplies item life.
Q5 Transfer: righteous-fire: 6,493 life, 0 energy shield, mana regeneration 16. What pays for the skill? Why: life can be the fuel.
Game: read which of the three bars empties first in a hard fight. Raise that one.
Sources: PoB CalcDefence.lua; PoB CalcPerform.lua; wiki Life.
Options: none.

## 2.3 What Lightning Tendrils does
Build: level-1; v2 level-70.
Idea: While you hold the button, it pulses every 0.2 seconds in an area in front of her. Every third pulse always deals a critical strike.
Know first: 3.3, 3.4.
Terms: area.
Diagram: a line of pulses with a cast speed slider. Every third pulse is gold.
Example: level-1: 5.00 hits per second, 22 Hit DPS. The gem has 6%, and PoB shows 37.33%: two pulses at 6 and one at 100.
Q1 Find: hits per second (5.00). Why: one divided by the cast time.
Q2 Change: set the skill part to "Normal pulse"; read the critical strike chance (6). Why: the average hides two kinds.
Q3 Compare: gem level 2 (28.38 Hit DPS) against character level 2 (69 life). Which first? Why: two kinds of level.
Q4 Explain: why is 37.33% not the chance of any single pulse? Why: he must read an average.
Q5 Transfer: arc: cast time 0.60, but 5.43 hits per second. Find the two causes. Why: cast speed and a support gem.
Game: read the gem text of your main skill. Say what it does each second.
Sources: PoB Data/Skills/act_int.lua; poedb Lightning Tendrils; wiki Lightning Tendrils.
Options: none.

## 2.4 Eccentricity against normal
Build: level-92; v2 level-36.
Idea: Eccentricity makes four weak pulses and one Stronger Pulse with 500% more damage. Normal makes two pulses and one that always deals a critical strike.
Know first: 2.3.
Terms: transfigured gem.
Diagram: two lines of pulses with real heights. Normal: 457,718 and 701,755. Eccentricity: 208,307 and 1,918,038.
Example: level-92: normal 5,578,232 Hit DPS; Eccentricity 5,701,125. Critical strike chance: 72.0% to 66.4%.
Q1 Find: with Eccentricity, the average hit of the skill part "Stronger pulse" (1,918,038). Why: the build lives on this pulse.
Q2 Change: put Eccentricity in place of normal; read Hit DPS (5,701,125). Why: +2.2% only.
Q3 Compare: normal against Eccentricity for her: the gain, the loss, the choice. Why: his first own choice of the main build.
Q4 Explain: why does the critical strike chance fall? Why: one sure pulse in five, not in three.
Q5 Transfer: arc: put Arc of Surging in place of Arc (953,822); read what its text changes. Why: a transfigured gem is a trade.
Game: for each transfigured gem of your skill, read the changed lines before the damage.
Sources: PoB Data/Skills/act_int.lua; poedb Lightning Tendrils of Eccentricity; poedb Arc of Surging.
Options: none.

## 2.5 Mana cost and regeneration
Build: level-36; v2 level-92.
Idea: The cost each second is the cost of one pulse times the pulses each second. Regeneration must be higher, or she stops.
Know first: 2.2, 3.3.
Terms: cost multiplier.
Diagram: a cost bar against a regeneration bar. A switch on each support gem and a cast speed slider move them.
Example: level-36: 5 mana times 9.30 is 46.5, against 58.2.
Q1 Find: both numbers. Why: this pair decides if the skill runs.
Q2 Change: take off the Helmet; read both (55.8 against 50.8). Why: Mana Cost Efficiency held the skill.
Q3 Compare: Lightning Penetration in place of Inspiration: Hit DPS 17,274, cost 55.8 against 58.2. Take it? Why: damage against a thin margin.
Q4 Explain: untick Summon Lightning Golem: regeneration falls to 22.0. Why: a helper pays her mana.
Q5 Transfer: arc: 100.5 against 106.8; untick Inspiration (127.7). Can she cast? Why: every skill has this pair.
Game: cost each second must stay below regeneration, or name what pays the rest.
Sources: PoB CalcOffence.lua; poedb Inspiration Support; wiki Mana.
Options: none.

## 2.6 Reservation and auras
Build: level-70; v2 level-92.
Idea: An aura holds a part of her mana for as long as it is on. What is left pays for the skill.
Know first: 2.5.
Terms: aura, reservation, unreserved mana.
Diagram: the mana bar, 867, with a piece for Wrath, Arctic Armour, Tempest Shield and Flesh and Stone. Each piece has a switch.
Example: level-70: 134 unreserved mana. Without Wrath: 427, and Hit DPS falls to 268,586.
Q1 Find: the unreserved mana (134). Why: the true mana bar.
Q2 Change: untick Arctic Armour; read the effective hit pool (32,385). Why: 147 mana bought 16%.
Q3 Compare: Tempest Shield (effective hit pool 30,649 without it) against Arctic Armour. Which goes first? Why: same reservation, different worth.
Q4 Explain: Flesh and Stone frees 147 mana and moves no number. Why: PoB does not count all that an aura does.
Q5 Transfer (outcome): repair-mana: say what Lightning Tendrils does each second and what it costs; find why she cannot use it; repair it. Why: the outcome of topic 2.
Game: add the reservation of each aura before you switch a new one on.
Sources: PoB CalcPerform.lua; poedb Wrath; marking/repairs.md.
Options: none.
