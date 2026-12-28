# Test report of the SSF section (step 28)

Six test learners, one for each topic S0 to S5, did all 39 lessons and three case studies from the text of the screens. Each one started cold: topic S0 and the SSF lessons before its own topic, and no lesson of topics 1 to 14. They worked out the answers in the engine, and then compared them with the key. They changed no lesson.

**Status after step 29 (28/12/2026): closed.** Every line under "Wrong", "Unclear" and "Too hard" has a repair, one commit for each lesson or case study. The lines under "Could not test" need the PoB window, the game or another site. They stand in HANDOFF.md under "Still open". The text below is the report as the test learners wrote it.

Totals: 25 wrong, 26 unclear, 1 too hard.

## Faults that came back in more than one topic
Status: all are repaired (step 29), and docs/PATTERNS.md has a rule for each.
1. The row "Poison DPS" of PoB is one poison, and the texts used it for all poisons (S1.2, S3.2, S3.3, SC1, SC2, SC3).
2. The button of a question copied a different build from the one in the steps, or there was no button (S1.4, S2.6, S3.1, S4.4). The builder found S1.4 and S4.4 with a script over all 39 lessons.
3. A new gem of level 20 stood against an old gem of a lower level (S3.3, S5.2, S5.3).
4. A new item or modifier took nothing away in PoB, and it does in the game: the socket of a ring, the chaos damage of a jewel, a second modifier of one group (S1.5, S3.3, S4.4, S5.3, S5.5).
5. A step named a button that has another name, or stands in another place (S4.8, S5.1, S5.2, S5.4, S5.5, SC2).
6. Leer Cast on her counted two times, because a guardian without its own item set wears her items too (S3.6, S5.4). The builder found the cause.

## Topic S0: Start here
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S0.1, S0.2, S0.3, S0.4, S0.5, S0.6. Case study: none (the topic folder holds none).
Answers that matched the key: 42 of 42.

Also checked in the engine, and correct: the numbers in "See it move", "Worked example", the "why" texts and the keys. This includes the belt prefix pool at item levels 1 to 30, the tier levels 11, 12, 14 and 16, the gem texts of Chance to Poison and Minion Damage, and the sums 360, 298, 243 and 278.
### Wrong
Nothing.
### Unclear
(Added by the builder, who read the screens of S0 after the test learner.)
- S0.2, "See it move": “Sentinel of Absolution” stands on the screen, and nothing said what it is. Say that Absolution calls them, and that they are her minions.
- S0.6, "Practice build": the build is a Necromancer, and the lessons before it had a Witch. Say that this is her ascendancy class.
- S0.5, question 1, version 2: “What this asks” says one gem, and the answer is a pair.
### Too hard
Nothing.
### Could not test
- The PoB window: the import boxes, the item window (boxes "Prefix:" and "Suffix:", the slider "Roll:", "Level:" at the pointer), the gem tooltip window, Ctrl + Z, and the exact row names on the side bar. The engine shows the numbers, not the clicks.
- "See it move" pictures and clicks, and pictures in general.
- This learner wrote the choices and the text answers down after it had opened the key. So the 42 of 42 proves the numbers, and not that the choices are easy to find.

## Topic S1: SSF thinking
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S1.1, S1.2, S1.3, S1.4, S1.5. Case study: none in this topic.
Answers that matched the key: 35 of 35. Where the key allows two choices, or the question is written, I counted my answer as a match. Every number in the keys that I ran came out of the engine, except the point in S1.4 question 2 below.

