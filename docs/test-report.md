# Test report (step 19)

Test learners did each topic from the screens alone, worked out the answers in the engine, and compared them with the key. No lesson was changed. Step 20 repairs what is here.

## Topic 2: Character and skill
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
