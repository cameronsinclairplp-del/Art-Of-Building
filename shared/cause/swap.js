// The kind "swap": an item takes the place of another one. The lines that leave, the lines that come, and the lines on both. The engine side is tools/engine/cards/swap.lua.
// {"kind": "swap", "slot": "Belt", "picture": "https://…", "old": "https://…"}. picture is the new item, and old the item that leaves. "source", "base" and "lines" are about the new item, as in the kind "item".
// An option that changes a belt and its jewels has one cause for each of them. Gold lesson: S3.7.
import {PICTURE, alsoOf, full, inOrder} from './common.js';
import {KIND, UNREAD, changes, fromZero, gainsOf, headOf, partsOf, schema as item, texts} from './item.js';

export const schema = {...item, properties: {...item.properties, old: PICTURE}};
export {texts};
/** The old item is in the build at the start, so the start option of this control must change nothing. */
export const run = ({slot}, {others, own, first}) => { if (changes(first).length) throw new Error('a swap card needs a start option with no changes'); return [['card', 'swap', slot, changes(others), changes(own)]]; };
const SOCKETS = 'A gem in a socket of its own colour has more quality. PoB keeps the gems when the item goes. In the game, she must move them.', SAME = 'It is on both items, so it is no cause of the change.';
/** One part for a line that both items have: it did not change, so it moves nothing. A base type of both items moves only what its sockets and its quality change.
 * without: the numbers with the new item, but with the sockets and the quality of the old one. */
function onBoth(p, q, ctx, was, now, without) {
  const {tiles} = ctx;
  const facts = x => x.sub.split(': ').slice(2).join(': '), [old, is] = [facts(p), facts(q)];
  if (q.kind !== 'base') return {text: q.text, sub: 'On both items', d: tiles.map(() => 0), also: [], notes: [SAME, ...(q.notes?.includes(UNREAD) ? [UNREAD] : [])]};
  const d = gainsOf(tiles, was, now, without), also = old === is ? [] : alsoOf(without, now, ctx);
  return {text: q.text, sub: `Base type of both items${old === is ? '' : `. Before: ${old}. Now: ${is}`}`, d, also, ...(old === is ? {notes: [SAME]} : q.notes?.includes(SOCKETS) ? {notes: [SOCKETS]} : {})};
}
export function card(cause, reading, ctx) {
  const {now, old, new: it} = reading.card, picture = p => cause.old && cause.picture && cause.old !== cause.picture ? {picture: p} : {};
  const read = (x, at, word, tone, p) => partsOf({...x, now: at}, {...ctx, was: now, unread: true, more: (l, part) => ({kind: l.kind, sub: `${word}: ${l.kind === 'base' ? part.sub.replace('Base', 'base') : l.kind === 'added' ? 'implicit modifier, not from its base type' : KIND[l.kind].replace(/:.*/, '').toLowerCase()}`, tone, ...picture(p), ...(l.kind === 'base' ? {notes: part.notes && [SOCKETS]} : {})})}, tone === 'new' ? cause.key : undefined);
  const comes = read(it, full(now, it.now), 'Comes', 'new', cause.picture);
  // An attribute that falls below what she needs says how much she needs.
  const after = full(now, it.now), needs = label => { const k = {Strength: 'str', Dexterity: 'dex', Intelligence: 'int'}[label]; return k && after[k] < after[`${k}Needed`] ? {need: after[`${k}Needed`]} : {}; };
  // A line of the old item goes away, so its gain turns into a loss: the same amount with a minus, and "from … to …" the other way.
  const leaves = old ? read(old, now, 'Leaves', 'gone', cause.old).map(p => ({...p, d: p.d.map(x => x ? -x : 0), also: p.also.map(({from, to, need: _, ...a}) => ({...a, from: to, to: from, ...needs(a.label)}))})) : [];
  const both = [], same = (p, q, exact) => q.text === p.text && (exact ? q.kind === p.kind : q.kind !== 'base' && p.kind !== 'base');
  for (const exact of [true, false]) for (const p of [...leaves]) { const q = comes.find(c => same(p, c, exact)); if (!q) continue;
    comes.splice(comes.indexOf(q), 1); leaves.splice(leaves.indexOf(p), 1); both.push(onBoth(p, q, ctx, now, full(now, it.now), full(full(now, it.now), reading.card.same))); }
  const parts = inOrder([...comes, ...leaves, ...both]).map(({kind: _, ...p}) => p);
  return {...headOf(it, cause), ...(cause.source ? {tag: cause.source} : {}), from: old ? headOf(old, {picture: cause.old}) : {name: 'An empty slot'},
    title: 'What comes, and what leaves', lead: 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.', parts,
    note: `PoB took each part off alone: the old item before the swap, and the new one after it. Each per cent is a share of the number before the swap.${fromZero(ctx.tiles, now, full(now, it.now))} So the parts do not add up exactly to the whole change.`,
    ...(cause.source ? {where: [['Its base type', cause.base], ['Its lines', cause.lines]]} : {})};
}
