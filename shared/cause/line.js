// The kind "line": the lines of one item that a control puts on or takes off. The card is the card of the whole item. The lines of the control have a mark, and a line that is not on the item now is pale.
// {"kind": "line", "slot": "Weapon 1", "picture": "https://…"}. "source", "base" and "lines" are the same as in the kind "item".
// The lesson file names no line: the card finds them from the changes of the control. The engine side is tools/engine/cards/line.lua. Gold lesson: S4.2.
import {full} from './common.js';
import {changes, comesOn, fromZero, headOf, partsOf, schema as item, texts} from './item.js';

export const schema = item;
export {texts};
/** The run gives the changes to the card, because the card also reads the item before them. A switch compares with its other position. A choice compares with the option before it, so a craft marks what is new at each step. */
export const run = ({slot}, {others, own, first, option, control}) => {
  const ref = control.kind === 'switch' ? control.options[0] : control.options[option - 1];
  return [['card', 'line', slot, ...[others, own, ref ? ref.do : own, first].map(changes)]];
};
export function card(cause, reading, ctx) {
  const {item: it, absent, fresh, was} = reading.card, sw = ctx.control.kind === 'switch', gain = comesOn(ctx);
  // The base type is a part only when the item is new at this step. If not, no position of the control moves it.
  const more = l => l.mine || l.kind === 'base' ? {chosen: sw ? 'This switch' : 'New at this step', ...(gain ? {tone: 'new'} : {})} : {};
  const parts = partsOf(it, {...ctx, more: l => ({kind: l.kind, ...more(l)}), unread: true, ...(gain ? {was: full(it.now, was)} : {})}, cause.key).filter(p => fresh || p.kind !== 'base').map(({kind: _, ...p}) => p);
  // Two switches can each hold a line of the same item, so the small button of the card says which line.
  return {...headOf(it, cause), ...(sw ? {pick: ctx.control.label} : {}), ...(cause.source ? {tag: cause.source} : {}),
    title: 'What each line gives her', lead: 'The line with the biggest change comes first. Press “Why?” on a number to see only its lines.',
    parts: [...parts, ...absent.map(l => ({text: l.text, sub: 'Not on the item now', tone: 'absent', d: ctx.tiles.map(() => 0), also: []}))],
    note: `PoB took each line off alone. ${gain ? `Each per cent is a share of the number ${sw ? 'with this switch off' : 'at the start'}.${fromZero(ctx.tiles, full(it.now, was), it.now)} ` : ''}So the lines do not add up exactly.`,
    ...(cause.source ? {where: [['Its base type', cause.base], ['Its lines', cause.lines]]} : {})};
}
