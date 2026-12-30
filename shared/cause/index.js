// The cause cards of a diagram: which thing moved a number. A lesson file names a card with "cause" and a "kind", and each kind has a file of its own here.
// docs/PATTERNS.md, "A cause card", has the contract. The engine side of a kind is tools/engine/cards/<kind>.lua.
import * as item from './item.js';
import * as line from './line.js';
import * as swap from './swap.js';
import * as flask from './flask.js';
import * as guardian from './guardian.js';
import * as group from './group.js';
import * as gem from './gem.js';
import * as setting from './setting.js';
import * as point from './point.js';
import * as build from './build.js';
import {causeKey, MOST} from './key.js';
import {fill} from '../numbers.js';

export const KINDS = {item, line, swap, flask, guardian, group, gem, setting, point, build};
const list = c => !c ? [] : Array.isArray(c) ? c : [c];
/** The causes of one position of one control. A choose option has its own. A switch and a slide have one for the control, and an option of a slide can have its own too. */
export const causesOf = (control, i) => list(control.options[i].cause ?? control.cause);
export const hasCards = diagram => diagram.controls.some(c => c.cause || c.options.some(o => o.cause));
/** Every cause of a diagram once, for its texts. */
export const allCauses = diagram => diagram.controls.flatMap(c => [...list(c.cause), ...c.options.flatMap(o => list(o.cause))]);

/** Every card of a diagram: its key, its cause, and its engine run. There is one for each combination of the other controls, because a card shows the state of the tiles.
 * With more than 64 of them, the other controls stay at their start, and the card says so. */
export function cardsOf(diagram) {
  const cs = diagram.controls, start = cs.map(c => c.start || 0), combos = skip => cs.reduce((all, c, k) => all.flatMap(a => k === skip ? [[...a, 0]] : c.options.map((_, i) => [...a, i])), [[]]);
  const make = still => cs.flatMap((c, n) => (c.kind === 'switch' ? [1] : c.options.map((_, i) => i)).flatMap(i => causesOf(c, i).flatMap((cause, k) => (still ? [start] : combos(n)).flatMap(a => {
    const pos = a.map((x, m) => m === n ? i : x), steps = m => cs[m].options[pos[m]].do || [], rest = pos.map((_, m) => m).filter(m => m !== n), kind = KINDS[cause.kind];
    if (!kind) throw new Error(`no cause card has the kind "${cause.kind}"`);
    // own: the changes of this position. on: the same for a switch, because its card reads the thing with the switch on. A choose option of an item takes it off, so its card has none of them.
    const own = steps(n), others = rest.flatMap(steps), run = kind.run(cause, {others, own, on: c.kind === 'switch' ? own : [], first: c.options[start[n]].do || [], option: i, start: start[n], control: c});
    if (!run) return [];
    return [{key: causeKey(cs, n, i, k, pos), at: pos, n, i, cause, kind, still, build: pos.map((x, m) => cs[m].options[x].build).filter(Boolean).pop(), do: run}];
  }))));
  const all = make(false);
  return all.length > MOST ? make(true) : all;
}

const STILL = 'These bars are for the start position of the other controls.';
/** The cards as the page shows them: {key: card}. readings has the engine's numbers of each key, and base fills the texts. */
export function packCards(diagram, readings, base) {
  const tiles = diagram.show.map(s => s.stat), out = {};
  for (const c of cardsOf(diagram)) {
    const cause = {...c.cause}; for (const t of c.kind.texts) if (cause[t]) cause[t] = fill(cause[t], base);
    try { const made = c.kind.card(cause, readings[c.key], {tiles, leaveOut: cause.leaveOut, sheet: diagram.view === 'sheet', option: c.i, control: diagram.controls[c.n]}); out[c.key] = {kind: cause.kind, ...made, ...(c.still && diagram.controls.length > 1 ? {note: `${made.note} ${STILL}`} : {})}; }
    catch (e) { throw new Error(`the card of “${diagram.controls[c.n].options[c.i].label}”: ${e.message}`); }
  }
  return out;
}
/** Every number that a card shows. No such number can be the answer of question 1 or 2. */
export const numbersOf = card => card.parts.flatMap(p => [...p.also.flatMap(a => [a.from, a.to]), ...(p.gives?.rows || []).map(g => g.value), ...inTexts([p.text, p.sub, ...(p.lines || []), ...(p.notes || [])])]);
/** The numbers in the texts of a part: a kind can write one there, such as “Hit DPS of one minion, 50,450 to 49,673”. */
const inTexts = texts => texts.filter(Boolean).flatMap(t => t.match(/\d[\d,]*(\.\d+)?/g) || []).map(n => Number(n.replaceAll(',', '')));
/** The texts of a card that the learner reads as sentences: the source. */
export const whereOf = card => (card.where || []).map(([, t]) => t);
