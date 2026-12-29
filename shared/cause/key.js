// The page and the pack both name a card here. This file stays small, because the page loads it.
/** The most cards of one diagram that each have their own engine run. */
export const MOST = 64;
/** The name of a card: the control, its option and the number of the card in that option. A switch has one card for both positions, so its option is x.
 * With more than one control, the positions of the others follow: 1-x-0@0-x-1. */
export const causeKey = (controls, n, i, k, at) => `${n}-${controls[n].kind === 'switch' ? 'x' : i}-${k}${controls.length > 1 ? '@' + at.map((x, m) => m === n ? 'x' : x).join('-') : ''}`;
