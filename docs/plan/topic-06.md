# Topic 6. Passive tree and jewels

Outcome: "I can say what each point gives me, and plan the next 20."

## 6.1 What one point is worth
Build: level-92; v2 level-70.
Idea: A notable costs its own point and the points of the path to it. Divide the gain by all those points.
Know first: 1.7, 3.12.
Terms: none.
Diagram: six notables near her tree, each with its path, points and gain for each point.
Example: level-92: Breath of Lightning +8.3% for 4 points. Light of Divinity +5.8% for 2. Annihilation +7.7% for 3.
Q1 Find: with node power, the best notable two points away. Why: PoB ranks them.
Q2 Change: take Precision, 2 points; read Hit DPS and the mana cost (5,858,545; 97.8). Why: speed costs mana.
Q3 Compare: Breath of Lightning (2.1% for each point) against Light of Divinity (2.9%). Which first? Why: biggest is not best.
Q4 Explain: Heart of Thunder costs her 1 point and holds 8.6%. On level-70 it costs 4 points. Why: a path is paid once.
Q5 Transfer: level-70: Roiling Tempest +21.3% for 1 point, Heart of Thunder +27.5% for 4, Precision +12.1% for 5. Order them. Why: same sum, other tree.
Game: write the gain and the points of each plan. Take the best rate first.
Sources: PoB TreeTab.lua; PoB PassiveSpec.lua; poedb passive skill tree.
Options: none.

## 6.2 Keystones
Build: level-92; v2 level-70.
Idea: A keystone changes a rule of the game. It gives one thing and takes another, and the second line decides.
Know first: 6.1.
Terms: none.
Diagram: eight keystones near her tree, each with a switch. The eight numbers move.
Example: level-92: without Roiling Tempest -17.5%. With Resolute Technique -77.6%: no critical strike.
Q1 Find: her keystone and both of its lines. Why: every keystone has a price.
Q2 Change: take Elemental Overload, 3 points; read Hit DPS (1,752,834). Why: it removes the critical strike multiplier.
Q3 Compare: Eldritch Battery (mana cost 0, effective hit pool -25.3%) against Mind Over Matter (+1.6%), 3 points each. Either one? Why: a rule change must fit the build.
Q4 Explain: Roiling Tempest gave level-70 +21.3% and level-36 -3.5%. Why: level-36 deals fire and cold damage too.
Q5 Transfer: take Chaos Inoculation on level-92: the effective hit pool falls 72.2%. What does the chaos-inoculation build have that she lacks? Why: a keystone needs a build.
Game: read the second line of a keystone first. Test it before you path to it.
Sources: PoB PassiveSpec.lua; poedb Keystone; wiki Keystone.
Options: none.

## 6.3 Elementalist: the eight ascendancy points
Build: level-70; v2 level-92.
Idea: Eight ascendancy points buy four notables. Each is strong only with the right partner.
Know first: 2.1, 6.2.
Terms: none.
Diagram: the Elementalist wheel. He chooses four notables, and the numbers move.
Example: level-70 has Liege of the Primordial, Shaper of Winter and Bastion of Elements. Without the last: effective hit pool -32.0%.
Q1 Find: her three notables and the ascendancy points left (2). Why: the next Labyrinth gives them.
Q2 Change: take Shaper of Storms; read Hit DPS (435,273). Why: +31.8% for two points.
Q3 Compare: for the last two: Shaper of Storms (+31.8%), Heart of Destruction (+8.6%), Mastermind of Discord (+4.3%). Level-92 chose the last two. Why? Why: he tests it there (+10.2% damage, -8.6% effective hit pool).
Q4 Explain: Mastermind of Discord gives 4.3% here and holds 40.1% on level-92. Find the partner. Why: her Gloves cause exposure.
Q5 Transfer: level-92 without Liege of the Primordial: no number moves. What did PoB miss? Why: PoB counts golems above the limit.
Game: name the partner that each ascendancy notable needs in your build.
Sources: PoB Data/TreeData; poedb Elementalist; builds/cases/ladder.md.
Options: none.

