# Test report (step 19)

14 test learners, one for each topic, did all 102 lessons and ten case studies from the text of the screens, worked out the answers in the engine, and then compared them with the key. Step 19 changed no lesson.

**Status after step 20 (24/12/2026): closed.** Every line under "Wrong", "Unclear" and "Too hard" has a repair, one commit for each lesson. The lines under "Could not test" need the PoB window, the game or another site. They stand in HANDOFF.md under "Still open". The text below is the report as the test learners wrote it, so it describes the old lessons.

Totals: 109 wrong, 99 unclear, 11 too hard. "Could not test" lists what needs the PoB window or a browser.

## Faults that come back in many topics
Status: all four are repaired (step 20).
1. A step changes the build and does not set it back, so a later question reads other numbers (topics 4, 8, 9, 11, 12, 13, case study 2).
2. A question needs a second build and has no button to copy its code (topics 6 and 7).
3. "What this asks" of version 2 is the text of version 1, or version 2 needs something from an earlier question (topics 4, 9, 13).
4. A fault in the code, not in a lesson: the second written question of case study 2 shows the text "{base.raw.TotalEHP}". packCase in shared/case.js does not fill the written questions. Checked in src/made/cases/C2.json.

## Topic 1: Path of Building
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8. Case study: C1.
Answers that matched the key: 66 of 67. (The one difference is 1.7 question 5. The two open C1 written answers have no single key and are not counted.)
### Wrong
- 1.7, question 5: the steps do not lead to the key. With Node Power on Hit DPS, max depth 5 and the list sorted by Points, the first row at level 70 is not Roiling Tempest. It is "Elemental Mastery: Hits have 15% chance to treat Enemy Monster Elemental Resistance values as inverted", one point, +99,109 (Hit DPS 429,474 when taken, 92 points). Roiling Tempest is the second row, +70,376 (400,741). PoB shows masteries in the report by default. The learner takes the mastery, sees nothing taken away, and fails. Repair: add a step that unticks the mastery box of the report (name it as PoB does), or ask for the strongest keystone or notable.
- 1.7, questions 3 and 4: question 3 says to click Deep Wisdom again to drop it. That keeps the small point on the path, so Total Life stays 909 with 43 points (not 876, 42). Question 4 then says "Total Life stays at 876", and the learner sees 909. Question 2 takes Deep Wisdom and never drops it at all. Repair: say to drop the point on the way too (as question 4 does), or start question 4 with a new import.
- 1.8, question 2, version 2: the two halves of the screen disagree. "What this asks" says to type the new Hit DPS of the guide in the second column, and that your own Hit DPS does not move. The steps use the Configuration tab of your own build and the left side bar. There is no second column. Repair: rewrite "What this asks" for this version.
- 1.8, question 2, version 2: it has the learner type 28 as if it were the true shock, and then says "both need a shock that each one can really cause". For builds/source/guide-uber.xml, the 65 in the box is about right. The course's own formula (L.shock in tools/builds/lib.lua) gives 64.7 (critical lightning hit 2.40 million, Pinnacle threshold 6.35 million). So 28 is the false value here (21,718,800 instead of 27,542,000). The question 5 key then calls 27,542,000 real, so the learner who learned "65 is too high" is told the opposite. 65 is too high only for guide-starter (formula: 38.7). (The level-97 practice build, the same character, stores 53.) Repair: build version 2 on guide-starter, or change its question and text so that it does not claim 28 is true.
- 1.8, question 2, version 1: the steps do not put the guide's shock back to 65. Question 3 then shows guide Hit DPS 4,143,390, but its key says 5,254,290. Repair: add "Type 65 in the right box again".
### Unclear
- 1.1 to 1.8, practice step 3: under "Build Sharing" the first thing is the box and button that make your own code. The import box is lower, under "To import a build, enter URL or code here:" (read in ImportTab.lua). Name that line.
- 1.4 worked example and 1.6 question 4: the parts do not add up to the whole. 4,352 + 11,792 = 16,144, not 16,174. Four times 585 plus 6,340, divided by five, is 1,736, not 1,739. Step 3 of 1.6 question 4 makes the learner find this and the screen says nothing. Say "almost" on the screen (the key does).
- 1.6, question 2, version 2 (and 1.4): the lessons teach only "one pulse in five". The level-70 gem, plain Lightning Tendrils, makes every third pulse the Stronger one (33,554, 54,498, average 40,536). Only the text after the answer says so. The names "Lightning Tendrils of Eccentricity" and "Lightning Tendrils" are never told apart.
- 1.6, question 3: "Look at damage and at defence" leads to "Weapon 2 is worth more for defence" (Effective Hit Pool 2,084 against 2,312). The key says this gap is not real in the game. Nothing on the screen lets the learner know. The damage gap is also very small (13,393 against 13,468). Repair: drop defence from the question, or say that PoB handles the dual wield block this way.
- 1.8, questions 3 and 4: the steps start "In the Compare tab" and never say to load guide-starter there. After question 2 version 2, or question 1 version 2, the learner has guide-uber loaded.
- 1.8, question 5: the side bar Effective Hit Pool of this build is "inf" (engine: infinite). The lesson never says what that means.
- 1.3, 1.5, C1: words used before any lesson in the topic explains them: "curse" (1.3, ring text), "channel" (1.5), "mastery" (1.5). 1.6 question 5 asks about "Ignite" with no words on what an ignite is.
- C1, question 11: the right choice can be read straight from step 1. The two notables quoted say "Chain" and "Projectiles", and one choice is "Chains and projectiles".
- C1, question 10: "Do not judge by Ignite DPS alone" rules out "sell it", and step 3 unticks Frenzy Charges, which points at "cause of a tick".
### Too hard
- 1.5 question 3 and 1.8 question 4: the learner must judge whether a shock of 50 or a chill of 40 can happen. No lesson teaches that the size of the effect depends on the size of the hit against the enemy's life. 1.8 question 4 gives one half line about it ("think of the size of one hit"), and 1.5 gives none. Repair: two sentences in the 1.5 idea or worked example.
### Could not test
- Anything that needs the window: tooltips on items and gems, box and button places, red lines and brackets on the side bar, breakdown pop-ups, node colours, the search ring. Compare tab, power report and import labels were read in PoB's source only.
- "See it move" pictures: not clicked. Most of their level-92 numbers and claims agree with engine runs.
- C1 written answers: only checked that other skills give an Ignite DPS in this gear (for example Ethereal Knives 1,843,630). Ladder shares in C1 could not be checked.
- All other numbers of the questions, and the practice build values, came out in the engine as the screen and key say.

## Topic 2: Character and skill
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6. Case study: C2.
Answers that matched the key: 50 of 50 (24 lesson numbers, 8 case numbers, 18 open answers matched in substance). Some keys match PoB but are wrong about the game (below). The "See it move" start values and worked example numbers I ran also matched.

### Wrong
- C2, written question 2 (results screen): the learner sees the raw text "{base.raw.TotalEHP}" in place of the number. `src/made/cases/C2.json` still holds it, `shared/case.js` passes `written: c.written` without filling it, and `src/Case.tsx` prints `w.ask` as it is. Repair: fill `ask` and `about` of the written questions in packCase.
- C2, question 6: the steps take out the jewel Brutal Restraint and never put it back. Questions 7 and 8 use the same build. With the jewel out, Effective Hit Pool is 1,251 and Phys Max Hit 601, not 130,303 and 10,743. Repair: add the step "Put the jewel back."
- 2.1, question 4 (question and key): in level-70, Wrath, Arctic Armour, Tempest Shield and Flesh and Stone sit in the Gloves. In the game, gloves that come off take all four gems with them. So more than three gems stop, and the key's 320,077 and 28,946 are not the real numbers. Repair: lower Dexterity another way (for example change the line "+30 to Dexterity"), or say that the gems in the gloves are left out of the question.
- 2.2, question 3 (question and key): Lightning Tendrils sits in the Body Armour. In the game, without the body armour she has no main skill. The key says Hit DPS "falls to 310,050". Repair: compare two items that hold no gems, or say that PoB keeps the gems and the game does not.
- 2.5, question 2, version 1: the level-36 Helmet holds the four golems, with the Lightning Golem among them. In the game, the golems go with the helmet, so Mana Regen is not the 50.8 that PoB shows, and the cost is not the 55.8 of the key. Lesson 2.5 question 4 teaches that the golem pays for this skill. Repair: use another slot, or say this on the screen.
- 2.3, question 3: "She can raise the gem to level 2, or gain character level 2." She cannot do the first without the second: Lightning Tendrils level 2 needs character level 2 (PoB gem data). The key knows this ("the gem needs it"), but the screen asks it as a free choice. Repair: compare two things that are both possible, or ask only what each level moves.
- 2.6, the idea, "See it move", question 3 guide: Tempest Shield and Arctic Armour are called auras. Their gem tags in PoB have no Aura (Tempest Shield: Spell, Lightning, Chaining. Arctic Armour: Spell, Duration, Cold). The lesson's own meaning of aura helps the learner believe it. Repair: say "skills that reserve mana", and change the guide to "The gem that I switch off first is…".
- 2.6, question 5: "Unreserved Mana -86... This build cannot use its main skill in the game." The game does not let her switch on an aura that she has no mana for. One aura stays off, and the skill then has mana. Repair: "PoB shows a build that the game does not allow. Which aura cannot be on?"
- 2.2, the idea: "Damage takes her energy shield first and then her life." Chaos damage goes past energy shield to life (C2 shows it: the flask that stops this moves Chaos Max Hit from 194 to 19,561). Repair: "Most damage… Chaos damage goes straight to life."

