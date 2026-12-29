// The page and the pack both name a card here. This file stays small, because the page loads it.
/** The most cards of one diagram that each have their own engine run. */
export const MOST = 64;
/** The name of a card: the control, its option and the number of the card in that option. A switch has one card for both positions, so its option is x.
 * With more than one control, the positions of the others follow: 1-x-0@0-x-1. */
export const causeKey = (controls, n, i, k, at) => `${n}-${controls[n].kind === 'switch' ? 'x' : i}-${k}${controls.length > 1 ? '@' + at.map((x, m) => m === n ? 'x' : x).join('-') : ''}`;
/** How well a card says why a number went up, or down: its largest bar for tile t that goes the same way as the tile, or 0. A card of two builds puts the old thing back, so its bars go the other way. The shares of a plain card have no way. */
export const answers = (card, t, up) => Math.max(0, ...card.parts.map(p => Math.abs(p.d[t]) >= 0.05 && (card.plain || (p.d[t] > 0) === (card.kind === 'build' ? !up : up)) ? Math.abs(p.d[t]) : 0));
