# The map of the PoB code

PoB v2.69.1, src/Modules and src/Classes only. The map-folder skill (Graphify 0.9.132) read the code. It found 1395 functions in 113 files.

- one-hit.md: how PoB works out one hit, with the numbers of level-92. Start here.
- functions.tsv: each function, its file and line, and the functions that it calls.

To find a function: `grep -P "\tcalcs.offence\t" docs/pob-map/functions.tsv`. To find its callers, search for its name in the last column. The source is in /opt/aob/pob after `bash tools/setup.sh`.

The map reads names, not the running program. It does not see a call through a variable, or work outside a function. When it does not show a call, search the source before you say that there is none.

## The calculation files

| File | Calls into |
|---|---|
| src/Modules/CalcActiveSkill.lua | CalcTools.lua (5), CalcSetup.lua (1) |
| src/Modules/CalcBreakdown.lua | CalcTools.lua (1) |
| src/Modules/CalcDefence.lua | CalcTools.lua (6), CalcPerform.lua (4), CalcBreakdown.lua (4) |
| src/Modules/CalcMirages.lua | CalcTriggers.lua (2), Calcs.lua (1), CalcTools.lua (1), CalcPerform.lua (1), CalcOffence.lua (1), CalcActiveSkill.lua (1) |
| src/Modules/CalcOffence.lua | CalcTools.lua (8), CalcBreakdown.lua (7), CalcDefence.lua (3), CalcPerform.lua (2) |
| src/Modules/CalcPerform.lua | CalcTools.lua (8), CalcDefence.lua (4), CalcOffence.lua (3), CalcActiveSkill.lua (2), Calcs.lua (1), CalcTriggers.lua (1), CalcSetup.lua (1), CalcMirages.lua (1), CalcBreakdown.lua (1) |
| src/Modules/CalcSetup.lua | CalcTools.lua (3), CalcActiveSkill.lua (2) |
| src/Modules/CalcTriggers.lua | CalcTools.lua (5), Calcs.lua (2) |
| src/Modules/Calcs.lua | CalcSetup.lua (4), CalcPerform.lua (4) |

## The functions with the most callers

| Function | Where | Callers |
|---|---|---|
| new | src/Modules/Common.lua:158 | 164 |
| wipeTable | src/Modules/Common.lua:550 | 69 |
| copyTable | src/Modules/Common.lua:478 | 56 |
| isValueInArray | src/Modules/Common.lua:570 | 25 |
| calcLib.mod | src/Modules/CalcTools.lua:16 | 20 |
| pairsSortByKey | src/Modules/Common.lua:658 | 14 |
| cacheSkillUUID | src/Modules/Common.lua:898 | 13 |
| formatNumSep | src/Modules/Common.lua:804 | 12 |
| itemLib.applyRange | src/Modules/ItemTools.lua:166 | 9 |
| ItemsTabClass:SetDisplayItem | src/Classes/ItemsTab.lua:2165 | 9 |
| isValueInTable | src/Modules/Common.lua:561 | 9 |
| modLib.setSource | src/Modules/ModTools.lua:239 | 8 |