### Unclear
- 2.5, question 4: the gem text says "Golems grant 11.2 Mana Regenerated per second", but Mana Regen falls by 36.2 (58.2 to 22.0). Nothing on the screen says why. Say that her tree and her regeneration bonuses make the golem's number larger.
- 2.4, the idea and worked example: "the two gems still deal almost the same damage" / "The total hardly moves." In question 2, version 2 (level 36) it moves from 16,174 to 14,026, which is 13% lower. Add "at level 70".
- 2.2, question 3: without the Belt, Strength is 144 and 155 is needed, so a gem stops (lesson 2.1 teaches this). The screen and the key do not mention it, and it can change which loss is worse.
- 2.1, worked example and question 5: no screen says that only the highest requirement counts, not the sum. "Her gems and items need 155" reads like a sum, and the learner needs this rule to answer "why is Dexterity thinnest".
- C2: "jewel", "Frenzy Charges", "Convergence" and "Crit Multiplier" are used, and no lesson of topics 0 to 2 has "jewel", "Frenzy" or "Crit Multiplier" in its text. "channel" (2.3) has no entry in any Terms list I searched.

### Too hard
- 2.1, question 5: "why" needs two things no lesson of this topic taught: Evasion armour asks for Dexterity, and a Shadow starts with other attributes than a Witch. The steps only say "Look at the armour". Add one line in the idea about armour kinds and attributes.

### Could not test
- Everything that needs the PoB window: Copy build code and import, box and row names in Calcs (Attributes, "Dex. Required", "Base from Gear", "Inc. from Tree", "Skill Hit Damage", "Set Socket Group", "Skill Part"), pointer tooltips on the tree, the unique item search and Ctrl+click (I equipped Astramentis in the engine).
- 2.2 question 4: I did not read the 91% in Calcs. It agrees with 92 becoming 176.
- C2 question 6: I did not read the keystone's new name on the tree. The engine gave energy shield 0 with the jewel out.
- The app itself and the marking of written answers. The finding on the raw "{base.raw.TotalEHP}" comes from reading the code and the made file, not from a browser.
- The game rules in "Wrong" (gems leave with an item, an aura cannot be switched on without mana, chaos and energy shield) come from my knowledge of the game. The engine does not check them. PoB itself keeps the gems of an item that is taken off, which the runs show.

## Topic 3: Damage
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11, 3.12. Case study: C3.
Answers that matched the key: 91 of 92 (56 of 56 number and choice answers, both versions; 35 of 36 open answers; the one difference is 3.12 question 4).
Note on method: the engine numbers for the lessons were run before the keys were opened. The C3 runs and the answers file were made after.

### Wrong
- 3.12, worked example and screen 1: the chain leaves out the Stronger Pulse. The listed links give 1,803.8 x 8.26 x 4.99 x 1.98 x (1 - 0.897 + 0.897 x 7.04) = about 947,000 for the average hit, but the text says "That makes 1,148,850". The same gap (about 21%) is in the level 92 practice build (about 445,000 against 539,064). A learner who multiplies the tiles cannot get the result. Repair: add the Stronger Pulse as a link, or say that the listed links make one normal pulse and the Stronger Pulse adds the rest.
- 3.12, question 4: Arcane Surge changes three links, not "one link, or two". Without it: "increased" 7.22 -> 7.07, "more" x 3.59 -> x 2.66, speed 10.35 -> 9.31. The key names only "more" and speed. A learner who reads "Total Increased" sees it move. Repair: say "one link or more" and add "increased" to the key.
- 3.7, question 5, step 1 and "What this asks": the side bar of the Penance Brand build has no row "Total DoT DPS". It shows "Ignite DPS 717,796.8" and "Total DPS inc. Ignite". Repair: say "Ignite DPS".
- 3.11, question 5, step 1: the side bar of the Righteous Fire build has no row "Total DoT DPS". The row is "DoT DPS 269,513.7" (3.2 question 5 has it right). Repair: say "DoT DPS".
- 3.5 to 3.12, practice build step 5: the screen says "Hit DPS: 5,578,230.0" and the step says to check that PoB shows it. PoB shows 5,578,231.5. The number is rounded to six figures and then printed with ".0". Repair: print it with no decimal and say "about", or keep full precision.
- 3.2, question 3, step 3: two ringed points touch her path and both say "12% increased Spell Damage". One is "Shield Spell Damage" ("while holding a Shield") and gives nothing: Hit DPS stays 16,174.3. The other gives 16,873.6. A learner who clicks the shield point concludes the wrong way round. Repair: name the point "Spell Damage", not the shield one.
- 3.12, question 2 ("One gem level raises only the base damage") and screen 2 ("Only the base damage moves"): as a general rule this is false, and 3.1 says the opposite ("A higher gem level raises both numbers: the base damage and the damage effectiveness"). PoB data for Lightning Tendrils: effectiveness 110% at level 8, 180% at 19, 190% at 20 to 22. It is only true for this step, above level 20. The mana cost rises too (93.1 -> 103.5 at question 2). Repair: "At this level, one more gem level raises only the base damage."

### Unclear
- 3.5 to 3.12, screen 2 and several worked examples: "the energy shield build" is a different character from the practice build "level 92" (diagrams start at 12,149,000 Hit DPS, the practice build at 5,578,231). The learner cannot import it, and the practice build also has energy shield (1,961). In 3.9 the diagram says "Five is her maximum", then question 1 on the level 92 build gives 4. Repair: say once "another level 92 character, only in this picture".
- 3.1, question 2, version 2 (shown alone as a warm-up in a later lesson): step 1 says "Stay in the group of the last question". There is no last question there. Repair: say "Click the Skills tab. Click the group with Lightning Tendrils."
- 3.1, question 4: question 3 ends with Ring 1 set to None, and question 4 step 1 says to hold the pointer over Ring 1. Nothing puts it back. Repair: add "Import the build of this lesson again" to question 4.
- 3.7, question 3: the guide line "On my enemy I may tick …, because … causes it" expects a tick, but the right answer is that she keeps neither. Repair: "I may (not) tick …, because …".
- 3.3, question 2, step 3: "the ringed point one step from her path" matches more than one point (Fire Walker and Frost Walker also have a cast speed line). The name "Cast Speed" is only in the question, not in the step.
- 3.4, question 4: the text says Weapon 1 has "135% increased Critical Strike Chance"; the item line says "Spell Critical Strike Chance".

### Too hard
- 3.7, question 4: "why only then" needs the rule that only the strongest chill on the enemy counts (Arctic Armour already gives one). No lesson teaches it. The key passes an answer without it, but the learner cannot know that. Repair: add one sentence to the lesson.

### Could not test
- Everything that needs the PoB window: tooltips on gems and items, breakdown boxes (3.3 question 1, 3.6 and 3.7 "Effective DPS Mod" box), Calcs box and row names, search rings on the tree, the unique item list, "Craft item..." (3.10), the Configuration search box and whether "Have you Hit Recently?" shows (3.10 question 4). For 3.3 question 1 I worked out the multiplier as Cast Rate divided by 5. For 3.10 question 3 I equipped a Silver Flask from text.
- The diagrams were not clicked. I checked the 3.9 and 3.12 states in the engine, not all the others. The 3.5 worked example pulse numbers were not run.

## Topic 4: Skill gems and supports
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10, 4.11, 4.12. Case study: C4.
Answers that matched the key: 56 of 56 (all number and choice answers). The written keys also agree with the engine numbers. The problems are in the screen texts and steps.

