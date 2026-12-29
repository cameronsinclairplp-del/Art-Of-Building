// The kind "flask": a flask in use, part by part. Each line is a part, and so is the base type. The engine side is tools/engine/cards/flask.lua.
// {"kind": "flask", "slot": "Flask 4", "picture": "https://…"}. "source", "base" and "lines" are the same as in the kind "item". Gold lesson: S4.8.
import {full} from './common.js';
import {KIND, comesOn, headOf, partsOf, schema as item, texts} from './item.js';

export const schema = item;
export {texts};
/** The card puts the tick of the flask on and off itself, so it is the same for a switch and for an option. */
export const run = ({slot}, {others, own}) => [...others, ...own, ['card', 'flask', slot]];
export function card(cause, reading, ctx) {
  const it = reading.card, was = full(it.now, it.was), gain = comesOn(ctx);
  const more = l => l.kind === 'base' ? {sub: `${KIND.base}: ${it.buff.join(', ')}`} : {};
  const parts = partsOf(it, {...ctx, more, unread: true, ...(gain ? {was} : {})}, cause.key);
  return {...headOf(it, cause), ...(cause.source ? {tag: cause.source} : {}),
    title: it.lines.length ? 'What each part gives her' : 'What it gives her', lead: it.lines.length ? 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.' : 'It gives this only while the flask is in use.', parts,
    note: it.lines.length ? 'PoB took each part off alone. So the parts do not add up exactly to the whole flask.' : 'This flask has no prefix and no suffix. So its base type gives all of it.',
    ...(cause.source ? {where: [['Its base type', cause.base], ['Its lines', cause.lines]]} : {})};
}
