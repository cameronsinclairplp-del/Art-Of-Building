# Topic 14. Build any skill

Outcome: "I can build a skill I have never played."

## 14.1 Read a new skill
Build: arc; v2 ethereal-knives.
Idea: Read a new skill in this order: tags, cast time, damage effectiveness, skill parts. Then ask what PoB counts as one hit.
Know first: 1.4, 3.1, 4.1.
Terms: none.
Diagram: a skill gem as a card with four fields. He picks a gem.
Example: Storm Call in place of Arc: Hit DPS +58.7%. Cast time 0.4 for 0.6. Damage effectiveness 270% for 120%.
Q1 Find: Spark: its tags and cast time (Spell, Projectile, Duration, Lightning; 0.6). Why: tags decide which support gems work.
Q2 Change: Spark in place of Arc; read Hit DPS with the skill part "1 Hit" (-28.7%). Why: one projectile of many.
Q3 Compare: Storm Call: mana cost 106.0, mana regeneration 106.8. Shock Nova: +69.1%, mana cost 100.5. Which is safe? Why: 9.3, a thin margin.
Q4 Explain: Storm Call: "After a short duration, lightning strikes the marker". What does its Hit DPS leave out? Why: the delay.
Q5 Transfer: Ball Lightning: -79.9% with the skill part "One Bolt". Read its text. Is the skill weak? Why: PoB counts one bolt.
Game: read the skill parts of a new skill first.
Sources: PoB Data/Skills/act_int.lua; poedb Storm Call; poedb Spark.
Options: none.

## 14.2 Find answers yourself: poe.ninja, poedb and the wiki
Build: level-92; v2 arc.
Idea: Each source answers one kind of question. PoB and poedb: what a thing does. poe.ninja: what players choose. The wiki: how a rule works.
Know first: 14.1.
Terms: none.
Diagram: three doors. He sends each question to a door.
Example: "Who plays Cyclone?" Strong players: Slayer 43%, Champion 26%, Gladiator 13%.
Q1 Find: the share of strong Lightning Tendrils of Eccentricity players with Controlled Destruction (89%). Why: what players choose.
Q2 Change: Controlled Destruction in place of Increased Critical Damage; read Hit DPS and critical strike chance (-25.3%; 41.1%). Why: PoB answers for her.
Q3 Compare: Cyclone, all players: Champion 24%, Slayer 22%, Occultist 18%. Strong players: Slayer 43%. Which list does he copy? Why: filter by his goal.
Q4 Explain: why is the wiki a link, and never the source of a number? Why: a page can be old. PoB holds the patch.
Q5 Transfer: Focused Channelling, 74% of strong players. Read its text in poedb. Test it for Added Lightning Damage (-12.1%; mana cost 77.9). Take it? Why: three sources, one answer.
Game: for your next question, write the source before you search.
Sources: builds/cases/ladder.md; poedb Controlled Destruction; wiki link: Channelling.
Options: none.

## 14.3 From an empty PoB to a finished plan
Build: arc; v2 ethereal-knives.
Idea: Build in one order: core, links, ascendancy, tree, items, Configuration. Check the marks after each stage.
Know first: 7.4, 8.4, 13.6.
Terms: none.
Diagram: six stages in a row, with three marks under them. A reached mark turns green.
Example: the marks of exam 2: level 80, 1.3 million Combined DPS, 40,000 lowest elemental maximum hit. arc has 1,091,022 and 22,403.
Q1 Find: how far is arc under each mark (16.1%; 44.0%)? Why: the size of the work.
Q2 Change: Sigil of Power with 4 Stages in place of Summon Stone Golem; read both marks (1,531,665; 27,567). Why: one gem, both numbers.
Q3 Compare: Storm Call (1,731,938) or Lightning Tendrils of Eccentricity (2,224,938) for the damage mark? Why: more than one answer is right.
Q4 Explain: with her shield and body armour from level-92, the maximum hit is 22,729. Why so little? Why: 5.2, armour does not stop elemental hits.
Q5 Transfer: reach 40,000 on arc. Write each change, its number and its price. Why: the marker checks the number and the reason.
Game: write the six stages for your next character, with one mark for each.
Sources: docs/SPEC.md exams; PoB CalcDefence.lua; builds/README.md.
Options: none.

## 14.4 A new patch arrives: find what changed
Build: level-92; v2 arc.
Idea: A patch changes numbers. PoB keeps the old forms of an item, so you can test a change.
Know first: 13.1, 14.2.
Terms: none.
Diagram: a time line of the five forms of Marylene's Fallacy. He picks one.
Example: with Eccentricity on level-92: the form "Pre 2.2.0" gives +3.1%, "Current" +13.5%.
Q1 Find: in changelog.txt, the version with the skills of the last league (2.68.0). Why: an old PoB tests an old game.
Q2 Change: the form "Pre 1.3.0", with 60% less chance; read Hit DPS (-2.3%). Why: a patch can end a core.
Q3 Compare: "Pre 2.2.0" and "Current": the multiplier went from +(140-160)% to +(210-240)%. Was it a core before? Why: a patch can make one.
Q4 Explain: why read the ladder again after a patch? Why: players move.
Q5 Transfer (outcome): pick a skill he has never played. Build it in an empty PoB to the marks of exam 2. Write the core, the four checks, the cause of each tick, and one change from the last patch. Why: the outcome.
Game: after a patch, read the notes for your skill.
Sources: PoB changelog.txt; pathofexile.com patch notes; PoB Data/Uniques/amulet.lua.
Options: none.