### Wrong
- 4.5, question 2 version 1, step 4: "Untick the gem" stays. PoB keeps the box unticked when the gem name is changed (read in SkillsTab.lua). Question 3 then puts Concentrated Effect into an unticked socket, so the learner reads 4,557,720 (empty) and not 6,473,380. Question 4 has the same trap. Repair: add "Tick the box again and put Added Lightning Damage back".
- 4.8, question 5, steps 2 and 3: step 2 unticks Faster Casting, step 3 puts Controlled Destruction in that socket, still unticked. The learner reads 476,127 and 100% crit, not 238,047 and 20.2%. Repair: add "tick the box" to step 3.
- 4.10, question 2 version 1: the steps leave Marylene's Fallacy on and Increased Critical Damage unticked. Questions 3 and 4 use the original build. Hit DPS is then 4,590,270 and not 5,578,230. Repair: add a step that imports the build again.
- 4.1, question 1 version 1 (question, hint, why): "The gem says Cost: 2 Mana". The tooltip in PoB says "Cost: 3 Mana" (the gem is level 6 plus 2 from the weapons, so level 8). The answer 5 is right. Repair: take the number from the tooltip of the build (3).
- 4.4, worked example, last lines: "Added damage does not fall with the gem level." It does. Effectiveness of Added Damage is 190% at level 20 and 180% at level 19, so the added damage in each hit falls by about 5%. Repair: "Added damage falls only a little, because damage effectiveness falls from 190% to 180%."
- 4.3, worked example (and the steps of question 5): the reason given is "Arc has only 731 base damage, Lightning Tendrils has 1,046". This is not the cause. Per 100% effectiveness Arc has more base (731 / 1.2 = 609) than the level 70 skill (1,046 / 1.9 = 550), and about the same as the level 92 skill (1,192 / 1.9 = 627), yet Arc loses more. The cause (as the question 5 key says) is that other sources add damage in the Tendrils builds (33 to 666 in level 70, 32 to 612 in level 92) and none in the Arc build. The question and its steps point only to base damage, so the learner cannot find the key's reason. Repair: name the added damage from other sources in the example, and add a step in question 5 that shows it.
- 4.11, question 2 version 2: "Hit DPS does not move here." It moves: 597,927 to 625,608, because Faster Casting quality gives cast speed. The "why" text says it rises. Repair: "Hit DPS moves too. Type the mana cost."
- 4.6, question 1 version 2: "Choose one support gem", but the right choice is Ethereal Knives, which is the skill gem. No green support gem is in the group. Repair: "Choose one gem."
- 4.7, question 1 version 2: the question asks which gem lowers the damage she takes, but "What this asks" says "Choose the gem whose text names mana regeneration. The other gems change only the cost." This is the text of version 1. Repair: write its own text.
- 4.10, question 2 version 2: "Type Hit DPS after both changes. Then compare the loss with the loss before the new item." This version has one change and no item. Repair: write its own text.
- 4.8, question 1 version 2: "What this asks: Choose the line that is on the gem Elemental Focus or Controlled Destruction. Only one line is really there." Two choices are on those gems: "cannot inflict Elemental Ailments" (Elemental Focus) and "less Critical Strike Chance" (Controlled Destruction). Repair: "Choose the line on Controlled Destruction."
- 4.12, question 1 version 2 (question and why): "Choose the only gem that can support the skill." Brutality also can: its text is "Supports any skill that deals damage". The why says the others need physical damage, a projectile or channelling, but Brutality needs none of these. It only removes the damage. Repair: ask for "the only gem that helps", or change the choice.
- 4.2, diagram, Freezing Pulse: "has the best critical strike chance on the gem: 7.5%". Ice Nova, in the same diagram, also has 7.5%. Repair: "Freezing Pulse and Ice Nova have the best: 7.5%."

### Unclear
- 4.3 question 3 swaps Added Lightning Damage for Faster Casting and never puts it back. Question 5 then says to untick Added Lightning Damage in the level 92 build. Add "import again".
- 4.2 question 2 leaves Lightning Tendrils in the build; question 3 starts "With Arc". 4.12 question 3 leaves Spell Echo in the socket of Inspiration; question 4 then tests in another socket. Add a restore step to both.
- 4.1: "At gem level 6" and "Set the gem to level 20", but the tooltip shows "Level: 8" and "Level: 22". Added levels are taught only in 4.4. One line in 4.1 would help.
- 4.10 question 4: the question speaks of two gems with "more" damage, but the steps untick Added Lightning Damage and Increased Critical Damage. Neither gives "more" damage.
- 4.10 question 5: the test removes Arcane Surge to add Faster Casting. Hits per second rise (4.42 to 5.03) and the loss comes mostly from Arcane Surge, so the test does not show that a second speed gem is weak. The key says "the second build is best", which can mean the build with both gems; write "the build with Spell Echo only".
- 4.11 question 5, step 2: "Import the Ethereal Knives build of lesson 4.5". The practice build of 4.5 is level 92, not Ethereal Knives. Point to the build in 4.12, or give a copy button.
- 4.4 question 5: speaks of "the Righteous Fire build", but no step gives that build. The learner can only reason from the poedb page.
- 4.4 ("Vaal Orb") and 4.11 ("corrupts the gem"): "corrupted" and "Vaal Orb" are not explained, and I found neither word in topics 0 to 3.

### Too hard
None.

### Could not test
- Screen actions in PoB: import box, hover and Alt quality line (4.6 question 4), item colour boxes, the Uniques list and "Add to build", the Imbued Support box and its x.
- The unticked-box problem is from reading the PoB code, not from clicking.
- Trade prices (4.4 question 3), poedb pages, and game facts that PoB does not hold (Soul Core, white sockets, price or drop of gems).
- The course diagrams in a browser. Their start values and key claims I ran in the engine.

Checked in the engine: every number and choice question in all versions, the written question tests, all "See it move" and worked example numbers, gem tooltips, and the C4 questions.

## Topic 5: Staying alive
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9. Case study: C5.
Answers that matched the key: 43 of 44. (Numbers and choices only. Written answers were compared by hand; their numbers agree with the engine. The one miss is 5.5 question 2, version 1.)

### Wrong
- 5.5, question 2, version 1: the step "take 'Shield Spell Damage and Spell Block' behind it" cannot be done. Neither "Shield Spell Block" point (27323, 43061) links to any "Shield Spell Damage and Spell Block" point (19008, 11689). Those two are far across the tree, behind "Shield Spell Damage". The key uses 27323 + 19008 = 130,226. A learner who takes only what is behind "Shield Spell Block" has 125,448. One who searches and takes the other point (11689) has 135,310. Repair: name the real points and their place, or ask for one "Shield Spell Block" point only, as version 2 does.
- 5.8, question 1, version 2: after Discipline is off, free life is 1,706 = Total Life. PoB shows "Unreserved Life" only when it is below Total Life, so the line in step 2 is not there. Repair: say "the line goes away; then all of her life is free".
- 5.8, question 2, version 1, step 3: the same. "Read Unreserved Life" after Arrogance is off, but the line is gone (free 1,706 of 1,706).
- 5.6, question 4, step 2: "Read Life Regen" after Zealot's Oath. Life regeneration is 0 and PoB hides the line at 0. Repair: "Life Regen is gone. Read ES Regen." (Both line rules are from PoB's side bar code, not seen on screen.)
- 5.2, question 2, version 2: "What this asks: Type the new number for fire", but the question and the box ask for Phys Max Hit (6,346). Repair: "for physical".
- 5.2, question 2, version 2, step 2: "Read ... Fire Max Hit". With stationary 0, fire, cold and lightning are all 32,525, so PoB shows "Elemental Max Hit" and no "Fire Max Hit" line. Version 1 says this correctly.
- 5.1, See it move, "40 less": "The maximum hit falls again, but less than before." It falls more. 30 less: 40,656 to 33,481 (7,175). 40 less: 33,481 to 25,872 (7,609). Only the loss for each point is smaller. Repair: "each point costs less than before".
- 5.2, See it move, Arctic Armour "Off": "Without it, all numbers are near each other." They are physical 5,944, fire 30,466, cold 30,466, chaos 3,110. Repair: say that fire and cold are equal.
- 5.3, See it move, "Very Unlucky": "What is left does not need luck." A chance still counts after four rolls: 60% to block a spell is then still about 13%. Level 70: the pool is 21,773 with Very Unlucky. Repair: "Very little of what is left needs luck".
- 5.4, The idea: "Life, less damage taken and a chance to block help against the large hit." This disagrees with 5.3 and 5.5: block raises no maximum hit and does not help against one hit that is not blocked. Repair: take out "a chance to block".
- 5.6, The idea: "A flask fills life at once." False for the game: a life flask gives its life over some seconds; only some modifiers make all or part of it instant (the flask on the level 92 build: "50% of Recovery applied Instantly"). Repair: "A flask fills life fast, and it needs charges."

### Unclear
- 5.7, question 4, step 2: the pointer text of "Poacher's Mark" is only "Sets the level of Poacher's Mark to apply to the player." It says nothing about what the curse does, and no lesson says it. The learner cannot answer from the step. Repair: give one line of the gem text in the question.
- 5.7, worked example: it does not name the build or the curse level. The numbers are for level 92 with level 10 curses; the picture above uses the Arc build.
- 5.2, worked example: "Cold and lightning are near fire." They are 56,080 and fire is 70,100.
- 5.3, question 3: the loss without Weapon 2 is read as the worth of block, but the shield also gives 137 life and 39% cold resistance (cold maximum hit 56,080 to 45,473).
- 5.9, question 1, version 1: only one choice gives a reason ("No limit: she cannot take chaos damage"), and the idea says the keystone stops all chaos damage. It can be picked without PoB.
- C5, question 1: the head of the case and import step 4 already say "DoT DPS", so the choice gives nothing to find out.

### Too hard
- 5.4, question 3: "Fortified" is not explained in this topic or an earlier one, and it is not in GLOSSARY.md. Step 3 asks the learner to find a source of it in gems and items, and they do not know what a source looks like. Repair: one line in the idea (what it does, what gives it).

### Could not test
- Pointer texts, finding boxes and lines on the real screen, Ctrl+Z, the import of codes, and the look of the pictures. Side bar line rules and box labels were read in PoB's source.
All numbers of the questions, the worked examples, most picture states and all of C5 were run in the engine.

## Topic 6: Tree, ascendancy and jewels
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8, 6.9. Case study: C6.
Answers that matched the key: 44 of 44 (every number and choice). Problems in written keys and texts are below.

