# The case studies of the SSF section

Three case studies, SC1 to SC3. docs/SSF.md, case_studies, has the rules. Each one has at most 150 words here, without its Worth and Ticks lines.
The case builds are in builds/ssf-cases/ since 27/12/2026: three Necromancers of the "SSF Covens" ladder of poe.ninja that play Animate Weapon of Ranged Arms. Read builds/ssf-cases/README.md first. It says how they were chosen, which numbers PoB shows too high, and which ticks poe.ninja set.
SC1, SC2 and SC3 are made: content/cases/SC1.json, SC2.json and SC3.json.
`SSFCASE=03-strong bash tools/engine/run.sh tools/engine/worth.lua` and the same with ticks.lua gave the Worth and Ticks lines below. The damage is that of all weapons.

**PoB and the weapon of an Animated Weapon.** PoB gives each Animated Weapon the item in Weapon 1 of an item set, and the gem names the set. In 01-early that is her own wand, as in the nine stage builds. So "no wand" in PoB also takes the weapon out of their hands: 01-early loses 52.2% without the wand, and its four minion lines hold 27.1%. In 02-middle and 03-strong the set is "Animate Guardian". Say this on the screen whenever a question takes a wand off.

## SC1. An early character (after topic S3). Made.
Build: 01-early, level 91. Two unique items: Foulborn Skin of the Loyal and Darkness Enthroned.
Worth, damage: Added Chaos Damage -36.5%, Despair -28.9%, the four minion lines of the wand -27.1%, Chance to Poison -25.9%, Darkness Enthroned -16.8%, the body armour -16.5%, Pierce -10.0%.
Worth, hit pool: the shield -68.6%, Eternal Blessing -47.6%, Purity of Elements -20.6%, the boots -16.8%, As The Mountain -14.8%, the amethyst ring -14.4%.
Ticks: "Feeding Frenzy active" -14.2% damage. "Is the enemy Blinded?" -4.0% hit pool. "Disable EHP gain when hit" +0.8%.
The questions, as made: 1. The number of weapons. 2. Hit or poison: which row is larger? 3. Chance to poison without the gem Chance to Poison. 4. The piece with the most damage, by a test. 5 (written): another support gem in place of Pierce or Greater Multiple Projectiles. 6. The pool without the shield. 7. The lowest maximum hit: chaos. 8. The bench line of the wand. 9. The item that currency and the bench cannot make. 10 (written): what he takes first, and what he farms for it.

## SC2. A character in the middle (after topic S4). Made.
Build: 02-middle, level 98. The Covenant and Darkness Enthroned, a wand with three bench lines, and three items with Eldritch implicit modifiers.
Worth, damage: The Covenant -63.6%, Despair -40.2%, Minion Damage -30.0%, Void Manipulation -26.1%, the large cluster jewel -25.0%, the wand -22.6%, Darkness Enthroned -20.4%, Animate Guardian -15.3%, the helmet -12.0%.
Worth, hit pool: the shield -66.0%, Eternal Blessing -48.8%, Purity of Elements -47.1%, Bone Offering -43.0%, Ring 1 -34.1%, the gloves -27.3%.
Ticks: "Endurance Charges" -27.2% hit pool, from Enduring Composure. "Feeding Frenzy active" -14.0% damage. "Disable EHP gain when hit" +3.0%.
The questions, as made: 1 to 3 as in SC1, with a jewel of the belt in question 3. 4. The piece with the most damage of three: Despair. 5 (written): her helmet with "+2 to Level of all Minion Skill Gems" as a craft project. 6. One Eldritch implicit modifier off the helmet. 7. The bench line that opens the other two. 8. The tick for Endurance Charges and its cause. 9. The Covenant against the rare body armour of ssf-92: gain, loss, repair. 10 (written): craft now, farm first, or wear something else.
Greater Multiple Projectiles and Pierce move no number here, because the weapons hit with a staff in PoB.

## SC3. A strong character (after topic S5). Made.
Build: 03-strong, level 98. The Covenant, Darkness Enthroned, Aegis Aurora, Ashes of the Stars, Amanamu's Gaze and Rumi's Concoction. Midnight Bargain is in the second weapon set.
Worth, damage: The Covenant -41.4%, Darkness Enthroned -39.5%, Despair -35.8%, Unbound Ailments -29.5%, Minion Damage -29.2%, Void Manipulation -26.6%, the wand -25.9%, Faster Attacks -20.0%, Ashes of the Stars -19.1%, Animate Guardian -18.3%, Amanamu's Gaze -13.1%, Vile Toxins -9.4%.
Worth, hit pool: Aegis Aurora -65.4%, Bone Offering -53.7%, Eternal Blessing -38.3%, Ring 1 -28.3%, the gloves -22.4%, Rumi's Concoction -19.9%, The Covenant -14.6%, Animate Guardian -9.8%.
Ticks: "Endurance Charges" -30.3% hit pool. "Feeding Frenzy active" -13.3% damage. "Disable EHP gain when hit": without it the pool is +343.9%, because Aegis Aurora gives energy shield back on a block.
1 to 4 as in SC1. Here the poison row is larger than the hit row: 251,667 against 148,848. 5 (written): its dearest unique item: what only that item gives, and what the character repaired for it.
6. The Animate Guardian and its items: Kingmaker, Leer Cast, Zahndethus' Cassock, Asenath's Gentle Touch and Windscream are in the item set "Animate Guardian". 7. Spectres: the file names no spectre, because poe.ninja does not export them. Ask what Raise Spectre with Minion Life is for, as lesson S3.6 does, or ask another thing. 8. The other ascendancies that play this skill on the SSF ladder, with their shares: builds/ssf-cases/ladder.md. 9. One number that PoB shows and a fight does not: PoB lets the weapons hit with Kingmaker. With the item set "Default" one weapon deals 288,543, and not 445,016. 10 (written): the five upgrades from ssf-95 to this character, in his order, with a source for each.
The questions, as made: 1 and 2 as planned. 3. Grim Prism out of the belt. 4. The piece with the most damage of three: the belt with its jewels. 5 (written) as planned. 6. The guardian off, with what each of its items gives. 7. The shield Aegis Aurora off, in place of the spectres. 8. Mistress of Sacrifice off, with the shares of the other ascendancies in the answer. 9. The item set "Default" for the weapons. 10 (written) as planned.
