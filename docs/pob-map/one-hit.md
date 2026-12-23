# How PoB works out one hit

PoB v2.69.1, builds/practice/level-92.xml, against a Pinnacle boss. `bash tools/engine/run.sh tools/engine/one-hit.lua` writes this page. It works out Hit DPS from the parts, and it stops when its result is not the result of PoB.

## The way to the hit

| Function | Where | What it does |
|---|---|---|
| CalcsTabClass:BuildOutput | src/Classes/CalcsTab.lua:441 | Every change in PoB ends here. It works the build out two times: MAIN for the side bar, CALCS for the Calcs tab. |
| calcs.buildOutput | src/Modules/Calcs.lua:403 | The order of the work: initEnv, perform, then Full DPS. |
| calcs.initEnv | src/Modules/CalcSetup.lua:487 | Collects every modifier: class, Configuration tab, tree, items, gems. |
| ConfigTabClass:BuildModList | src/Classes/ConfigTab.lua:1132 | Turns each Configuration option into modifiers. The options are in Modules/ConfigOptions.lua. |
| parseMod | src/Modules/ModParser.lua:6770 | Turns the text of an item line into a modifier. A line that it cannot read does nothing. |
| calcs.buildActiveSkillModList | src/Modules/CalcActiveSkill.lua:260 | Gives one skill its own list: the build, the gem and its support gems. |
| calcs.perform | src/Modules/CalcPerform.lua:1309 | Attributes, charges, buffs, auras, curses and exposure. Then defence, then offence. |
| calcs.offence | src/Modules/CalcOffence.lua:348 | The hit, the critical strike, the ailments, the cost and the damage per second. |
| calcDamage | src/Modules/CalcOffence.lua:70 | One damage type of one hit, with conversion. |

## The hit, in order

The numbers are for lightning damage. Every damage type does the same steps on its own.

| Step | What PoB does | Here | Where |
|---|---|---|---|
| 1. Base damage | The gem gives a range. Added damage is multiplied by the damage effectiveness of the gem, and then it joins the range. | 216 to 4,108 | src/Modules/CalcOffence.lua:3399 |
| 2. Increased | PoB adds every "increased" and "reduced" together, one time. | x 7.22 | src/Modules/CalcOffence.lua:112 |
| 3. More | Each "more" multiplies on its own: 35% Arcane Surge, 29% Infused Channelling, 25% Inspiration, 27% Wrath, 30% Convergence. | x 3.59 | src/Modules/CalcOffence.lua:113 |
| 4. The hit before the enemy | Base, increased and more, with the modifiers for minimum or maximum damage only. | 2,799 to 133,132 | src/Modules/CalcOffence.lua:134 |
| 5. Double and triple damage | The chance for double or triple damage becomes one multiplier. | x 1.00 | src/Modules/CalcOffence.lua:3340 |
| 6. The enemy | Resistance after curse, exposure and penetration, times the damage that the enemy takes: shock, for example. | x 1.78 | src/Modules/CalcOffence.lua:3629 |
| 7. The average hit without a critical strike | The middle of the range, times steps 5 and 6. | 120,992 | src/Modules/CalcOffence.lua:3646 |
| 8. The average critical strike | PoB does the loop two times: first for a critical strike, then for a normal hit. | x 5.80 = 701,756 | src/Modules/CalcOffence.lua:3490 |
| 9. The average hit | Normal and critical, in proportion to the critical strike chance of 72.0%. The skill part "Average DPS" makes every third pulse a critical strike, and this chance includes it. The other damage types join here: 0. | 539,065 | src/Modules/CalcOffence.lua:3839 |
| 10. Chance to hit | A spell always hits. An attack uses accuracy. | x 1.00 | src/Modules/CalcOffence.lua:3846 |
| 11. Hits per second | One use of Lightning Tendrils is one hit, so this is the cast speed. A skill with its own hit time uses HitSpeed here. | x 10.35 | src/Modules/CalcOffence.lua:3851 |
| 12. The skill part | Some skills and skill parts multiply only the damage per second. The skill part "Average DPS" does not. | x 1.00 | src/Modules/CalcOffence.lua:3851 |

Result: 5,578,232 Hit DPS.

## What this shows a learner

- "Increased" is one sum, so each new line of it is worth less than the last. "More" is a new multiplier each time.
- Shock, exposure and curses are in step 6, so they multiply everything before them.
- Critical strike chance and multiplier work together in step 9. One without the other is worth little.
- The Configuration tab is read before the hit. A wrong tick can change any step from 2 to 11, and nothing on the screen says so.

## Read a modifier

A skill asks its list for a modifier by name, in src/Classes/ModStore.lua: Sum("BASE") for added numbers, Sum("INC") for increased and reduced, More for more and less, Flag for yes or no, Override for a fixed value.
