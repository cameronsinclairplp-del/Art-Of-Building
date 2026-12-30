// The kind "point": one point of the passive tree, line by line, with the small points that lead to it. The engine side is tools/engine/cards/point.lua.
// {"kind": "point", "point": "Commander of Darkness", "picture": "https://…"}
// point is the name of the point as PoB writes it, or its number. The clicks come from the options of the control. Gold lesson: S2.4.
import {PICTURE, TEXT, alsoOf, inOrder, known} from './common.js';
import {full, onAtStart, ordered, pairOf, shares} from './share.js';

export const schema = {required: ['point'], properties: {point: {anyOf: [TEXT, {type: 'integer'}]}, picture: PICTURE}};
export const texts = [];
/** The run: the changes of the other controls, and then the card with the clicks of both positions. The start of a choose control has no card: it is what the others stand against. */
export const run = (cause, ctx) => {
  if (ctx.control.kind !== 'switch' && ctx.option === ctx.start) return null;
  const {own, other} = pairOf(ctx);
  return [...ctx.others, ['card', 'point', cause.point, own, other]];
};

const count = n => `${n} ${n === 1 ? 'point' : 'points'}`;
export function card(cause, reading, ctx) {
  const p = reading.card, {tiles, control} = ctx, on = onAtStart(control, p.which), off = full(p.now, p.off), start = on ? p.now : off;
  known(tiles, p.now); known(tiles, off);
  const parts = p.lines.map(l => { const without = full(p.now, l.without), notes = l.unread ? ['PoB does not know this line, so it does not count it.'] : l.box ? [`PoB counts this line only after a change in the Configuration tab: the box “${l.box}”.`] : [];
    return {text: l.text, sub: l.small ? `The small point before it: ${l.of}` : `The ${p.type === 'Normal' ? 'point' : p.type.toLowerCase()} itself`, d: shares(tiles, p.now, without, start, on), also: alsoOf(...ordered(p.now, without, on), ctx, l.text), ...(notes.length ? {notes} : {})}; });
  const small = p.points - 1;
  return {name: p.name, ...(cause.picture ? {picture: cause.picture} : {}), facts: `${p.type}${p.ascendancy ? ` of the ${p.ascendancy}` : ''}`,
    needs: `Costs ${p.ascendancy ? `${p.points} ascendancy ${p.points === 1 ? 'point' : 'points'}` : count(p.points)}${small ? `: ${count(small)} on the way, and this one` : ''}`,
    title: 'What each line gives', lead: 'The line with the biggest change comes first. Press “Why?” on a number to see only its lines.',
    parts: inOrder(parts), note: `PoB took each line off alone. Each per cent is a share of the number ${on ? 'with this point' : 'without this point'}. The lines do not add up exactly to the whole point.`};
}