### Wrong
- S1.5, question 2, versions 1 and 2 (and the key of question 3): the screen adds a bench line of mana regeneration to Ring 1, Twin Loop. Twin Loop already has a mana regeneration suffix: ManaRegeneration2, 25%, at level 36, and ManaRegeneration4, 45%, at level 70. In the PoB data the rolled suffix and both bench lines are in one group, "ManaRegeneration" (ModMaster.lua lines 62 and 63). The game refuses a second modifier of the same group. PoB allows it, so the learner learns a craft that does not exist. Repair: use Ring 2 (Ember Coil at level 36, Knuckle Band at level 70), which has no mana line. The engine gives the same results there: 35.8 to 41.4, and 96.9 to 109.5. Change the steps, the "why" texts and the key of question 3 to match.
- S1.4, question 3, step 2: "Read Total DPS inc. Poison under Minion: before and after". PoB has no such row for this Raging Spirit, before or after. With the gem, the rows are Hit DPS 68.6, Ignite DPS 12.1, Poison DPS 2.1, Total DoT DPS 16.3 and Combined DPS 84.8. Without it, the row is "Total DPS inc. Ignite" 64.4. The learner cannot find the row. Repair: name "Combined DPS" before and "Total DPS inc. Ignite" after.
- S1.3, question 2, version 2, "why": "With poison, one spirit deals 64.4 in place of 84.8." The 64.4 has no poison in it. It is the hits (52.4) and the ignite (12.1). Repair: "With its burning damage, one spirit deals 64.4 in place of 84.8."
- S1.4, question 2, version 1, "why": "One sentinel has 68.2 Hit DPS". A learner who follows the steps sees 59.5. PoB starts a newly typed minion gem on the minion's first skill, "Default Attack". 68.2 appears only after choosing "Absolution" in the second list under Main Skill, and content/S1.4.json does that with "minionSkill". The answer, 3, is not affected. Repair: add that step, or give 59.5.
- S1.1, question 5: "Which one can she not find herself by level 36?", with step 3, "The item level is the level of the area or monster that gave the item." All ten items are unique, with item levels of about 80 to 85. By step 3 none of them can be found at level 36. The key names Berek's Respite (84), but Thousand Ribbons is higher (85). The inference is also false: the item level of one copy does not show where another copy can drop. poedb gives Thousand Ribbons "Requires Level 3", Lochtonial Caress 1 and Honourhome 12. Repair: drop "which one can she not find" and step 3. Or ask which source a unique item has and why she cannot plan it.
- S1.3, question 1, version 2: "Do not type the level in the box beside the gem." The box says 4, and the answer is 4 (no item adds a level in ssf-12). A learner will think that 4 is the answer to avoid. The hint helps only after a wrong try. Repair: give version 2 its own "What this asks" without that sentence.

### Unclear
- S1.1, "See it move" and question 1: "Orbs of Alteration", "Regal Orb" and "Orb of Alchemy" are not explained on a screen, in S0 or in word-buttons.txt. Question 1 depends on knowing what Alteration and Alchemy do. Repair: one short line for each, or add them to the word buttons.
- S1.2, "Worked example" (and the "why" of question 1): "Its poison adds 3,198." The side bar has a row "Poison DPS" with 1,374 (level 80) and 1,164 (level 95, where the key says 8,937). That row is one poison only, and nothing says so. A learner who reads it will think that the screen is wrong. Repair: say that the row "Poison DPS" counts one poison, and that the total comes from "Total DPS inc. Poison".
- S1.2, question 3: "ask what each part costs her". No screen says that quality costs Gemcutter's Prisms. Only the key says it.
- S1.3, "Worked example" and question 4: "20 to 21" for the Animate Weapon gem is the working level, while question 4 types 19 and 20 in the box. "7 to 8" for Absolution in the line above is the box level. Repair: use the box level for both.
- S1.4, "See it move" and "Worked example": the names Nessa, Clarissa, Yeena and Siosa. "The vendor Yeena" helps for one, but Nessa and Clarissa are never called vendors at their first use. "Labyrinth" is not explained.
- S1.5, "Worked example": "Orb of Transmutation" is not explained. "See it move": "Granite Flask" is not explained, so the learner cannot say which weak number it repairs.

### Too hard
Nothing.

### Could not test
- The pictures and the clicks of "See it move". I tested the numbers in the engine instead.
- www.poewiki.net answered with a Cloudflare block. I used poedb.tw and the PoB data.
- The drop areas in S1.1 ("The Coast") and the game's refusal in S1.5 were not tried in the game. The refusal rests on the shared modifier group in the PoB data and the game's one-modifier-per-group rule.

