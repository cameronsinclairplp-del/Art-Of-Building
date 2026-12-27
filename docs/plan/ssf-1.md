# Topic S1. SSF thinking

Outcome: "I can say what a character needs next, and where it comes from without trade."

## S1.1 What changes without trade
Build: ssf-24; v2 ssf-36.
Idea: Without trade, each item needs a source that you can reach now. So the first question is "where does it come from?", not "what is the best item?".
Know first: 1.3, 9.1.
Terms: solo self-found, item source.
Diagram: the ten slots of ssf-48. A click shows the source of the item: drop, vendor, vendor recipe, bench or craft.
Example: ssf-48: her helmet is a craft with Orbs of Alteration and a Regal Orb. Without it, the damage of all minions falls by 20.4%.
Q1 Find: the source of her helmet, and the currency that made it (a craft; Orbs of Alteration). v2: Ring 2 of ssf-36 (a vendor recipe; an Orb of Alchemy). Why: each item has one.
Q2 Change: take off the Helmet; read the Combined DPS of one sentinel (461.1, from 607.4; v2 2,955, from 3,617). Why: what one craft holds. PoB keeps the gems of an empty slot.
Q3 Compare: level-92 wears Doedre's Damning. Without trade: farm it, or wear the rare ring of level-70 (Hit DPS 3,978,270, from 5,578,230; life 6,504, from 6,276)? Why: the first three-way choice.
Q4 Explain: why is "the best item for this slot" the wrong first question in SSF? Why: reach comes before worth.
Q5 Transfer: level-36 of the Elementalist: name the source of three items. Which one can she not find herself by level 36? Why: Foulborn Berek's Respite. Without it, Hit DPS is 12,972, from 16,174.
Game: write the source beside each item that you wear.
Sources: builds/README.md; poedb Version 3.30.0; docs/SSF.md rules.
Options: none.

## S1.2 Read a minion build in PoB
Build: ssf-95; v2 ssf-24, and ssf-92 for question 2.
Idea: A minion build has no Hit DPS of its own. Read the damage of one minion, and how many she has at one time.
Know first: 1.2, 1.4.
Terms: minion, minion limit.
Diagram: the side bar of ssf-80 with her rows and the minion rows. He chooses the main skill: Animate Weapon of Ranged Arms (14 at one time) or Raise Zombie (7).
Example: ssf-80: 14 Animated Weapons. One has Combined DPS 17,443: Hit DPS 14,245 and poison DPS 3,198.
Q1 Find: the Combined DPS of one weapon, and the minion limit (25,024; 18. v2: 607.4; 3). Why: two numbers make the damage.
Q2 Change: gem quality 20 to 0; read the limit (16). v2: ssf-92, quality 0 to 20 (18, from 16). Why: -11.1% with no change to one weapon.
Q3 Compare: one gem level (20 against 21: -8.1%, and one weapon less) against the 20 quality (-11.1%). Which does she get first? Why: the guide's rule, and its one exception.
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
Diagram: Absolution on ssf-36 with one to four links, and a gem level of 2, 4, 6 or 8. One link at level 8: 4,386 for all sentinels. Four links at level 2: 3,673.
Example: ssf-36: gem level 7 to 8 gives a sentinel +17.3% (3,084 to 3,617). On ssf-95, gem level 20 to 21 gives +8.8% to all weapons.
Q1 Find: the links of her main skill, and its gem level with the helmet (3; 5. v2: 2; 4). Why: read both first.
Q2 Change: switch Minion Damage off; read the Combined DPS of one sentinel (454.2, from 607.4). v2: Chance to Poison off; one spirit (64.4, from 84.8). Why: one link, valued.
Q3 Compare: a white helmet with three links (1,430 for all sentinels, fire resistance 58%), or a rare helmet with two links, life and two resistances (1,067, life 982)? Hers gives 1,822. Why: the choice of every act.
Q4 Explain: why does one gem level give 27.4% on ssf-24 (level 4 to 5) and 8.8% at level 20? Why: the gem's table is steep at the start.
Q5 Transfer: level-36 of the Elementalist: one gem level (5.3% of Hit DPS) against one Axiom Perpetuum (16.7%). Which does a self-found character have by level 36? Why: the same rule, another class.
Game: check each new item for its links before its modifiers.
Sources: PoB Data/Skills/act_int.lua; poedb Absolution; builds/source/ssf-guide.xml.
Options: none.

