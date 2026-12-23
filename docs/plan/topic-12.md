# Topic 12. Playing it and bosses

Outcome: "I know which hits kill me, and how I live."

## 12.1 Position, flasks and buttons
Build: level-92; v2 level-70.
Idea: PoB shows the second in which she stands still, with each flask on and each button pressed. A fight has other seconds.
Know first: 1.5, 3.8, 5.2.
Terms: none.
Diagram: a time line of five seconds. He puts her buttons in order, and both numbers change.
Example: she moves, and Sigil of Power is not there: Hit DPS 3,999,447 (-28.3%), effective hit pool 80,771 (-32.5%).
Q1 Find: the two Configuration options that are true only while she stands still (Time spent stationary; Stages). Why: position is a tick.
Q2 Change: Stages to 0; read Hit DPS and the effective hit pool (-28.3%; -24.7%). Why: one button gives both.
Q3 Compare: untick the Diamond Flask, then the Granite Flask (Hit DPS -7.9%; effective hit pool -8.2%). Which comes first? Why: he gives the reason.
Q4 Explain: her Lightning Golem dies: mana regeneration 59.4, mana cost 86.1. What happens? Why: a dead golem stops the skill.
Q5 Transfer: level-70 with Stages 0 (-27.2%; -21.7%). Write her buttons in order. Why: his own list is next.
Game: write the order of your buttons before a boss.
Sources: PoB ConfigOptions.lua; builds/README.md; poedb Sigil of Power.
Options: none.

## 12.2 Which boss hit kills you
Build: level-92; v2 repair-defence.
Idea: A boss skill preset puts one boss hit into PoB. "Hits before death" in Calcs says if she lives.
Know first: 5.2, 5.3.
Terms: boss skill preset.
Diagram: ten boss hits as bars beside her maximum hit.
Example: Shaper Slam: 13,710 against a physical maximum hit of 20,976. Hits before death: 1.66.
Q1 Find: Sirus Meteor: its damage and Hits before death (31,261; 0.71). Why: under 1, she is dead.
Q2 Change: each of the ten presets. Which three kill her (Atziri Flameblast; Sirus Meteor; Maven Memory Game)? Why: the hits to avoid.
Q3 Compare: no preset. Type 20000 into the Skill Damage option of lightning, cold, fire and chaos, one at a time. Which gives the lowest effective hit pool (chaos: 90,544)? Why: her weak type.
Q4 Explain: Shaper Beam and Cortex Ground Degen show no number. Why? Why: damage over time is not a hit.
Q5 Transfer: repair-defence against Exarch Ball: 2.13, where level-92 has 4.84. Find the fault. Why: a weak resistance.
Game: try each preset on your PoB.
Sources: PoB Data/BossSkills.lua; PoB CalcDefence.lua; docs/pob-map.
Options: Boss Skill Preset; Skill Lightning Damage; Skill Cold Damage; Skill Fire Damage; Skill Chaos Damage.

## 12.3 Shaper, Sirus, Venarius and Atziri
Build: level-92; v2 level-97.
Idea: Each boss has one hit that tests one defence. Penetration lowers her resistance for that hit only.
Know first: 3.6, 5.1, 12.2.
Terms: Uber Pinnacle boss.
Diagram: four boss cards: the hit, its damage type, and the answer.
Example: Shaper Ball has 25% cold penetration. Her cold maximum hit falls from 64,091 to 29,259.
Q1 Find: Atziri Flameblast: Fire Pen and her fire maximum hit (10; 33,919). Why: the preset sets Fire Pen.
Q2 Change: Shaper Ball with Cold Pen 0, then 40; read Hits before death (4.88; 1.68). Why: penetration, valued.
Q3 Compare: Shaper Slam against a Pinnacle boss and an Uber Pinnacle boss: 13,710 and 23,980. Read Hits before death (1.66; 0.86). Why: a new hit.
Q4 Explain: Sirus Meteor is physical damage. Why does her armour do little? Why: 5.4, a large hit.
Q5 Transfer: level-97 against the Uber forms. Which are under 1 (Atziri Flameblast 0.31; Sirus Meteor 0.42; Shaper Slam 0.99)? Why: a large pool does not stop one hit.
Game: before a boss, write its largest hit and your maximum hit.
Sources: PoB Data/BossSkills.lua; poedb The Shaper; wiki link: Sirus, Awakener of Worlds.
Options: Cold Pen; Fire Pen.

## 12.4 Exarch, Eater and Maven
Build: level-92; v2 level-70.
Idea: Some hits cannot be blocked. Then only the maximum hit and your feet count.
Know first: 5.5, 12.3.
Terms: none.
Diagram: three boss cards, with switches for block and spell suppression.
Example: Exarch Ball cannot be blocked: effective hit pool 80,081, not 119,698.
Q1 Find: Eater Beam: its damage and Hits before death (23,991; 2.63). Why: she can take two.
Q2 Change: Eater Beam with Lightning Pen 25; read her lightning maximum hit and Hits before death (29,259; 1.20). Why: half.
Q3 Compare: Maven Fireball, Pinnacle and Uber: 16,615 and 35,349, Fire Pen 0 and 30. Read Hits before death (4.75; 0.92). Why: the Uber form kills.
Q4 Explain: Maven Memory Game: 0.58 on level-92, 0.54 on level-97. Which defence answers it? Why: none; she plays the game.
Q5 Transfer (outcome): level-70 against the ten presets. List the hits under 1 (Atziri Flameblast; Shaper Slam; Sirus Meteor; Maven Memory Game). For each, write how she lives: a change in PoB, or a move. Why: the outcome.
Game: list the boss hits that kill you. Beside each, write "build" or "move".
Sources: PoB Data/BossSkills.lua; poedb The Searing Exarch; wiki link: The Maven.
Options: Lightning Pen.