## Topic S2: The story, self-found
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S2.1, S2.2, S2.3, S2.4, S2.5, S2.6, S2.7. Case study: none in this topic.
Answers that matched the key: 49 of 49 (each version of questions 1 and 2 counted once).
Note on method: the numbers of S2.1 to S2.4 were run before I opened the keys, but I wrote them into the answers file after. S2.5 to S2.7 were written before their keys.

### Wrong
- S2.6, question 4: step 1 says "Import the level 80 build", but the button of the question copies ssf/ssf-70. With the button, a learner reads cold resistance 79 to 76 and Cold Max Hit 22,042 to 19,593. The level 80 build gives 79 to 72 and 38,883 to 30,103, as the key says first. Repair: give the button ssf/ssf-80.
- S2.6, "See it move", the wand: "A white Convening Wand from her stash, with a few orbs" and "She can craft this part in one hour". Question 3 leans on the same idea ("repair in one evening"). The wand of ssf-80 has "Minions deal 62% increased Damage". Engine odds with Orb of Alteration on a Convening Wand of item level 77: 192 orbs on average for that tier (55-69%), and about 109 for that tier or better. S2.7 also calls a Convening Wand "a craft for maps. Drops alone do not pay for it" (288 orbs, for the gem level line). Repair: say about 100 Orbs of Alteration or more, collected during the story. Remove "a few orbs" and "one hour".

### Unclear
- S2.6, "The idea", "See it move" and question 3: "weapon swap" (the second weapon set) is never explained. The word button "Swap" says something else: one thing leaves the build and another comes in. Repair: one sentence that says what the weapon swap is and that gems there get experience.
- S2.5, "The idea", "Worked example" and question 4: "mastery" is not explained by S0, S1, S2 or a word button. Repair: one sentence, or a word button.
- S2.4, "Worked example" ("Why the guide takes...") and S2.5, question 4 ("The build guide calls..."): the screens never say which guide this is. S2.4 "The idea" speaks of "A build guide" in general only.
- S2.2, "The idea" and question 3: no screen or word button says what an Orb of Alteration or an Orb of Transmutation does to an item. This is the first craft. S1.1 uses the names without saying it either.
- S2.7, question 3, step 2: "Think what the vendor gives for rare items that do not match." No screen teaches this, so a new learner cannot answer the step. Repair: say it in the step or in "The idea".
- S2.6, question 3: "She is level 60, and still uses Absolution", but the steps change the level 95 build of the lesson (Animate Weapon of Ranged Arms, limit and wand of level 95). No step says which build to use.

### Too hard
Nothing.

### Could not test
- The Craft of Exile pages of S2.2, S2.6 and S2.7 (calculator and emulator need a browser). I used the engine for the odds and item levels: 54, 92, 62, 108, 50, 232, 244 and 288 orbs, wand line from item level 60, helmet "+2" from 75. All agree with the screens.
- www.poewiki.net is blocked here. I used poedb for the 3.30 notes, the vendor prices, the ring recipe, the bench costs and the helmet requirements. All agree with the screens.

