// The kind "swap": an item takes the place of another one. The lines that leave, the lines that come, and the lines on both. The engine side is tools/engine/cards/swap.lua.
// {"kind": "swap", "slot": "Belt", "picture": "https://…", "old": "https://…"}. picture is the new item, and old the item that leaves. "source", "base" and "lines" are about the new item, as in the kind "item".
// An option that changes a belt and its jewels has one cause for each of them. Gold lesson: S3.7.
import {PICTURE, full, inOrder, moved} from './common.js';
import {KIND, UNREAD, changes, headOf, partsOf, schema as item, texts} from './item.js';

export const schema = {...item, properties: {...item.properties, old: PICTURE}};
export {texts};
/** The old item is in the build at the start, so the start option of this control must change nothing. */
export const run = ({slot}, {others, own, first}) => { if (changes(first).length) throw new Error('a swap card needs a start option with no changes'); return [['card', 'swap', slot, changes(others), changes(own)]]; };
const round = x => Math.round(x * 100) / 100;
const SOCKETS = 'A gem in a socket of its own colour has more quality. PoB keeps the gems when the item goes. In the game, she must move them.', NET = 'Its bars are what it gives on the new item, less what it gave on the old one.';
/** One part for a line that both items have, or for a base type that both items have: what is new, less what is gone. */
function onBoth(p, q) {
  const d = q.d.map((x, i) => round(x + p.d[i])), moves = d.some(moved), facts = x => x.sub.split(': ').slice(2).join(': '), [was, is] = [facts(p), facts(q)];
  if (q.kind !== 'base') return {text: q.text, sub: 'On both items', d, also: [], notes: [...(q.notes?.includes(UNREAD) ? [UNREAD] : []), ...(moves ? [NET] : [])]};
  const amount = (x, label) => x.gives?.rows.find(r => r.label === label)?.value || 0, rows = [...new Map([...(p.gives?.rows || []), ...(q.gives?.rows || [])].map(r => [r.label, r])).values()];
  return {text: q.text, sub: `Base type of both items${was === is ? '' : `. Before: ${was}. Now: ${is}`}`, d, also: rows.map(({value: _, ...r}) => ({...r, label: `${r.label} from this part`, from: amount(p, r.label), to: amount(q, r.label)})).filter(r => r.from !== r.to),
    notes: [...(moves ? [NET] : []), ...(q.notes?.includes(SOCKETS) ? [SOCKETS] : [])]};
}
export function card(cause, reading, ctx) {
  const {now, old, new: it} = reading.card, picture = p => cause.old && cause.picture && cause.old !== cause.picture ? {picture: p} : {};
  const read = (x, at, word, tone, p) => partsOf({...x, now: at}, {...ctx, was: now, unread: true, more: (l, part) => ({kind: l.kind, sub: `${word}: ${l.kind === 'base' ? part.sub.replace('Base', 'base') : KIND[l.kind].replace(/:.*/, '').toLowerCase()}`, tone, ...picture(p), ...(l.kind === 'base' ? {notes: part.notes && [SOCKETS]} : {})})}, tone === 'new' ? cause.key : undefined);
  const comes = read(it, full(now, it.now), 'Comes', 'new', cause.picture);
  // A line of the old item goes away, so its gain turns into a loss: the same amount with a minus, and "from … to …" the other way.
  const leaves = old ? read(old, now, 'Leaves', 'gone', cause.old).map(p => ({...p, d: p.d.map(x => x ? -x : 0), also: p.also.map(({from, to, need: _, ...a}) => ({...a, from: to, to: from}))})) : [];
  const both = [], same = (p, q, exact) => q.text === p.text && (exact ? q.kind === p.kind : q.kind !== 'base' && p.kind !== 'base');
  for (const exact of [true, false]) for (const p of [...leaves]) { const q = comes.find(c => same(p, c, exact)); if (!q) continue;
    comes.splice(comes.indexOf(q), 1); leaves.splice(leaves.indexOf(p), 1); both.push(onBoth(p, q)); }
  const parts = inOrder([...comes, ...leaves, ...both]).map(({kind: _, ...p}) => p);
  return {...headOf(it, cause), ...(cause.source ? {tag: cause.source} : {}), from: old ? headOf(old, {picture: cause.old}) : {name: 'An empty slot'},
    title: 'What comes, and what leaves', lead: 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.', parts,
    note: 'PoB took each part off alone: the old item before the swap, and the new one after it. A bar is a share of the number before the swap. So the parts do not add up exactly to the whole change.',
    ...(cause.source ? {where: [['Its base type', cause.base], ['Its lines', cause.lines]]} : {})};
}