## S1.4 Where gems come from
Build: ssf-12; v2 ssf-24.
Idea: A gem comes from a quest, from the vendor of an act, or from the Divine Font. The class decides what a quest and a vendor offer.
Know first: 1.4, 2.4.
Terms: quest reward, Divine Font.
Diagram: the acts as a line. Each mark shows the gems that a Witch can take or get from the vendor there.
Example: a Witch takes Summon Raging Spirit as the reward of "Breaking Some Eggs". Nessa has Absolution for her after "The Siren's Cadence". Raise Spectre is the reward of "Sever the Right Hand".
Q1 Find: the level that Absolution needs (12). v2: Raise Spectre (28). Why: a skill waits for its level.
Q2 Change: ssf-12: Absolution at gem level 1 in place of Summon Raging Spirit, with the minion skill Absolution; read the limit and the Combined DPS of one sentinel (3; 80.0). v2: Summon Raging Spirit at gem level 7 on ssf-24 (20; 480.3). Why: PoB counts 20 spirits that she cannot keep. Her own Hit DPS (79.1) is not in the minion rows.
Q3 Compare: "Mercy Mission" offers a Witch Chance to Poison, and Nessa does not have it for her. Take it, or another gem (-24.0% without it)? Why: a reward that no vendor replaces.
Q4 Explain: Animate Weapon of Ranged Arms needs level 4, but she uses it at level 80. Why? Why: it comes from the Divine Font, and then needs its levels.
Q5 Transfer: Lightning Tendrils of Eccentricity (2.4): where does an SSF Elementalist get it? Why: the same source.
Game: before each act, write the gems that you take there.
Sources: poedb Summon Raging Spirit, Absolution, Chance to Poison Support and Raise Spectre (the table "Quest"); poedb Transfigured Gems; builds/source/ssf-guide.xml.
Options: none.

## S1.5 The need list
Build: ssf-36; v2 ssf-70.
Idea: A need list has three lines. Each line has the weakest number, the thing that repairs it, and its source. The cheapest line that she can reach comes first.
Know first: S1.1, S1.2, 5.3.
Terms: need list.
Diagram: the eight numbers of ssf-48 as bars. A click on a bar shows what can repair it and from where.
Example: ssf-24: lowest resistance 73%, three links, gem level 5. Next: a fourth link (a drop or the vendor), then Dexterity for the next gems.
Q1 Find: the cost of Absolution each second, and her mana regeneration (60.7; 35.8. v2: 59.1; 96.9). Why: the list starts at a number that does not hold.
Q2 Change: the bench line "25% increased Mana Regeneration Rate" on Ring 2; read the regeneration (41.4). v2: "35%" on Ring 1 of ssf-70 (109.2). Why: the cheapest source, and it does not close the gap alone.
Q3 Compare: two lines of ssf-36: mana for Absolution (41.4 after the bench, against a cost of 60.7), or chaos resistance (8%). Which is first before Act 5? Why: his own order.
Q4 Explain: why does a need without a source in reach leave the list? Why: rule 2.
Q5 Transfer (outcome): write the need list of level-36 of the Elementalist without trade: three lines, each with a source. Test each line. Why: the outcome of topic S1.
Game: write your own need list before you play.
Sources: docs/SSF.md; PoB CalcDefence.lua; PoB Data/ModMaster.lua; builds/README.md.
Options: none.