## Topic S3: First maps and the skill swap
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S3.1 to S3.7, both versions of each checked question. Case study: SC1.
Answers that matched the key: 34 of 36 page-checked answers (S3.2 question 1, both versions, differ: see the first fault). Written answers: 20 of 21 agree (S3.1 question 4 half: I did not see that the count box is honest after a bad fight).
### Wrong
- S3.2, question 1, both versions (and the diagram, the worked example, question 3; S3.3 worked example; SC1 question 2), : "Read Poison DPS there." PoB's row "Poison DPS" under "Minion:" is ONE poison. Engine: ssf/ssf-95 row 1,164, all poisons 8,937; ssf/ssf-92 row 1,228, all poisons 6,295. The key asks for 8,937 and 6,295, so a learner who follows the steps is marked wrong. (I first typed the engine's sum of all poisons, not the row.) The repository working tree already holds uncommitted edits of S3.2, S3.3 and SC1 that say this and change the steps. They are not mine. I did not test the new text. Keep those edits, and rebuild the pages.
- S3.1, question 3: the button and the line "This question uses its own build. Import it first." give ssf/ssf-70. That build has no Animate Weapon of Ranged Arms (no group holds it, checked in builds/ssf/ssf-70.xml). Step 1 "Set the Level of Animate Weapon of Ranged Arms to 11" cannot be done, so the learner is stuck. The key's numbers come from ssf/ssf-80 (engine: level 11 = 141,142; level 16 without Chance to Poison = 173,400). Cause: shared/lesson.js takes the question's code from its first run, and the first run of content/S3.1.json question 3 ("s") is ssf-70. The working tree still has this. Repair: list a run of builds/ssf/ssf-80.xml first.
- S3.6, question 3, step 2: "Click “Manage...”, and make an item set with only Leer Cast." To put Leer Cast into the new set, she must make that set the current one. No step says to go back to the Default set. PoB then shows her wearing only Leer Cast. Engine, with the new set left current: one weapon 23,651 (key: 29,107), guardian life 47,234 (key: 65,303), Effective Hit Pool 8,766 (normal 95,162). Repair: say how to fill the set, then "Choose the Default item set again at the top of the Items tab."
- S3.3, question 3: step 2 sets Minion Damage to Level 20, Quality 20. The Chance to Poison that it replaces has Level 17, Quality 0, as do her other supports. The key says "Minion Damage is a little better today: 26,717 against 26,214". At equal gems (17/0) Minion Damage gives 25,649, which is less than 26,214. Chance to Poison at 20/20 gives 29,278. So the learner learns a false result. Repair: in step 2 use the level and quality of the old gem, and change the key: Chance to Poison wins on damage, life and chance.
- S3.4, worked example: "Vile Toxins off ... 6.2% less ... The last link holds the smallest part." This is with "# of Poison on enemy" empty. The lesson says to set the enemy first, and that the empty box is false. With 8 in the box: six links 31,430 for one weapon (565,737 all), Vile Toxins off 23,474 = 25.3% less. That is not the smallest part: Pierce off is 27,550 = 12.3% less. Repair: give the worked example with 8 poisons (then name Pierce as the smallest), or say plainly that 6.2% is the number before the enemy is set.
- S3.6, question 4 (small): the steps (level 92 build, gem at level 13) show guardian life 30,272. The key says "with 15 levels in all it has 28,048 life". 28,048 is the guardian with only Leer Cast, which the steps do not set. A marker with the key may call the learner's number wrong. Repair: put 30,272 in the key, or name the item set.
### Unclear
- S3.4, question 3: "Orbs of Fusing". No screen of S0 to S3 and no word button says what this orb does (it changes the links). The learner must choose a plan for these orbs.
- S3.7, question 3: "Ritual" is one of the three choices. Nothing says what Ritual content is or what it gives, so the learner cannot weigh it against Abyss and Essence.
- S3.5, question 2, version 1: "It lets her Offering work on her too." No screen of S0 to S3 and no word button says what an Offering is. The steps still give the right number.
### Too hard
Nothing.
### Could not test
- The pictures, the diagrams as drawn, and clicks in the PoB window. Changes were made in the engine. The claim about item sets rests on the PoB source (ItemSetListControl: "New" does not make the set current) and the engine.
- What happens in the game: the Pierce and pack claims, the Lingering Blades, the life of helpers in a fight.
- The Claude marking of the written answers.

## Topic S4: SSF craft projects, cheapest first
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S4.1 to S4.8, both versions of each question. Case study: SC2 (8 questions, 2 written).
Answers that matched the key: 66 of 66.

### Wrong
- SC2, question 4, step 3: the screen says "Tree tab: click the jewel socket with Brood Solace, and set it to None." The Tree tab has no "None". PoB source (PassiveTreeView.lua): a left click on a taken socket takes the point out, and a right click opens the Items tab. Engine test of the left click: points 120 to 107, one weapon 104,061 to 78,065. A second click (step 4, "Put the jewel back") gives 108 points and still 78,065, so the cluster points stay lost. Repair: "Items tab: find the socket with Brood Solace, and set it to None." Step 4 then works as "choose Brood Solace again".
- S4.8, question 3, step 2: the screen says "Open the emulator with the same flask. Use Orbs of Alteration until the line comes." The link opens a white Granite Flask, and "Orb of Alteration" is struck out there (checked in a browser). A cold learner is stuck. Repair: add "Click 'Orb of Transmutation', and then click the flask." before the Alterations.