## 6.4 Jewels and Light of Meaning
Build: level-92; v2 level-97.
Idea: A jewel is an item for a socket on the tree. Some jewels change the points round them, so the socket decides their worth.
Know first: 6.1.
Terms: jewel, jewel socket.
Diagram: her three jewel sockets, each with its radius. He moves The Light of Meaning between them.
Example: level-92: a Cobalt jewel holds 4.0% Hit DPS and 2.0% life. The Light of Meaning with 6% Lightning Damage in its place: +13.5%, +7.1% or +3.9%.
Q1 Find: the three lines of a Cobalt jewel. Why: a jewel is a small item.
Q2 Change: put it in the best socket; read Hit DPS (6,331,531). Why: her points in the radius.
Q3 Compare: that version (+13.5%, life -2.0%) against "+5 to maximum Life" (life +3.1%, Hit DPS -4.0%). Which? Why: 13 versions.
Q4 Explain: why 3.9% in another socket? Why: fewer points in the radius.
Q5 Transfer: level-97 without Stormshroud: lightning resistance 72, effective hit pool -20.2%. What does its second line do? Why: a jewel can hold a rule.
Game: count your points in each socket before you buy a radius jewel.
Sources: PoB Data/Uniques/jewel.lua; poedb The Light of Meaning; poedb Cobalt Jewel.
Options: none.

## 6.5 Cluster jewels: sizes, sockets and points
Build: level-97; v2 level-92.
Idea: A cluster jewel adds its own small tree to an outer jewel socket. A Large one holds Medium ones, which hold a Small one.
Know first: 6.4.
Terms: cluster jewel.
Diagram: one Large cluster jewel with two Medium ones inside. A click removes a jewel and all behind it.
Example: level-97 has 28 of 120 points in six cluster jewels. Without "Entropy Eye": Hit DPS -25.7%, effective hit pool -72.0%.
Q1 Find: the points inside cluster jewels (28). Why: a quarter of her tree.
Q2 Change: take off the Small one; read lightning resistance and the effective hit pool (76; -16.8%). Why: two points hold that.
Q3 Compare: "Fulgent Star" (-21.7%; -13.3%) and "Entropy Eye" (-25.7%; -72.0%). Which is harder to replace? Why: one carries two Medium ones.
Q4 Explain: why does the effective hit pool fall 72% when a damage jewel goes? Why: the block notables sit behind it.
Q5 Transfer: level-92 has no cluster jewel. Which points would she give up for a Large one? Why: it is paid in points.
Game: count the points a cluster jewel costs, with its path.
Sources: PoB PassiveSpec.lua; poedb Cluster Jewel; wiki Cluster Jewel.
Options: none.

## 6.6 Cluster jewels: pick the notables
Build: level-97; v2 level-97.
Idea: A cluster jewel is worth its notables. Take the notables that the build uses, and skip the others.
Know first: 6.5.
Terms: none.
Diagram: the twelve cluster notables of level-97, each with a switch and its worth.
Example: Arcane Adept and what hangs behind it: -17.5%. Precise Focus: -5.6% each. Stoic Focus: effective hit pool -30.3% each.
Q1 Find: the notable on "Entropy Eye" that she did not take (Stormrider). Why: she skipped one.
Q2 Change: take Stormrider, 2 points; read Hit DPS (+1.5%). Why: 0.75% for each point.
Q3 Compare: Stormrider (+1.5% for 2 points) against Practiced Caster (-4.3% without it, 1 point). Was the skip right? Why: he judges a choice of the build.
Q4 Explain: Fasting changes no number. Why did she take it? Why: PoB does not count flask charges.
Q5 Transfer: Stoic Focus gives block while she holds the button. Would it help the arc build? Why: a notable needs its condition.
Game: for a cluster jewel on trade, name the build condition of each notable before you look at the price.
Sources: PoB Data/ClusterJewels.lua; poedb Cluster Jewel notables; poe.ninja builds.
Options: none.

