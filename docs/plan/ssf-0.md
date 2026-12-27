# Topic S0. Start here

Outcome: "I can import a build, read its numbers, and say what one item or one gem gives."

Step 26b builds this topic. docs/adr/0011 says why it exists, and <stand_alone> in docs/SSF.md has its rules.
The learner starts here with no lesson of topics 1 to 14 behind him. He has played the game. He has not read a build in PoB.

## What differs from topics S1 to S5

- Each lesson has 15 minutes, and its steps write out every click, as in part 1.
- **Again** names the words of topics 1 to 14 that the lesson teaches again. The lesson file lists them under `again`. The lesson says each meaning in its own sentence, at the first use, with the word in bold. **Terms** is for a new word only.
- Read lessons 0.0, 1.1, 1.2, 1.3, 1.4, 3.2 and 11.1 before you write. Topic S0 teaches their ideas on the Necromancer, in less time. Copy no number and no sentence about the Elementalist.
- Forms: S0.1, S0.4 and S0.5 copy the PoB lesson, S0.2 the Trade-offs lesson, S0.3 the Craft lesson and S0.6 the Damage lesson. The table at the top of docs/PATTERNS.md names each gold lesson.
- The diagram and the example use a later stage than the questions. So no earlier screen shows an answer.
- Lessons S1.1, S1.3, S1.4 and S2.1 already ask these, so topic S0 does not: the helmet off on ssf-24 and ssf-36; Minion Damage off on ssf-24; Absolution in place of Summon Raging Spirit on ssf-12; Ring 1 off on ssf-12.
- A number in brackets is from the engine on 27/12/2026. "(test)" marks an input that nobody has tried. Try it first. When it moves no number, change the input and write the change under "What step 26b changed" in docs/plan/ssf-README.md.
- The topic check has five questions: S0.1, S0.3 (for S0.2 and S0.3), S0.4, S0.5 and S0.6. A learner who did part 1 takes it and starts at S1.1.

## What the engine showed on 27/12/2026

- ssf-12: Total Life 426, energy shield 67. Resistances: fire 0%, cold 25%, lightning 9%, chaos 0%. Maximum hit: physical 493, fire 493, cold 657, lightning 542, chaos 426. One Raging Spirit: 84.8 with its poison, Hit DPS 68.6, and 20 at one time.
- ssf-24: Total Life 922, energy shield 128. Resistances 73%, 75%, 75%, 0%. Maximum hit: physical 1,050, fire 3,889, cold 4,200, lightning 4,200, chaos 922. One Sentinel of Absolution: Hit DPS 607.4, and 3 at one time.
- ssf-36: Total Life 1,538. Resistances 75%, 75%, 75%, 8%. Maximum hit: physical 1,779, each element 7,116, chaos 1,672. One sentinel: 3,617.1.
- ssf-48: Total Life 2,438, chaos resistance -22%. Maximum hit: physical 2,834, each element 11,336, chaos 1,998. One sentinel: 11,053.2.
- ssf-60: Total Life 3,556, chaos resistance -22%. Maximum hit: physical 4,431, each element 17,317, chaos 2,915. One sentinel: 32,235.7.
- Tiers, from Data/ModExplicit.lua of PoB. Life prefix: Hale +(3-9) from item level 1, Healthy +(10-24) from 5, Sanguine +(25-39) from 11, Stalwart +(40-54) from 18, Stout +(55-69) from 24, Robust +(70-84) from 30. Fire resistance suffix: of the Whelpling +(6-11)% from 1, of the Salamander +(12-17)% from 12, of the Drake +(18-23)% from 24. Chaos resistance suffix: of the Lost +(5-10)% from 16.
- The belt of ssf-12 has item level 9, the prefix Healthy and no suffix. The belt of ssf-24 has item level 24, the prefix Stalwart and one free suffix.
- No stage build below level 70 wears a unique item.

## S0.1 Import a build and find the tabs
Build: ssf-12; v2 ssf-24.
Idea: A build code holds a whole character. PoB opens it, and the left side shows her numbers in every tab.
Know first: nothing.
Again: Path of Building, build code, tab, side bar, main skill, Total Life.
Terms: none.
Diagram: the side bar of a later stage. He chooses ssf-60, ssf-70 or ssf-80, and it shows the main skill and Total Life (3,556; 4,553; 6,336).
Example: ssf-60: copy the code, import it, read Total Life. Then the Items tab, and the Belt to "None" (test). The lesson also says how a lesson works: Next, Back, "I'm stuck", and the five kinds of question.
Q1 Find: Total Life on the left side (426; v2 922). Why: the first number, and the proof that the import worked.
Q2 Change: Items tab, the Belt to "None"; read Total Life (374, from 426; v2 819, from 922). Why: one change moves one number.
Q3 Compare: the Belt or the Body Armour: which one holds more life? (The Belt: 52 against 33. v2: 103 against 61.) Why: two tests, then one choice. Every lesson has one.
Q4 Explain: Total Life fell without the belt. The damage of her minions did not. Why? Why: an item gives only what its lines say.
Q5 Transfer: import ssf-36 and do the same: Total Life, then without the Belt (1,538 and 1,420; v2 ssf-48: 2,438 and 2,252). Why: a second import without help.
Game: import your own character into PoB, and find Total Life.
Sources: builds/README.md.
Options: none.