### Unclear
- SC2, written 1: "Use the four steps of a craft project." No S4 screen and no earlier learner screen lists the four steps. S2.2, question 5 also says "your four steps" without a list. The list is in docs/SSF.md, and in the S2.2 marking key. A learner can take it for the four steps of the helmet diagram of S4.1 (none, Alteration, Regal, bench). Repair: name them on the screen: emulator, calculator, count of materials, wear it in PoB and choose.
- S4.8, idea and questions 1 and 2: "Tick “Active”". PoB shows no word "Active" at a flask. There is only a box left of the flask slot, with the hint "Activate this flask." (ItemSlotControl.lua: the box has no label). Repair: "Tick the box left of the slot."
- S4.1, question 4: "Chaos Orb". No earlier SSF screen and no word button says what it does. The question needs it (it gives a rare item all new modifiers). Repair: one sentence on the screen.
- S4.2, "See it move" and question 4: "Desecrate" and "Bone Offering". No screen up to here says what either one does, but the question asks why the trigger is worth the bench line. S4.3 explains Bone Offering only later. Repair: "Desecrate makes corpses. Bone Offering uses one and gives her block for some seconds."

### Too hard
- S4.1, question 3, step 2 (and S4.2, question 5, step 1): craft by hand until the prefix comes and count. The average is 264 clicks (Bone Helmet) and 327 clicks (Bone Spirit Shield) by the calculator, and a run can be far longer. Repair: let the learner stop after about 30 clicks and use the average.

### Could not test
- The PoB window: clicks were checked in the engine and in PoB's source, not by hand in the program.
- poewiki.net answered 403 (Cloudflare) today. So the rotation of the trigger (one spell for each use, or all) and the Harvest cost in the S4.5 marking key are not checked against the wiki.
- Craft of Exile: the calculator links of S4 were opened. Their numbers are within the 15% that the page passes. A full craft by hand in the emulator was not done.

## Topic S5: Compare and decide without a price
Status: every fault is repaired (step 29). "Could not test" is open.
Lessons done: S5.1, S5.2, S5.3, S5.4, S5.5, S5.6 (both versions of each question). Case study: SC3.
Answers that matched the key: 47 of 48. The one that differed is S5.4 question 5: the steps only try Windscream with the ring off, so I did not reach the key's answer. Not counted: S5.6 questions 3 and 5 and the two written questions of SC3 are open. I answered them only in short.
All numbers of the keys that I checked come out of the engine. The faults are in steps, in claims and in the set-up behind some numbers.

