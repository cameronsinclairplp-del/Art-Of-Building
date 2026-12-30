// The kind "setting": one box of the Configuration tab, at two values. The engine side is tools/engine/cards/setting.lua.
// {"kind": "setting", "box": "multiplierWitheredStackCount", "picture": "https://…"}
// box is the name that a run uses in ["config", box, value]. The two values come from the options of the control. Gold lesson: S3.2.
import {PICTURE, TEXT, alsoOf, boxNotes, known} from './common.js';
import {full, onAtStart, ordered, pairOf, shares} from './share.js';

export const schema = {required: ['box'], properties: {box: TEXT, picture: PICTURE}};
export const texts = [];
const has = (steps, box) => steps.filter(s => s[0] === 'config' && s[1] === box).map(s => s[2]).pop();
/** The run: every other change of this position, and then the card with the two values. A choose option with the value of the start has no card. */
export const run = (cause, ctx) => {
  const {own, other} = pairOf(ctx), box = s => s[0] === 'config' && s[1] === cause.box;
  if (![...own, ...other].some(box)) throw new Error(`no option of “${ctx.control.label}” changes the box "${cause.box}"`);
  if (has(own, cause.box) === has(other, cause.box)) return null;
  return [...ctx.others, ...own.filter(s => !box(s)), ['card', 'setting', cause.box, own.filter(box), other.filter(box)]];
};

export function card(cause, reading, ctx) {
  const p = reading.card, {tiles, control} = ctx, on = onAtStart(control), off = full(p.now, p.off), start = on ? p.now : off;
  known(tiles, p.now); known(tiles, off);
  const say = w => w === 'empty' && p.empty !== undefined ? `empty (${p.empty})` : w, [a, b] = on ? [p.to, p.from] : [p.from, p.to];
  const d = shares(tiles, p.now, off, start, on), notes = [...(p.empty !== undefined ? [`PoB counts an empty box as ${p.empty} here.`] : []), ...(boxNotes(p.label, tiles, d).notes || [])], more = (p.help || []).slice(1);
  const part = {text: `From ${say(a)} to ${say(b)}`, ...(p.help ? {sub: p.help[0]} : {}), ...(more.length ? {lines: more} : {}), d, also: alsoOf(...ordered(p.now, off, on), ctx), ...(notes.length ? {notes} : {})};
  return {name: p.label, ...(cause.picture ? {picture: cause.picture} : {}), facts: `Configuration tab, under “${p.section}”`,
    title: 'What this box moves', lead: 'A box is one part, so the bars show its whole change.',
    parts: [part], note: 'PoB changed only this box. Each per cent is a share of the number before this change.'};
}
