// The bars of the kinds "point", "setting" and "build": a thing that is not there in one position of the control.
import {full, tile} from './common.js';

/** Two positions of a control: the one of this card, and the one that it stands against. A choose option stands against the start of its control. A switch has one card for both positions, and it is about the second one. */
export const pairOf = ({own, first, control}) => control.kind === 'switch' ? {own: control.options[1].do || [], other: control.options[0].do || []} : {own, other: first};
/** Is the thing of the card there at the start of the control? A tile compares with that start. */
export const onAtStart = (control, which = 1) => (control.kind === 'switch' && (control.start || 0) === 1) === (which === 1);
/** The bars: how far each tile moves by this part, as a share of the number that the tile starts from. So a bar compares with the per cent on its tile.
 * now has the part and without has not. start is the reading at the start of the control. on: the part is there at the start, so its bar is what the control takes away.
 * A number that starts at zero has no per cent. Then the bar is full. */
export const shares = (tiles, now, without, start, on) => tiles.map(t => {
  const [a, b, s] = [now, without, start].map(r => tile(t, r)), d = on ? b - a : a - b;
  return s ? Math.round(d / Math.abs(s) * 1e4) / 100 : 100 * Math.sign(d);
});
/** A reading of the engine and the one that it stands against, in the order of the control: before, after. */
export const ordered = (now, without, on) => on ? [now, without] : [without, now];
export {full};