### Wrong
- S5.4, question 1, step 3 (both versions): "In the Skills tab, click Animate Guardian, and set its item set to Guardian." The Skills tab has no box for an item set. PoB source: the box is in the side bar under Main Skill (Modules/Build.lua, mainSkillMinion, lines 2140 to 2160), and a second one is in the Calcs tab. SkillsTab.lua only loads and saves the value. A learner is stuck, and questions 2 and 3 depend on this step. Repair: "At Main Skill, choose the group of the gloves, and Animate Guardian in the box below. In the list under it, choose Guardian. Then set Main Skill back to Animate Weapon of Ranged Arms." S3.6 (screens, about line 86) has the same wording.
- S5.2 question 2 version 2; S5.5 question 1 (both versions) and question 5: the steps copy three to five items with Ctrl+C in one build, then paste them all in another. The clipboard holds one item. PoB copies only the selected item (ItemListControl.lua, OnSelCopy: Copy(item:BuildRaw())). Each Ctrl+C replaces the one before, so Ctrl+V gives only the last item. The learner also has to import the other build to paste, so the first one is gone. Repair: one item at a time (copy, go to the other build, paste, go back), or give the items another way.
- S5.2 question 3 (key); S5.5 "See it move", "Worked example" and the why of question 3: a new poison jewel is priced at about 81 Orbs of Alteration. That count is for the poison suffix alone. The numbers 471,304 and 29,457 need each jewel to keep its old lines too: 28 life, and on Dull Gaze also "16 to 22 additional Chaos Damage". Dull Gaze has two prefixes, so Alteration cannot make that jewel at all. With three jewels that have only the poison line, all weapons deal 450,622, not 471,304 (one weapon 28,164, not 29,457). Life falls from 6,770 to 6,515. So "the third one brings them to 471,304" is false: two new jewels give 459,095, and the third takes damage away. The key says she gives up only the taunt line. Repair: use the numbers of jewels without the old lines and say what leaves, or count only Cold Gaze and Still Gaze and name the lost life.
- S5.5 question 1 version 1 and question 2 version 1: Honour Turn takes the place of Hollow Band. Hollow Band is an Unset Ring, and its socket holds Despair (ssf-92, Skills, slot Ring 1). The Amethyst Ring has no socket, so in the game she loses her curse. PoB keeps the gem. With Despair off, one weapon is 18,168, not 25,954 (all weapons 290,684, not 415,263). The why texts name only Dexterity as the cost. Repair: say that Despair needs a new socket, or take another ring.
- S5.3 "See it move" step 2 and "Worked example" (level 80): 615,801 needs a Faster Attacks of level 20 and quality 20. Her body armour gems are level 15, quality 0. With the new gem at 15 and 0, all weapons deal 564,678. The text even says "her own gem had Level 15" and does not name the level of the new one. Repair: use 564,678, or say the level and quality.
- S5.2 question 3 (key): "Minion Damage can take the place of the gem Chance to Poison. All weapons then deal 591,027." This needs a Minion Damage of level 20 and quality 20. The gem that leaves is level 17, quality 0. At 17 and 0 the number is 567,351.
- S5.1 question 3 step 1, S5.5 question 2 version 1 step 4 and question 5 step 2: they name a red line "Dexterity Required". In PoB the side bar row has a green label and a white number (BuildDisplayStats.lua line 136: colour DEXTERITY, which is RANGER green, and no warning colour). The red thing is the "Warnings" count. Repair: "the row Dexterity Required". Outside this topic, the same words are in content 2.1 and S4.5, and "red lines" in 1.3 and 9.1.
- S5.1 question 2 and question 5, S5.2 question 2 version 1, S5.5 question 2: "Save the item" after Ctrl+V. For a pasted item the button says "Add to build". PoB shows "Save" only for an item that the build already has (ItemsTab.lua, line 377). S1.1 uses the right name.
- S5.1 question 4 (key): it says four gems need more than 84 Dexterity, and that Faster Attacks needs 111. In the body armour group, which the step opens, Faster Attacks needs 97. The 111 is the other Faster Attacks, in the boots with Shield Charge. So five gems are over 84.

### Unclear
- S5.3 question 3 (key): "one line on the amulet brings it back to 78%". Sun Drop already has "+33% to Lightning Resistance", so it cannot take a second line of that kind. The run behind the key adds exactly that second line. Only a two-element bench line can do it, and it needs a roll of 15 or more (13 gives 76%, 16 gives 78%). Name the line.
- S5.4 question 4: with Leer Cast on her, PoB shows all weapons at 561,664. That is more than with Leer Cast on the guardian (506,015). The steps read only pool and resistances, and the why calls it "a bad swap on her" with no word on damage. PoB seems to count the line twice on her (minion "increased" sum: 290 before, 340 on the guardian, 390 on her). A learner who looks at the damage concludes the opposite of the lesson.
- S5.5 question 5 (key): "All three together give ... a pool of 50,010". With the three items that the steps copy (Static Grip, Twin Coil, Grey Mantle), the pool is 50,988. The key's number is for her own gloves with only the exposure line added. Hit DPS is 434,720 both ways.
- SC3 question 8 (why): "poe.ninja chose the set of the guardian." No screen and no word button that I read says what poe.ninja is.

### Too hard
Nothing.

### Could not test
- The PoB window itself. The steps about buttons, boxes and the clipboard were checked in the PoB source, and the numbers in the engine.
- poewiki.net: curl got a block page today. So I could not check the game rule that a gem stops when its requirement breaks (S5.1 question 4), or how the life cost of The Covenant works with Blood Magic (S5.3 question 4).
- SC3: the ladder shares (one in twenty, 99% Necromancers).
- Pictures and the clickable diagrams.