## S0.2 Items: what one item gives
Build: ssf-24; v2 ssf-36.
Idea: An item sits in a slot and gives its modifiers. Take it off, and the side bar shows what it gave.
Know first: S0.1.
Again: slot, modifier, base type, implicit modifier, rare item, unique item, swap.
Terms: none.
Diagram: the slots of ssf-60. A click takes one item off and shows what moved: the Hit DPS of one sentinel, Total Life and the lowest resistance (test).
Example: ssf-60, with one item that moves damage and one that moves life (test). One sentence says what a unique item is. ssf-95 wears one.
Q1 Find: read the shield in Weapon 2. Count its modifiers, and name the one that comes with the base type (4 with the implicit modifier; v2 test). Why: read before you change.
Q2 Change: Weapon 1 to "None"; read the Hit DPS of one sentinel (453.4, from 607.4; v2 2,942.1, from 3,617.1). Why: what the wand holds.
Q3 Compare: a better ring drops. Which ring leaves: Ring 1 or Ring 2? Without Ring 1: Total Life 861, lightning maximum hit 2,355. Without Ring 2: 870, cold maximum hit 3,564. So Ring 2 leaves. (v2: without Ring 1 the cold maximum hit is 4,742, without Ring 2 it is 3,970, and Total Life is 1,466 both times. So Ring 1 leaves.) Why: the first swap. The item that gives least goes first.
Q4 Explain: the wand moved damage and no life. A ring moved life and no damage. Why? Why: the modifiers decide, not the slot.
Q5 Transfer: ssf-48: take the wand off, and say what it gave (8,653.0, from 11,053.2; v2 ssf-70, test). Why: the same test on a later build.
Game: take one item off your own build in PoB, and write what it gave.
Sources: builds/README.md.
Options: none.

## S0.3 Prefix, suffix, tier and item level
Build: ssf-12; v2 ssf-24.
Idea: A modifier is a prefix or a suffix. Each one has tiers, and a stronger tier needs a higher item level.
Know first: S0.2.
Again: prefix, suffix, tier, item level.
Terms: none. One sentence says that a magic item has a blue name, one prefix at most and one suffix at most.
Diagram: `pool`: a Leather Belt. He slides the item level: 1, 9, 24, 36. It lists the life prefixes that can come (test: the reading needs the full text of one modifier).
Example: the name of a magic item names its modifiers. "Healthy Wool Gloves of the Cloud": Healthy is the prefix, "+17 to maximum Life". "of the Cloud" is the suffix, "+9% to Lightning Resistance".
Q1 Find: open her belt. How much life does its prefix give? (17; v2 47.) Why: find the prefix in the item window.
Q2 Change: at "Suffix:", choose the fire resistance of the lowest tier; read the fire maximum hit (542, from 493, with 9% fire resistance; v2: the chaos resistance suffix, chaos maximum hit 1,002, from 922, with 8%: test both labels). Why: a free suffix is a free place.
Q3 Compare: the new suffix, or the next life tier in place of her prefix? Sanguine gives Total Life 442 and fire maximum hit 509. The suffix gives 542. (v2: Stout gives Total Life 941 and chaos maximum hit 941. The suffix gives 1,002.) Why: two ways to make one item better.
Q4 Explain: her belt has item level 9. Why can Sanguine not come on it in the game? (v2: why can Stout come on a belt of item level 24?) Why: the item level decides. PoB may offer the tier anyway (test), and then the lesson says so.
Q5 Transfer: her helmet in ssf-24, Taskmaster's Iron Circlet of the Salamander. Name the prefix and the suffix, and the item level that each needs (14 and 12; v2 ssf-36, of the Drake: 14 and 24). Why: lesson S2.2 crafts this prefix.
Game: read the prefixes and suffixes of one rare item that you wear.
Sources: PoB Data/ModExplicit.lua; docs/plan/ssf-README.md for the item level of the helmet prefix.
Options: none.