### Wrong
- 6.3, question 4 (and the number in question 3): "Mastermind of Discord gives only 4.3% here." The notable gives 0% at level 70. The 4.3% is all from the small point before it: Hit DPS with the small point alone is 344,461, and with the notable it is still 344,461. The key of question 4 says this itself ("there only the small point works"), so the screen disagrees with the key. The key also says the 3.4% at level 92 comes from the small point "before" the notable; it is the point behind it (Heart of Destruction's small point, which drops with the notable). Repair: say the pair of points gives 4.3% and the notable gives nothing without exposure; fix "before" in the key.
- 6.8, question 4, key: "She fills all five flask slots, so it gives her nothing." The level 92 build has four flasks. Flask 5 is empty. So The Traitor does give charges. Repair: say she has one empty slot and gets charges there.
- 6.4, See it move: "The right socket". That socket (Socket #3 in PoB) is at the top of the tree, near the Witch start, not on the right. The other two are both on the left side (upper and lower). Repair: "left socket", "lower socket", "top socket", or use #1, #2, #3.
- 6.5, See it move: "Six cluster jewels hang on two Large ones." The build has six cluster jewels in total (2 Large, 3 Medium, 1 Small). Four hang on the Large ones. Repair: "Six cluster jewels: two Large ones, and four that hang on them."
- 6.6, question 1, version 2, "What this asks": "Find a notable that she can see but did not take. It is on one of her Large jewels." This is the text of version 1. Entropy Vessel is a Medium jewel, and she took both of its notables. Repair: "Find the notable that changes no number."
- 6.8, Worked example: "Two jewels with the same name and another number share only the keystone." Brutal Restraint in Socket #1 gives Dexterity 158 with the numbers 6077, 1000 and 3000. Militant Faith gives Strength 204 and Intelligence 265 with 9283, 3000 and 5000. So jewels of one kind also share other changes. Repair: "The number changes what many points become. The name decides the keystone."
- 6.7, The idea: "The jewel is unique, so she can wear only one." Unique does not mean only one: the level 97 build wears two Replica Reckless Defence. The limit is the jewel's own line "Limited to: 1". Repair: name that line.
- 6.3, question 1, version 1, step 1: "read the second number pair at the bottom". PoB shows the point numbers at the top (6.1 says "at the top"). Repair: "at the top".
- 6.8, question 3, key: "the Cobalt Jewel stays" does not count the new keystone. With Militant Faith in Socket #1, Inner Conviction costs 1 point and Hit DPS becomes 5,995,268 (now 5,578,230, and 5,352,908 without the keystone). A learner who takes Militant Faith for this reason is right. Repair: name this in the key, or say in the question that she takes no new point.
- C6, question 1, step 2: "Compare it with Mana Cost." There is no mana cost: the amulet makes skills cost energy shield (Mana Cost 0, ES Cost 45). Repair: "ES Cost".

### Unclear
- Some questions need a second build and the screen gives no code for it: 6.1 q4 (level 70), 6.2 q4 (level 36), 6.2 q5 (Chaos Inoculation build), 6.3 q3 and q4 (level 92), 6.8 q2 (case build 2; level 97). The learner must find an old import. Repair: a copy button for each build, or name the lesson that has it.
- 6.2, question 1, version 2: "Which line of Zealot's Oath is the price?" It has one line, and step 2 says "Read its line". The choices are not its lines. With 1 life the keystone costs her nothing. The right choice is also the only one that is like the keystone text. Repair: ask what the keystone takes, and why that costs nothing here.
- 6.2, See it move: The Agnostic. The text says only that energy shield is gone. Mana Regen on the same screen goes from 123 to -117 (the keystone spends mana to recover life), with no word about it.
- 6.6, Worked example: the 17% for Arcane Adept includes Watcher's Eye, which hangs behind it (Watcher's Eye alone is 7.5%). Neither the example nor See it move says that a jewel is behind it, or which one.
- 6.5, question 2, version 2: "look at the resistances, because the explanation uses them". Taking out Entropy Vessel changes no resistance, and step 2 asks for Energy Shield. Repair: "Energy Shield" in that line.
- 6.7, question 5: step 1 says "Copy the jewel here", then step 2 imports the level 92 build. The question's own code is for level 92, and the app says "This question uses its own build. Import it first". The learner who does that has no jewel to copy.
- 6.2, question 3: "Read ... the mana cost". With Eldritch Battery the side bar shows an ES cost, not a mana cost (read from PoB's numbers, not seen on screen). Say what the learner will see.

### Too hard
- 6.5, question 5: "Which points would she give up to use a Large one?" The learner must find about ten weak points on a full tree by removing groups, and a removed point takes all behind it. The lesson does not show how. The key passes one group of 3 points, so ask for that: "Name one group that she could give up, and its loss."

### Could not test
- The PoB window: tooltips, search light, bright frames, the ascendancy wheel, the circle round a socket, "Edit" on an item, and what the side bar hides. I used engine numbers.
- Ctrl + C and Ctrl + V between builds (I moved the jewels in the engine).
- 6.7 q3 and the trade advice: prices on the trade site.
- What flask charges and golem buffs do in the game.
- The See it move totals of 6.9 (the screen text shows no numbers for each choice), and the app's buttons.

## Topic 7: Level plan
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 7.1, 7.2, 7.3, 7.4. Case study: none.
Answers that matched the key: 26 of 28.
All 16 number and choice answers matched (both versions). The 2 differences are 7.1 Q3 (I chose Oak) and 7.4 Q5 (I gave only part). The values on the four practice build screens came out in the engine.

### Wrong
- 7.3, "Put one line on the map", "Enemy is Hexproof?": the text says "Slower: her curses do nothing". On the level 97 build the line is also more dangerous. Effective Hit Pool falls from 589,627 to 314,250 and the lowest elemental maximum hit from 59,494 to 48,190, both shown on the same screen (Enfeeble no longer works). Repair: say that she is slower and also takes harder hits, because one of her curses protects her.
- 7.2, Q1 version 1, the reason text: "If you forget it, all of your resistances in PoB are too high." This is false. PoB's default is Act 10 (-60%), as version 2 of the same question says, so a forgotten option makes resistances too low for a level 36 character. Repair: "too low".
- 7.2, Q3 (Lunaris or Solaris): the key says Solaris is better for a boss. Its gain in elemental maximum hit holds only "if you haven't been Hit Recently". With "been Hit Recently" ticked on the level 70 build (likely in a boss fight): Lunaris pool 41,765 and fire maximum hit 43,251; Solaris 38,743 and 40,656 (no gain at all). The steps also never set Nearby Enemies to 1 for Solaris, so its physical bonus does not show, and the learner sees Lunaris with the higher pool (40,783 against 39,996). Repair: accept both with a reason about being hit, or add both ticks to the steps and write the key again.
- 7.2, "The two marks of the story", "After Act 5": "The first mark costs her nothing." The same screen shows Effective Hit Pool fall from 2,312 to 2,187 (chaos resistance goes from 30 to 0). Repair: "Her elemental resistances stay at the cap."
- 7.1, worked example: "Only the gem goes to level 6" for the level 1 character. A level 1 character cannot use gem level 6; it needs level 16 (PoB gem data). At level 12, the level in the line above, the highest is 5. Repair: compare at level 16 with gem level 6, or use gem level 5 at level 12.
- 7.3 Q4, 7.4 Q1 version 1, 7.4 Q5: the steps need a build whose code the question does not give. 7.3 Q4 ("Test the line in both builds") gives only the level 70 code, and a first-time learner has not yet had the level 92 code in this lesson. 7.4 Q1 version 1 ("Import both builds") gives only the level 97 code. 7.4 Q5 gives only the level 36 code but also needs level 70 and level 92. (Seen in src/Question.tsx: one Copy button for each question.) Repair: a Copy button for each build that a question needs.

### Unclear
- 7.1 Q4: the question says "no number of this build moves", and step 3 then asks for the numbers in brackets. These do move: each rises by 15 (39/34/57 to 54/49/72). Repair: "no resistance or maximum hit moves".
- 7.2 Q5: step 3 says "Compare the two gains", but the swap in step 2 is a loss (14,026 against 16,174; gem level 10 gives 25,860). The line "Use the level that the gem needs" is not clear, and the key also uses a swap at level 10 (22,795) that no step asks for.
- 7.1 and 7.2: 7.1 says to raise the gem each time, but the course's own level 36 build holds Lightning Tendrils of Eccentricity at level 6, when level 36 allows 11. No text says why.
- 7.2 Q3 and Q4: "Pantheon", "Major God" and "Minor God" are not explained, and no text says how she gets a god. PoB also counts the upgrade lines of each god, which need captured map bosses. The Tukohama life regeneration (Q4) and the elemental lines of Lunaris and Solaris (Q3) are upgrades, so she does not have them at levels 35 to 68, the stage of this lesson.
- 7.3, "Cannot Regen": the text names only mana. On the level 97 build her energy shield regeneration also goes to 0 (from about 1,027).
- 7.3 Q5, key: "she is still far stronger than the level 70 build". Her pool is larger (70,713 against 38,743), but the lowest elemental maximum hit is lower (29,909 against 32,525), and step 3 asks the learner to compare exactly that. Repair: say that she has more damage and pool, but a smaller elemental maximum hit than the level 70 build without map lines.
- 7.3 Q4 and 7.4 see-it-move: "Hex" is never taught. 3.8 teaches Curse and Mark only. Q4 depends on knowing that a Hex and a Mark differ.
- 7.3: "red map" is not explained (Q1 reason text). "Prefix" and "suffix" are used before the crafting topics explain them.
- 7.3, "In your game": "When only one line is bad, use an orb and roll the map again." It is not clear what to do with two bad lines, or why one is a special case.

### Too hard
- 7.1 Q3: the key prefers "Kill all" because a point can be moved later and Oak's life is a fixed amount. Nothing in the lesson teaches this. From the numbers alone a new player picks Oak (930 life against 909).

### Could not test
- Hover texts (Bandit options, gods, map lines) and the text of Summon Stone Golem of Safeguarding.
- The layout in PoB and on the site: the Import/Export window, where the tree list and the boxes are, and the "Clear the box" step.
- In-game facts that PoB does not hold: whether the bandit choice can never be changed, and how a map is rolled again.

## Topic 8: Gear and trade
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 8.1, 8.2, 8.3, 8.4. Case study: C7.
Answers that matched the key: 34 of 35.
(24 of 24 typed numbers and choices, 10 of 11 written answers. Not counted: 8.4 question 5, which needs the trade site, and the two C7 written answers.)

### Wrong
- 8.1, question 3: the steps do not show "level 84". "Edit..." opens the item text, and that text holds "LevelReq: 70". A change of the base type name keeps that line. Engine: after the change Armour is 15,835, energy shield 2,346, pool 129,664 (all as in the key), but the level needed stays 70. The key says Sacred Chainmail needs level 84 (the base data agrees: 84). Repair: add a step "delete the line LevelReq", or change the base in another way.
- 8.3, "See it move": "This is the arc build with an empty first ring" is false. The arc build wears Volt Loop in Ring 1 (life, Dexterity, Lightning Damage, lightning resistance), and each line is added to that ring. The start numbers prove it: Dexterity 142 (112 with an empty Two-Stone Ring), Hit DPS 1,171,340 = the arc build plus 15% cast speed. So some choices give the ring two of the same modifier, which the game does not allow. Repair: empty the ring in the runs, or change the sentence.
- 8.3, worked example: the sum does not work. "The Effective Hit Pool rises by 2.5%... Each 1% of pool gives 5 points, so the weight is 11.4." 2.5 x 5 = 12.5. The 2.5% is against the worn ring (38,743 to 39,718). The 11.4 is against an empty ring (37,777 to 38,658 = 2.27%). The line "check each weight by hand: add the line, read two numbers" then gives another number than PoB. The key of question 3 has the same mix ("2.5% for life... 11.4"). Also, Copper Coil already has "+77 to maximum Life", so a second life line is an item the game cannot make. Repair: do the example on an empty ring.
- 8.3, question 5: step 3 "Or count by hand: 10 points for each 1% of pool" gives the opposite answer. The learner has Twin Coil, which already has 23% chaos resistance (63% in total). Add "+25% to Chaos Resistance" to it: the resistance stops at 75%, the pool rises 4.5% = 45 points. Cast speed gives Hit DPS +7.5% = 75 points. So cast speed still wins. The key says chaos wins (79.6 against 75.4), which is true only on an empty ring. Repair: say "on an empty Two-Stone Ring", or drop step 3.

### Unclear
- 8.1 question 5, 8.2 questions 2 and 5, 8.3 questions 2 and 4, 8.4 question 2: the steps change the build and never change it back, and later questions use the same build. Examples: 8.2 question 2 leaves the Boots off before question 3 reads Gloves and Ring 1. 8.3 question 2 leaves chaos resistance on Copper Coil, then question 3 says "Add each line to Copper Coil in turn". 8.4 question 2 version 1 wears the normal Berek's Respite, then question 4 says to delete the explosion line "in the ring in Ring 2", which is no longer there. 8.1 question 5 removes lines one by one and does not say to put each back. 8.2 question 5 takes items off "one at a time" and does not say to put them back. Repair: a last step "put it back", or "import the code again".
- 8.3 question 5: the screen names no lines to choose from. "Which line wins now?" names only cast speed. The learner does not know which other lines to compare for Ring 2 of the level 92 build. Repair: list the lines.
- 8.4 question 1 (both versions): the Foulborn ring shows "32% increased Lightning Damage" and "Adds 27 to 52 Fire Damage". poedb shows 25 to 30 and (20-25) to (30-50). The ring has a 20% catalyst, which raises these numbers, and catalysts come only in topic 10. A learner can think that "32% increased Lightning Damage" is the Foulborn line (it is a choice). Repair: one sentence about the catalyst, or point to how PoB or the game marks the Foulborn line.
- 8.2 question 3: the key says Ring 1 is easy to replace because "any Doedre's Damning does it for a small price". No lesson text says this. A learner who says "Ring 1 is harder: only this unique gives the second curse" has good reasons. Repair: say on the screen that a unique can be bought again, or take both answers.
- 8.2 question 1 version 1: "Weapon 1" can be chosen with no test, because the idea text says "The weapon carries damage".
- 8.1 question 4: the idea names "item level" but never says that it limits which modifiers an orb can give. Only "What this asks" hints at it.

### Too hard
- 8.1 question 5: the learner must sort "Spell Damage", "+1 to Level", "Cast Speed" and "Critical Strike Chance" into prefixes and suffixes. 8.1 teaches only "Life is a prefix. Attributes and resistances are suffixes" ("See it move" adds spell damage and critical multiplier on an amulet). Nothing covers gem level or cast speed, no term box explains prefix or suffix, and GLOSSARY.md has neither word. Repair: give the rule, or say that "Edit..." shows which box holds each line.

### Could not test
- All PoB clicks and boxes: "Edit...", drag from the unique list, "Trade for these items", "Find best", "Adjust search weights", tooltips, hold-Alt in the game. Engine changes were used for the same effect (the LevelReq point was checked in PoB's item code and in the engine).
- The trade site and poedb (8.1 question 4, 8.3 question 1 step 2, 8.4 questions 1 and 5). Modifier levels and unique lines were checked in PoB's data.
- 8.4 question 5 (a real search) and the two C7 written answers.
- Checked in the engine and right: all practice build numbers, all "See it move" start values, worked examples of 8.1, 8.2, 8.4, all typed answers, all C7 numbers.

## Topic 9: Trade-offs
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7, 9.8. Case study: C8.
Answers that matched the key: 60 of 64.
(The 4 others: 9.1 Q1 v2, a tooltip roll that I guessed 12, engine 13; 9.1 Q3, my own slip; 9.7 Q5 and 9.8 Q5, open questions that I did not finish.) Every typed number in the key came out in the engine.

### Wrong
- 9.3, "Cross a line", choice "Zealotry for Discipline": the screen says "Read unreserved mana". Unreserved mana does not move (201 before and after). The thing that breaks is unreserved LIFE (505 to -9). The swap sheet has no row for either, and its "You must repair" list is empty, so the demo shows that nothing breaks. Repair: use a swap that takes mana below zero (as Zealotry for Flesh and Stone does in the level 92 build: -86), and put unreserved mana or life on the sheet.
- 9.4 Q5, key: "The wand gives more damage and breaks nothing". With Storm Needle the level 70 build has 232 Intelligence and needs 245. She cannot wear it. This changes the right answer: Gloves first. Repair: rewrite the key, and add "read Intelligence" to step 2, or choose another wand.
- 9.4 Q1 v2, Q2 v2, Q4: the level 70 build gets Still Crown, which needs level 73. 9.5 "Four unique items": the level 70 build gets The Tides of Time, which needs level 78. PoB still counts both, and no text says so, in the topic that teaches requirements. Repair: use items that she can wear, or a later build.
- 9.5 demo, Ashes of the Stars: the screen says "Read chaos resistance and Life too". Chaos resistance does not change (-52). The real loss is not named: Dexterity falls to 107, and gems need 111. Life 3,249 to 3,066. Repair: "Read Life and Dexterity".
- 9.5 demo, The Tides of Time: "Read Life and the resistances" leaves out that Strength falls to 144, and gems need 155.
- 9.3 demo, "Take off Ring 2": the screen says "Read the resistances and the attributes". No resistance changes, and no attribute falls under its line (Dexterity 162 to 127, needs 111). What breaks is mana: cost 129, regeneration 115. Repair: "Read the mana cost and the regeneration".
- 9.3 demo, intro: "Each choice looks good or harmless in Hit DPS". Without Inspiration Hit DPS falls 22% (18.2M to 14.3M). Without Ring 2 it falls 10%.
- 9.4 demo, Gloves: the screen says "One line of these Gloves is for damage". The Arc build's own Gloves have the same exposure line, so Hit DPS does not change. The real event is not named: fire resistance 75% to 55%.
- 9.4 demo, Ring 2: "Read chaos resistance and Life". Life does not change (4,543). The thing that breaks is mana: regeneration 106.8 to 87.9, cost 100.5.
- 9.5 Q4: "Shimmeron makes this build weaker". Only the damage falls (14%). The pool rises from 119,698 to 131,736 (the lesson's own Q2 v2 says so). Repair: "gives this build less damage".
- 9.8 Q4, key: it compares "the build without the belt, with her flasks ticked" (119,698, no Amethyst) with Mageblood plus Amethyst (119,674). With every flask ticked, as the question says, and no Mageblood, the pool is 125,082. "Nearly the same" still holds, but the number in the key is for another setup.
- 9.4 Q1 v2: "What this asks: Two rings, line against line". The items are two Helmets.

### Unclear
- 9.7 Q2, Q3, Q4: no step says to start again from a clean build. After Q3 the learner has Fulgent Star out and High Voltage and Doom Cast taken. Q4 then gives other numbers (with only Entropy Eye also out: Hit DPS 19,745,000 before any click), and a click on High Voltage removes it. Add "Import the build again" to Q4. The same small risk in 9.3 (Q2 and Q3 change a gem and a ring and do not change them back) and 9.5 Q3 after Q2 (Ashes stays on).
- 9.3 Q5 step 1: "Copy the ring ... in the Items tab of this build". The card shows the level 70 build, but the ring is in the level 92 build. Write "Import the level 92 build".
- 9.3 Q3: "change its base type to Moonstone Ring" does not say how. I found no Base list for a finished item in PoB's code; with Edit, the learner must also replace the implicit line, or fire resistance does not move. (Not tested in the real window.)
- 9.2 Q3: "Which one belongs in a test for a normal Pinnacle boss?" The key says neither. The question says that one does. Write "Does one of them belong...".
- 9.2 worked example: "Its Full DPS is 376 times as high" does not say which groups are ticked (only Penance Brand). In Q2 the learner ticks Flame Dash too and gets 824,019, which is 430 times.
- C8 question 2: the intro already says "The player spins with Cyclone, and each critical strike casts Forbidden Rite", and the other two choices are not in the Body Armour. The answer is given away. Remove "Cyclone" from the intro.

### Too hard
- 9.7 Q5: find eleven points to remove in a level 92 tree, with little loss. The lesson showed only how to add points after a jewel. No step says that one click also removes all points behind it, or where to start. Repair: name two or three branches to try.
- 9.8 Q5: "Change one or two items" with no item named. The key uses Ashes of the Stars and Death Coil from the level 97 build. A new player has no way to pick. Repair: name these two as items to try.

### Could not test
- All tooltips and windows: hover text, Ctrl + click, copy and paste, "Craft item..." (the Type list should show "Flask: Utility"), the "Leftmost" slider, the Calcs tab "Required" lines, jewel sockets in the Items tab, the tree search box, the red warnings.
- The pictures of the swap sheets and tiles. I read their data and ran the same changes in the engine.
- Whether the course page resets PoB between questions (it cannot reset the learner's own PoB).
- The C8 import code; I loaded builds/cases/08-forbidden-rite.xml.
- The poe.ninja price in 9.8 Q5.

## Topic 10: Craft methods
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 10.1, 10.2, 10.3, 10.4, 10.5, 10.6, 10.7, 10.8. Case study: C9.
Answers that matched the key: 62 of 64.
(Differences: 10.8 question 2 version 1, a course fault, see below. C9 question 1: my own unchecked guess; the key agrees with the tree data.)

Checked in the engine: every number question, every PoB compare step, the "See it move" item changes of 10.4, 10.5, 10.7 and 10.8, the practice build values, C9.
Checked on Craft of Exile in a headless browser: the weights of 10.1 question 1 (40 and 150), totals at item level 68 and 55 (121 and 101), ring generation, Alteration (1 in 352) and Chaos (1 in 106), Aetheric (1 in 32), Harvest (1 in 39 and 1 in 78), Bestiary and Misc lines, the helmet influence lines. All match the keys (68 gives 121, key 122, inside 2%).

### Wrong
- 10.8, question 2, version 1: the steps do not lead to the key. PoB "Corrupt..." REPLACES the implicit modifier of the wand ("(36-40)% increased Spell Damage"). Following the steps gives Hit DPS 5,902,520. The key is 6,230,430 (it keeps the old implicit and adds the new one). That is 5.6% apart, outside 2%, so a learner who does it right is marked wrong. The game does the same (poedb Vaal Orb: "Change the implicit to a special Vaal Implicit"; PoB ItemsTab.lua corruptItem wipes the implicit lines). Repair: run "q" with the base implicit removed, and say on the screen that the old implicit goes.
- 10.8, "See it move", idea and why texts: all values keep the base implicit, so they are too high. With the implicit replaced (from 5,578,230): +1 Level 5,902,520 (+5.8%, not +11.7%); 16% Cast Speed 5,709,500 (+2.4%, not +8%); +28% multiplier 5,523,690 (a LOSS of 1.0%, but the text says "A good line"); 10% penetration 5,694,270 (+2.1%); 16% critical chance 5,284,610 (-5.3%, the text says only that a spell gets nothing). No text says that the old implicit is lost. This is the main risk of a Vaal Orb on a base with a good implicit. Repair: remove the base implicit in each run and teach the replacement in the idea.
- 10.8, question 3 key: "The best result for the wand: Hit DPS rises by 12%... The wand gains more at best" is false. It is +5.8%, which is less than the gem (+7.7%). The choice of the gem stays right, but the reason and the model answer are wrong. Step 1 "Add +1 to Level to the wand as an implicit modifier" also gives two different numbers: "Corrupt..." 5,902,520, "Add Implicit..." 6,230,430.
- 10.7, question 2, version 1: the ring cannot exist. "Twin Coil" already has two suffixes (+35 Dexterity, +23% Chaos Resistance). The steps add two more suffixes (16% Cast Speed, 47% Mana Regeneration Rate), so it has four. 10.2 teaches three at most. No recombinator can make this. Repair: the new lines replace Dexterity and Chaos Resistance (run the numbers again), or add only one line beside them.
- 10.3, question 4, "What this asks": "What happens to a share when the rest of the list shrinks?" The list does not shrink, it grows. Aetheric multiplies caster lines by 10 (the site shows 81900 (8190) for Spell Damage, x10) and the "+1" line is a caster line. The main cause is that its own weight grows 10 times; the attack lines (14,330) shrinking is small beside caster lines going from 31,600 to about 316,000. The key says the weight grows, so the screen hint leads away from the key. Repair: "What happens to a share when one line gets much heavier?"
- 10.6, question 1, both versions, step 1: "Look at the two lists for implicit modifiers." PoB has no such two lists in the item editor (it has drop-down lists only for prefixes and suffixes). The Exarch and Eater lists are inside "Add Implicit...", under "Source". Repair: "click Add Implicit..., set Source to Searing Exarch, then to Eater of Worlds". Read in PoB code (AddImplicitPopup.lua), not clicked.

### Unclear
- 10.1, question 3: "She wants a better wand. Which line do you chase" offers the "+1" line, but her wand (Storm Needle) already has it. So there is nothing to chase there. The steps compare the gain of better Spell Damage (+4.4%) with the loss of a line that she keeps (-9.7%). Repair: ask about a new wand, or which of the two lines matters more.
- 10.3, question 4, step 3: "In the diagram, read how much weight the attack lines have." Step 1 opened Craft of Exile, and I saw no diagram on that page. The lesson's own "See it move" seems to be meant. Say so.
- 10.1, question 4, step 2: "Site: choose a Two-Stone Ring" has no link and no step for how to change the item base. The Two-Stone Ring link comes only in question 5.

### Too hard
- 10.4, question 4: it turns on the Orb of Scouring, and no lesson says what that orb does (the word is only in 10.4). Step 2 asks the learner to "say what an Orb of Scouring does without the line". Repair: add one line: "An Orb of Scouring removes all modifiers."

### Could not test
- Clicks and looks inside the PoB window: the "Add modifier..." and "Corrupt..." lists, the colours of crafted and fractured lines, the pointer texts on C9 (read from code and data only).
- Game facts that need the game: the bench price in the 10.4 question 4 key (4 Divine Orbs and 1 Sacred Orb), Bestiary imprint use, recombinator results.

## Topic 11: Craft projects
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7, 11.8. Case study: C10.
Answers that matched the key: 40 of 40.
(These are all number and choice answers, every version. My answers were written before I opened the keys. All practice build values and the numbers in the examples and diagrams that I ran came out.)

### Wrong
- 11.3, question 4 (screen, "why" in the key): the question asks what 35% increased Effect would give "in place of the cast speed". This swap cannot be made. PoB data (ModJewelCluster.lua): the 35% line is a prefix, "also grant: 2% increased Cast Speed" is a suffix. "Fulgent Star" already has two prefixes (Arcane Adept, Practiced Caster) and two suffixes (Thaumophage, cast speed). To take the 35% line, a notable prefix must go, not the cast speed. So the key's 25,468,000 and "cast speed is a little better" compare an impossible jewel. Repair: ask what it costs to give up one of the two prefix notables for the 35% line.
- 11.6, question 4 (key): "93.1 to 100.6 ... gets back 123.1. So 22.0 is left." 123.1 less 100.62 is 22.5 (engine: cost 100.62, regen 123.1). A learner with 22.5 is right and the key says 22.0. Repair: fix how the key works out this difference.
- 11.7, question 2 version 1: the screen says to add both "Supported by Level 20" lines, and never gives the whole line. If the learner types "Supported by Level 20 Innervate" and "Supported by Level 20 Concentrated Effect", PoB ignores them: Hit DPS stays 253,455. Only "Socketed Gems are Supported by Level 20 ..." works (key 421,563). Repair: print the four lines in full, ready to copy.

### Unclear
- 11.7, question 3: the steps say "turn one support off", but Added Lightning Damage is still off from question 2, and no step turns it on again. Then two gems are off: without Inspiration 317,628 (key 392,456), without Infused Channelling 313,322 (key 387,135), without Increased Critical Damage 278,647 (key 344,295). Repair: "Turn all supports on. Turn one off, read, turn it on again."
- 11.7, question 3: question 2 already says "Added Lightning Damage is off", and that is the answer. The learner can guess it without any test.
- 11.7, questions 2 and 3: the Helmet of the level 70 build already holds four golem gems in its four sockets. "Four sockets" and "set the skill to Helmet" do not say what happens to the golems. PoB allows all of them, the game does not.
- 11.8, question 2, both versions: "Make a Primordial Staff with both lines" does not say Rarity Rare. Both lines are prefixes, so a Magic staff cannot hold them. Lesson 11.1 taught Magic as the choice in "Craft item...".
- 11.2, question 4: it asks to compare the jewel with a wand, but no step or link shows a wand list. The learner can only check the jewel.
- 11.5, questions 3 and 4: "Grey Mantle has an open prefix", but the item shows three prefix lines ("+261 to Armour", "+67 to maximum Energy Shield", "86% increased ..."). The first two are one modifier. The screen does not say this, so the item looks full.
- 11.3, 11.4, 11.5, 11.6: several edits are never undone ("undo it" or "import again" is missing). Most important: 11.5 question 2 leaves a new base and a 110% line, so question 3 then gives other pool numbers than the key (118,586). 11.6 question 1 removes a line that question 4 needs. 11.3 question 2 removes lines from "Fulgent Star" before question 5. 11.4 question 4 leaves the Unnerved box unticked.
- 11.4, question 1 version 1: "the lowest tier. Which Ichor gives this tier?" with Lesser, Grand, Exceptional. The word "Lesser" can be guessed from "lowest".

### Too hard
None.

### Could not test
- Craft of Exile pages: success chances, expected costs, the simulator, and whether each link opens the named item and lines. "Type %" and weights I worked out from PoB data, and they match the keys.
- All odds in the keys that come from Craft of Exile (for example 1 in 9,910 and 1 in 787,188).
- Trade site prices, the poedb pages and the Maxroll page.
- PoB clicks and boxes (Craft item window, item editor, Socketed in box, tree search, jewel circle). I made the changes in the engine. The C10 keystone I read from the engine's tree.

## Topic 12: Playing it and bosses
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 12.1, 12.2, 12.3, 12.4. Case study: none.
Answers that matched the key: 27 of 28. (All typed numbers matched the engine. The one difference is 12.1 question 5.)
### Wrong
- 12.1, See it move, "She walks": nothing changes. Level 97 build: Hit DPS 25,653,400 and pool 589,627 before and after. It has no Sigil of Power, and "Time spent stationary" is already not set. The screen still says "Some things work only while she stands still". This also clashes with the idea "she stands still" for the "Nothing" state. Repair: use the level 92 build (walking gives 3,999,450 and 80,771 with Stages 0 too), or remove the option.
- 12.1, question 5: the screen says "The largest loss comes first". By Hit DPS the order is Sigil (-27%), Arcane Surge (-12%), Golem (-9%). The key puts the Golem first "because it stays" and for Mana Regen, which is another rule. Repair: say what "loss" means, for example "First: which loss stops her skill? Then order the other two by Hit DPS."
- 12.1, question 5 (and the idea): Arcane Surge is called a button. It is a support gem that starts by itself when she spends mana (lessons 1 and 3 teach this). The learner cannot press it or prepare it. Repair: use a real button or a flask in its place.
- 12.1, question 4, key: "she attacks more slowly". Her skill is a spell. Write "casts more slowly".
- 12.2, question 3: "when each hit has 20,000 damage" is false with these steps. The other damage boxes keep PoB's own numbers, so the hit is 27,619 damage (28,964 for the chaos run). Chaos still wins (pool 90,544). With the other boxes at 0 the pools are 61,345 chaos, 125,349 lightning and cold, 156,891 fire. Repair: say "add 20,000 of one type to the hit", or make the steps set the other boxes to 0 and remake the numbers.
- 12.2, question 4, key: "What helps is resistance". Cortex Ground Degen is physical damage over time (PoB BossSkills.lua), and resistance does not lower it. Repair: "resistance helps against the Shaper Beam (elemental), not against the Cortex ground (physical)".
### Unclear
- 12.1, question 1, version 2: "What this asks" says "the option that is about where she stands". That is the description of "Time spent stationary", which is also a choice, but the key is "Stages". Repair: "Find the option that holds the Sigil's power".
- 12.1 questions 2 to 4, 12.3 questions 2 to 4: changes are not set back, and no step says to import again (earlier topics do say it). Examples: Stages stays 0 into question 3 of 12.1 (Hit DPS starts at 3,999,450, not 5,578,230); Granite Flask stays unticked and the Golem stays off; in 12.3, question 3 leaves "Uber Pinnacle Boss" set, so question 4 reads Phys. Dmg. Reduct 23% where the key says 32%. Cold Pen 40 (12.3) and Lightning Pen 25 (12.4) stay typed. Repair: add a "set it back" step.
- 12.2 question 2, 12.3 questions 3 and 5, 12.4 question 5: the step says read "Hits before death" but not in which box. The Calcs tab has two rows with this name (Damaging Hits, and Effective "Health" Pool) with other values. Level 92, Atziri Flameblast: 0.43 and 1.14, so in 12.2 question 2 the other row shows no hit under 1. In 12.3 question 5 the other row shows only Shaper Slam under 1. Repair: name "the box Damaging Hits" in each step.
- 12.2, one lesson shows two physical maximum hits: 20,926 (practice build) and 20,976 (worked example, with the preset). No line says why.
- 12.3, the title names Venarius. No text, hit or question in the lesson is about Venarius. Repair: remove the name, or add the Cortex hit.
- 12.3: for Atziri Flameblast, PoB already uses the Uber values with Pinnacle, so the Uber switch in See it move hardly changes it (damage 77,374 to 81,200, penetration 10 both). The lesson does not say this.
- 12.4, worked example: "the pool is not 119,698. It is 80,081" compares two different hits (PoB's mixed default hit and a fire ball), so not all of the gap is block. The same fire damage as a spell that can be blocked gives 189,196. Repair: compare with that, or say the two hits differ.
- 12.4, question 4, key: "No defence" and "more life is wrong". The key also quotes the tooltip: more than 3 Hits before death to survive, which is a defence target. Repair: "no block helps, and these two builds are far from 3, so learn the game".
### Too hard
None.
### Could not test
- Tooltips of the presets (12.2 question 4, 12.4 question 4): read from the PoB code, not from the window.
- Where the boxes, ticks and rows are in the PoB window, and what the "Damage Taken" box shows for Sirus Meteor. The engine gave the numbers only.
- The See it move pictures in the browser. I ran their changes in the engine.

## Topic 13: Choose the core
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 13.1, 13.2, 13.3, 13.4, 13.5, 13.6. Case study: none.
Answers that matched the key: 24 of 24 (numbers and choices, both versions, done in lesson order). The written answers agree too, except where noted below. Two of the 24 fail when version 2 stands alone (first two items).

### Wrong
- 13.6, question 2, version 2 (this is also the topic check question): the steps never take Shaper of Storms, but the key needs it. "Keep Shaper of Storms" comes from question 1, and version 2 is shown alone (topic check, warm-up). Level 70 import plus the listed steps gives 441,732. The key is 582,285. Repair: add the step "Tree tab: click Shaper of Storms."
- 13.1, question 2, version 2 (warm-up): "Keep the Amulet on" comes from question 1. On a fresh level 70 import the one listed step gives 340,954. The key is 441,732. Repair: add the step that puts Marylene's Fallacy on.
- 13.2, 13.4, 13.6, practice build title: it says "Elementalist" for all three. 13.2 (cases/09) is a Guardian, 13.4 (ethereal-knives) is an Assassin, 13.6 (arc) is an Inquisitor. 13.6 then asks "This Inquisitor plays Arc". The build name is typed as "Elementalist, level {base.level}" in content/13.N.json.
- 13.3, question 4 key: "the radius grows from 41 to 50". PoB's Calcs tab, where the step sends the learner, shows 4.1m and 5m. The key uses raw.AreaOfEffectRadius; use raw.AreaOfEffectRadiusMetres.
- 13.4, question 1, version 2: the "What this asks" line says "Look for the line that is only a number". The right answer is "Projectiles Return to you", which has no number, so the line leads to the wrong choice. It was copied from version 1.
- 13.6, question 1, version 2: "What this asks: Use an Inquisitor that you have, and give it the new skill." This version is an Elementalist that takes a notable. Copied from version 1 (question 2, version 2 has its own wrong line too: it speaks only of adding the unique item, but the step also changes the gem).
- 13.2, question 1, version 2: "Look for the words after “when”". Shaper of Winter has no "when" in its text (All Damage with Hits can Chill / Your Chills can reduce Action Speed... / Enemies Chilled by your Hits lessen their Damage...).
- 13.5, question 2 (both versions) and question 3 key: the swap takes out only the notable and keeps its small passive, so the tree has 9 ascendancy points of 8. A legal swap gives: for Forbidden Power DoT DPS 6,854,195 (key 6,867,620); for Vile Bastion a pool of 192,879 (key 195,640, so the loss is 15%, not 14%). Repair: add a step that takes out the small passive too, and new numbers.
- 13.4, question 3: after question 2 version 1, Nimis is still in Ring 1. "Do the same with Ring 2" then gives two Nimis: Hit DPS 646,498, not 626,439. Repair: add "Put the old Ring 1 back".
- 13.3, worked example: "Elemental Overload on this build" (72% chance, falls 69%) stands right after the Low Life panel, which also offers "Take Elemental Overload". On the Low Life build the chance is 88% and Hit DPS falls 77%. The numbers are the level 92 build. Repair: say "On the level 92 build".

### Unclear
- 13.2, See it move, and question 3: clicking Mastermind of Discord also takes out Heart of Destruction (8 ascendancy points become 5). The panel text for Mastermind does not say so, so its loss (25,653,400 to 16,183,500) looks like Mastermind alone. The question 3 steps do not warn either; only the key does.
- 13.2, question 4: no build is named for "her Hit DPS". The practice build of this lesson is a Guardian without Heart of Destruction. The 23% is from the level 92 (or 97) build.
- 13.2, question 2: "First write if one aura of three is worth a third of the example" is hard to understand. Better: "First write how much of the 73% this one aura holds."
- 13.4, See it move: the note for Ring 1 says only the damage line does nothing, and the note for Ring 2 says only the return line does nothing. Both lines do nothing in both slots.
- 13.4, question 1, version 1: the answer can be guessed. The line says to look for "the line that is only a number", and only one choice can be a number. The hint says "PoB is good with per cent".
- 13.5, question 1, version 2: the answer can be guessed from the wording ("chaos damage" and only one choice has "Chaos Resistance").
- 13.6, question 3: "gives this skill more" and "Compare the two losses" do not say per cent or damage and defence. In plain numbers the Elementalist loses more (about 2.2 million against 1.0 million); in per cent the Inquisitor does (45% against 40%). It also does not say if the Amulet stays on (with it the Inquisitor loses 43%), and the level 92 build keeps the normal skill.
- 13.6, question 4: the steps do not say if Marylene's Fallacy stays on. After question 2 it is on, and Conductivity then gives 2,371,400 against 2,258,340 (5.0%), while the key says 1,972,650 against 1,911,540 (3.2%). No step says how to get "no curse at all" (untick the curse gem).
- 13.1, question 5 key: "No other single thing of a build is often worth so much" is not shown anywhere, and 13.2 shows one notable's auras worth 73%. Cut the sentence.
- 13.3, See it move: "Turn Arcane Surge off" removes a support gem. It is not clear which of the four checks can "fail" for a removal, and no text answers it for any of the three choices.

### Too hard
None.

### Could not test
- Tooltips, finding items in the unique list, the Import/Export code and the Calcs tab by eye. I read node, gem and item texts from PoB data, and the radius format from PoB's CalcSections.
- The course pages in a browser (panels, how the warm-up and the topic check show version 2). I read this from src/Lesson.tsx, src/Check.tsx and content/course.json.
- The poe.ninja shares (checked only against builds/cases/ladder.md, not the site) and the "In your game" tasks.
- Engine checked: all practice build values, all See it move start values, the worked examples, and every number and choice question in every version.

## Topic 14: Build any skill
Status: every fault is repaired (step 20). "Could not test" is open.
Lessons done: 14.1, 14.2, 14.3, 14.4. Case study: none.
Answers that matched the key: 25 of 25 answered (all 16 numbers and choices match). Not answered before reading the key: 14.3 Q5, 14.4 Q4, 14.4 Q5.
### Wrong
- 14.2, Q5 (Focused Channelling), key: the result is reversed. The level 92 build has nothing in the box "Channelling for # seconds", so Focused Channelling gets no damage bonus. Engine, Hit DPS (base 5,578,230): box empty 4,901,260 (-12%, the key); 1 s 6,084,310 (+9%); 2 s 7,267,360 (+30%); 3 s 7,858,930 (+41%), mana cost 122.4 against 123.1 coming back. She channels, so the tick has a cause. The level 97 build has 3 in the box, and "See it move" of the same lesson shows that swapping Focused Channelling out loses 31% (25,653,400 to 17,611,800). Repair: add the Configuration step (seconds) to Q5 and write the key again. The answer is then "yes, if she can channel that long and pay", with the thin mana margin.
- 14.2, Q2 version 1, explanation: it says Controlled Destruction is bad here because this build uses the normal gem, not Eccentricity. With Eccentricity on the same build it is bad too: 5,701,130 to 5,035,390 (-12%). The gem version is not the cause. Repair: compare the two builds' critical strike chance and multiplier in PoB and give a true cause, or only say "check it in your own build".
- 14.2, Q2 version 2: "the famous gem" has no referent (Q1 version 2 asks about an ascendancy of another skill). The explanation says "Many strong players use this gem", but the copied list has no Arc data. Repair: name the gem and the skill whose players use it.
- 14.1, "See it move", Ice Nova: "Her lightning damage does nothing for it" is false on the level 97 build. Ice Nova there: 253,449 Hit DPS; with Wrath off 187,052; with the wand off 54,162; PoB shows lightning hit damage on it. The wand adds lightning damage to spells. Repair: delete the sentence or say what really happens.
- 14.3, Q4: no step says how to get the Shield and Body Armour of the level 92 build into the Arc build. The steps start at "Compare". Repair: add steps (import level 92 to a second build, copy each item, paste it, wear it), or give the item texts.
- 14.3, Q4, key: it leaves out energy shield, which rises 1,228 to 1,570 while life falls 4,543 to 4,285. So "Life even falls" alone misleads; the pool of both together grows only 5,771 to 5,855, and that is why the maximum hit barely moves (22,403 to 22,729). The step also does not ask to read energy shield. Repair: add it to step 1 and to the key.
- 14.4, "See it move": the title says five forms of the Amulet, but the list is her own rare Amulet (not a form) and four forms. PoB has five forms of Marylene's Fallacy: "Pre 2.6.0" is missing. Repair: add it, or change the title to four forms.
### Unclear
- 14.4, worked example: "Take Eccentricity in this build" comes right after "This is the level 70 build", but 3.1% and 13.5% are for the level 92 build (not yet shown). On level 70 with Eccentricity the two forms give +14.9% and +29.6% over 340,954. "Higher than at the start" also counts the gem change: against Eccentricity alone on level 92, "Pre 2.2.0" adds only 0.9%. Repair: name the level 92 build and the start number.
- 14.1, Q3: "Which one is safe to play?" Both can be paid (Storm Call 106.0 and Shock Nova 100.5 each second, 106.8 comes back), and "safe" can also mean safe from the boss, where the answer turns round (Shock Nova starts at her feet). Repair: "Which one can she pay for with less risk?"
- 14.1, idea, worked example and Q2: the learner is told to guess higher or lower from cast time and damage effectiveness. Spark has the same cast time as Arc and more effectiveness (190% against 120%), but Hit DPS falls 29%. The worked example ("You can expect more damage") does not warn that the gem's own damage and hit count also matter. Repair: say so in the idea or the example.
- 14.1, worked example: "Cast time 0.4 for 0.6 seconds" and "270% for 120%" read badly. Use "0.4 seconds, and Arc has 0.6".
- 14.2 See it move and Q5, 14.4 Q2: "takes Added Lightning Damage for Focused Channelling" and "take it for Added Lightning Damage" can be read the wrong way round. Use "in the place of", as 14.3 does.
- 14.2, the copied list (the learner opens it in Q1 and Q3): it holds builder text such as "the learner's filter", "a cloud session" and "the case build". Repair: write its top lines for the learner.
- 14.3, "See it move": "See which mark falls", but no choice goes under a mark (lowest Combined DPS 2,824,420, lowest elemental maximum hit 50,570). The order also names a tree stage that has no choice. Repair: "See which number falls".
- 14.3, Q1 version 2, explanation: "so that is not half of its mark" is hard to read. Use "that is less than half of the mark".
### Too hard
- 14.4, Q5: a whole build from an empty PoB to both exam marks, inside a lesson that says 20 minutes. It is the size of exam 2. Repair: say that it takes some hours, or ask only for the plan and the core.
### Could not test
- PoB screen actions: tooltips and tags (tags read from PoB's gem data), the Calcs box, the unique item list and its variant box, importing codes, copying items.
- poe.ninja, poedb pages and wiki pages (the wiki refused the request); the GitHub links (the changelog was read from the local PoB copy).
- 14.4, Q5: no build was made. 14.3, Q5: the key's route was checked after reading the key, and its numbers match (42,099, 2,514,150, 25 points); no own route was built.
