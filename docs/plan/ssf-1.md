# Topic S1. SSF thinking

Outcome: "I can say what a character needs next, and where it comes from without trade."

## S1.1 What changes without trade
Build: ssf-24; v2 ssf-36.
Idea: Without trade, each item needs a source that you can reach now. So the first question is "where does it come from?", not "what is the best item?".
Know first: 1.3, 9.1.
Terms: solo self-found, item source.
Diagram: the ten slots of ssf-24. A click shows the source of the item: drop, vendor, vendor recipe, bench or craft.
Example: ssf-24: her helmet is a craft with Orbs of Alteration. Without it, a Sentinel of Absolution has Hit DPS 236.8, from 302.5.
Q1 Find: the source of her helmet, and the currency that made it. Why: each item has one.
Q2 Change: take off the Helmet; read the Hit DPS of one sentinel (236.8). Why: what one craft holds.
Q3 Compare: level-92 wears Doedre's Damning. Without trade: farm it, or wear a rare ring? Test the rare ring of level-70 (test). Why: the first three-way choice.
Q4 Explain: why is "the best item for this slot" the wrong first question in SSF? Why: reach comes before worth.
Q5 Transfer: level-36 of the Elementalist: name the source of three items. Which one can she not find herself by level 36? Why: a Foulborn unique item.
Game: write the source beside each item that you wear.
Sources: builds/README.md; poedb Version 3.30.0; docs/SSF.md rules.
Options: none.

## S1.2 Read a minion build in PoB
Build: ssf-95; v2 ssf-24.
Idea: A minion build has no Hit DPS of its own. Read the damage of one minion, and how many she has at one time.
Know first: 1.2, 1.4.
Terms: minion, minion limit.
Diagram: the side bar with her rows and the minion rows. He chooses the main skill: Animate Weapon of Ranged Arms, Raise Zombie or Raise Spectre.
Example: ssf-95: 18 Animated Weapons. One has Combined DPS 25,024: Hit DPS 16,087 and poison DPS 8,937.
Q1 Find: the Combined DPS of one weapon, and the minion limit (25,024; 18). Why: two numbers make the damage.
Q2 Change: gem quality 20 to 0; read the limit (16). Why: -11.1% with no change to one weapon.
Q3 Compare: the wand line "+1 to Level of all Minion Skill Gems" (-8.1% without it) against the 20 quality (-11.1%). Which does she get first? Why: the guide's rule, and its one exception.
Q4 Explain: "Is the enemy a Boss?" at "None": +30.0%. Which number is the honest one for a map? Why: 1.5 again.
Q5 Transfer: case build 9: read the minion, its Hit DPS and its Speed (Sentinel of Dominance; 50,986; 3.57). Why: the same reading on another build.
Game: read the minion rows of your own minion skill.
Sources: PoB CalcOffence.lua; PoB Data/Minions.lua; poedb Animate Weapon of Ranged Arms.
Options: Is the enemy a Boss? (for a minion build).

## S1.3 Links and gem levels before modifiers
Build: ssf-24; v2 ssf-12.
Idea: At a low level, one more link or one more gem level gives more than any modifier. So she picks up items for their sockets and links first.
Know first: 1.4, 4.4.
Terms: none.
Diagram: Absolution with one to three links, and a gem level from 1 to 6.
Example: ssf-24: gem level 4 to 5 gives a sentinel +27.7%. On ssf-95, gem level 20 to 21 gives +8.8%.
Q1 Find: the links of her main skill, and its gem level with the helmet (3; 5). Why: read both first.
Q2 Change: switch Faster Casting off; read her own Hit DPS of Absolution (test). Why: one link, valued.
Q3 Compare: a white helmet with three links, or a rare helmet with two links, life and resistance? Test both (test). Why: the choice of every act.
Q4 Explain: why does one gem level give 27.7% here and 8.8% at level 20? Why: the gem's table is steep at the start.
Q5 Transfer: level-1 of the Elementalist: gem level 6 against her three unique items (7.1). Which comes from the story? Why: the same rule, another class.
Game: check each new item for its links before its modifiers.
Sources: PoB Data/Skills/act_int.lua; poedb Absolution; builds/source/ssf-guide.xml.
Options: none.

## S1.4 Where gems come from
Build: ssf-12; v2 ssf-24.
Idea: A gem comes from a quest, from the vendor of an act, or from the Divine Font. The class decides what a quest and a vendor offer.
Know first: 1.4, 2.4.
Terms: quest reward, Divine Font.
Diagram: the acts as a line. Each mark shows the gems that a Witch can take or buy there.
Example: ssf-12: Summon Raging Spirit comes after "Breaking Some Eggs". Absolution replaces it at level 12 (confirm the quest on poedb).
Q1 Find: the level that Absolution needs (12). Why: a skill waits for its level.
Q2 Change: ssf-12: Absolution in place of Summon Raging Spirit; read the minion and its Hit DPS (test). Why: when the swap pays.
Q3 Compare: Chance to Poison: do the quest "Mercy Mission", or level a second character for it (confirm)? Why: time is the cost in SSF.
Q4 Explain: Animate Weapon of Ranged Arms needs level 4, but she uses it at level 80. Why? Why: a transfigured gem needs the Divine Font, and its levels.
Q5 Transfer: Lightning Tendrils of Eccentricity (2.4): where does an SSF Elementalist get it? Why: the same source.
Game: before each act, write the gems that you take there.
Sources: poedb Quest Rewards; poedb Divine Font; builds/source/ssf-guide.xml.
Options: none.

## S1.5 The need list
Build: ssf-36; v2 ssf-70.
Idea: A need list has three lines. Each line has the weakest number, the thing that repairs it, and its source. The cheapest line that she can reach comes first.
Know first: S1.1, S1.2, 5.3.
Terms: need list.
Diagram: the eight numbers of ssf-36 as bars. A click on a bar shows what can repair it and from where.
Example: ssf-24: lowest resistance 73%, three links, gem level 5. Next: a fourth link (a drop or the vendor), then Dexterity for the next gems.
Q1 Find: the lowest of her eight numbers on ssf-36, against ssf-48 (test). Why: the list starts there.
Q2 Change: repair that number with one bench line; read it (test). Why: the cheapest source.
Q3 Compare: two needs of ssf-36: more damage for the minions, or life? Which is first before Act 5 (test)? Why: his own order.
Q4 Explain: why does a need without a source in reach leave the list? Why: rule 2.
Q5 Transfer (outcome): write the need list of level-36 of the Elementalist without trade: three lines, each with a source. Test each line. Why: the outcome of topic S1.
Game: write your own need list before you play.
Sources: docs/SSF.md; PoB CalcDefence.lua; builds/README.md.
Options: none.