## S0.4 Read what keeps her alive
Build: ssf-12; v2 ssf-24.
Idea: A resistance takes a share of a hit away before it reaches her life. So she has one maximum hit for each damage type.
Know first: S0.3.
Again: resistance, maximum hit, Effective Hit Pool, energy shield.
Terms: none.
Diagram: bars: the maximum hit of each damage type on ssf-36 (physical 1,779; fire, cold and lightning 7,116; chaos 1,672). A switch takes Ring 2 off (cold 3,970).
Example: ssf-36, as in the diagram: 75% resistance lets one quarter of the hit through.
Q1 Find: her lightning resistance and her lightning maximum hit (9% and 542; v2 75% and 4,200). Why: two rows that belong together.
Q2 Change: the Gloves to "None"; read the lightning maximum hit (466, from 542; v2: Ring 1 to "None", 2,355, from 4,200). Why: one item holds a resistance.
Q3 Compare: the belt has one free suffix. Fire resistance or cold resistance: which does she add? (Fire: its maximum hit is 493, and cold has 657. v2: chaos or fire. Chaos: 922 against 3,889.) Why: raise the lowest maximum hit first.
Q4 Explain: her life is the same for every hit. Why is her cold maximum hit higher than her fire maximum hit? Why: the resistance, not the life.
Q5 Transfer: ssf-48: which damage type has her lowest maximum hit, and what is its resistance? (Chaos: 1,998, at -22%. v2 ssf-60: chaos, 2,915, at -22%.) Why: lesson S2.3 teaches where the minus comes from.
Game: find your lowest maximum hit, and name its resistance.
Sources: builds/README.md.
Options: none.

## S0.5 A support gem helps only its own group
Build: ssf-12; v2 ssf-24.
Idea: A support gem helps only the skill gems that it is linked with. So one gem is worth much in one item and nothing in another.
Know first: S0.2.
Again: skill gem, support gem, link, socket group, gem level.
Terms: none.
Diagram: the socket groups of ssf-36, with one switch for each support gem. Without Physical to Lightning the sentinel has 2,683.9, without Minion Damage 2,746.2 and without Added Lightning Damage 2,895.7, from 3,617.1. Minion Life and Feeding Frenzy move nothing.
Example: ssf-36, as in the diagram.
Q1 Find: Skills tab: how many support gems are linked with her main skill? (1, Chance to Poison; v2 2.) Why: read a socket group.
Q2 Change: switch Chance to Poison off; read the damage of one Raging Spirit (64.4, from 84.8: test which row PoB shows when the poison is gone; v2: Added Lightning Damage off, Hit DPS 459.9, from 607.4). Why: what one link holds.
Q3 Compare: Minion Damage in place of Chance to Poison, in the helmet (81.3 against 84.8: keep Chance to Poison; v2: Minion Speed in place of Added Lightning Damage, 546.1 against 607.4: keep). Why: the same socket, two gems.
Q4 Explain: Minion Damage is in her body armour. Switch it off: the Raging Spirits lose nothing. Why? (v2: Minion Life.) Why: the idea of the lesson.
Q5 Transfer: ssf-48: find the group of the main skill, switch Minion Damage off, and read the sentinel (8,210.4, from 11,053.2; v2 ssf-60, test). Why: the same on a build with more gems.
Game: count the support gems that are linked with your main skill.
Sources: builds/README.md.
Options: none.

## S0.6 "Increased" adds, "more" multiplies
Build: ssf-36; v2 ssf-48.
Idea: PoB adds all "increased" lines for one thing into one sum. Each "more" line multiplies by itself. So "more" is worth its full number, and "increased" is worth less than it says.
Know first: S0.2, S0.5.
Again: increased, more, less.
Terms: none.
Diagram: `sum`, on ssf-60: the "increased" lines for the damage of her minions in one sum, and the "more" line of Minion Damage beside it. A switch takes one line away (test).
Example: ssf-60, as in the diagram. One sentence says that "less" works as "more" does, downwards.
Q1 Find: read the line "Minions deal N% more Damage" on the gem Minion Damage (test; the two versions have two gem levels). Why: find a "more" line.
Q2 Change: at the "Prefix:" of the wand with "Minions deal 35% increased Damage", choose "None"; read the Hit DPS of one sentinel (3,290.9, from 3,617.1; v2 test). Why: 35% increased is worth 9.9% here.
Q3 Compare: she must lose one: the 35% increased of the wand, or Minion Damage. Which loss is larger? (Minion Damage: 2,746.2 against 3,290.9. v2: 8,210.4 against the test number.) Why: the choice of every later gem and item.
Q4 Explain: why is "35% increased" worth less than 35%? Why: it joins a sum that is already large.
Q5 Transfer (outcome): import ssf-60. Read Total Life and the Hit DPS of one sentinel. Take the wand off, then switch Minion Damage off. Say what each gave, and which line is "more" (3,556 and 32,235.7; the rest test; v2 ssf-70, test). Why: the outcome sentence of the topic.
Game: find one "more" line and one "increased" line in your own build.
Sources: builds/README.md; PoB, the Calcs tab.
Options: none.
