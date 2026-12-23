# The three builds to repair

For the marker only. tools/builds/make.sh writes this page. Each build is level-92 with one fault. After the repair it has the numbers of level-92 again.

## repair-damage

- Fault: Controlled Destruction Support is in the main link of a critical strike build. It takes away most of the critical strike chance.
- How he can see it: The critical strike chance is low, but the tree and the items are full of critical strike modifiers.
- Repair: Put Increased Critical Damage Support in place of Controlled Destruction Support.

| Number | With the fault | After the repair |
|---|---|---|
| Hit DPS | 4,164,471 | 5,578,232 |
| Critical strike chance, % | 41 | 72 |

## repair-mana

- Fault: Zealotry is on beside Wrath. Each of them reserves half of the mana, so the unreserved mana is below 0 and she cannot use Lightning Tendrils.
- How he can see it: PoB shows unreserved mana below 0. The regeneration is still larger than the cost, and Hit DPS is higher than before, so those two numbers hide the fault.
- Repair: Put Arctic Armour in place of Zealotry. To switch Zealotry off also lets her pay, but then she has less defence than level-92.

| Number | With the fault | After the repair |
|---|---|---|
| Unreserved mana | -86 | 128 |
| Hit DPS | 6,713,091 | 5,578,232 |

## repair-defence

- Fault: The boots have Strength in place of fire resistance, so fire resistance is under the maximum.
- How he can see it: The fire maximum hit is much lower than cold and lightning. The Strength does nothing, because she already has enough.
- Repair: Put fire resistance on the boots in place of Strength.

| Number | With the fault | After the repair |
|---|---|---|
| Fire resistance, % | 52 | 79 |
| Fire maximum hit | 33,188 | 70,100 |
| Lowest elemental maximum hit | 33,188 | 56,080 |