## 6.7 Watcher's Eye
Build: level-97; v2 level-92.
Idea: Watcher's Eye gives two or three lines, and each line works only while one named aura is on.
Know first: 2.6, 6.4.
Terms: none.
Diagram: a Watcher's Eye with two lines to choose, for Wrath and for Discipline.
Example: level-97: 60% increased Lightning Damage while affected by Wrath. Without the jewel: -7.5%.
Q1 Find: both aura lines of her Watcher's Eye. Why: each names its aura.
Q2 Change: put "Damage Penetrates 15% Lightning Resistance while affected by Wrath" in place of the damage line; read Hit DPS (+1.2%). Why: she has much "increased" already.
Q3 Compare: two Wrath lines (+9.4%, and energy shield regeneration -10.7%) against one Wrath line and one Discipline line. Which? Read both prices. Why: currency is the third number.
Q4 Explain: 100% increased Critical Strike Chance while affected by Wrath loses 1.8% against her line. Why: her chance is 79.7% already.
Q5 Transfer: level-92 has Wrath and no Discipline. Put her Watcher's Eye in place of a Cobalt jewel: +3.9%. Which line is dead? Why: no aura, no line.
Game: search Watcher's Eye lines for your own auras only.
Sources: PoB Data/Uniques/jewel.lua; poedb Watcher's Eye; poe.ninja builds.
Options: none.

## 6.8 Timeless jewels and Brutal Restraint
Build: level-92; v2 level-97.
Idea: A timeless jewel changes every point in its radius. Its number decides what a notable becomes, and its name changes one keystone.
Know first: 6.2, 6.4.
Terms: timeless jewel.
Diagram: the socket beside The Agnostic. With the jewel in, each point in the radius shows its new text.
Example: level-97: Militant Faith makes the keystone Inner Conviction. Without the jewel: Hit DPS -17.4%.
Q1 Find: level-97: the keystone that Militant Faith made. Why: the name sets it.
Q2 Change: level-92: put the Brutal Restraint of case build 2 there; read Dexterity (158, from 124). Why: small points gained Dexterity.
Q3 Compare: there, Brutal Restraint (Dexterity +34) against Militant Faith (mana regeneration +6.4%, Strength -30). Each replaces a Cobalt jewel worth 4.0%. Which? Why: the socket has a price.
Q4 Explain: The Agnostic is now The Traitor, and PoB shows no gain. Why: flask charges have no number in PoB.
Q5 Transfer: case build 2: take off Brutal Restraint: energy shield 0. Find the cause. Why: the old keystone comes back.
Game: test a timeless jewel with its exact number. Another number is another jewel.
Sources: PoB Data/TimelessJewelData; poedb Brutal Restraint; poedb Militant Faith.
Options: none.

## 6.9 Plan your next 20 points
Build: level-70; v2 level-36.
Idea: A plan is a list of points in order, with a test for each step. Damage and defence take turns.
Know first: 6.1 to 6.8.
Terms: none.
Diagram: the tree of level-70 with 20 free points. Each choice shows the three totals so far.
Example: level-70, 91 points used: Roiling Tempest +21.3% for 1 point. Tireless: life +14.1% for 7 points.
Q1 Find: the points used and the level (91; 70). Why: 20 points is 20 levels.
Q2 Change: take Heart of Thunder, 4 points; read Hit DPS (421,084). Why: +27.5%.
Q3 Compare: for 5 points: Precision (Hit DPS +12.1%) or Discipline and Training (Hit DPS +5.8%, life +10.1%). Which first for her? Why: her chaos maximum hit is 3,320.
Q4 Explain: each notable also adds 1.3% to her effective hit pool. Find the cause. Why: Bastion of Elements counts notables.
Q5 Transfer (outcome): plan her next 20 points in order. Give the gain of each step from a test, and the three totals. Why: the outcome of topic 6.
Game: write your next 20 points as a list. Test the list in PoB before you level.
Sources: PoB TreeTab.lua; builds/source/guide-starter.xml; poe.ninja builds.
Options: none.
