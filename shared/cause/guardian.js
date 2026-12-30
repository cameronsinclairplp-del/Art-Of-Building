// The kind "guardian": the items of the Animate Guardian. One item shows its lines, and more items show one part for each item. The engine side is tools/engine/cards/guardian.lua.
// {"kind": "guardian", "picture": "https://…"}. The items come from the change "guardian" of the option, so the lesson file names none.
// A card of more than one item can have "pictures": {"Leer Cast": "https://…"}, with the name of each item. "Animate Guardian" there is the picture of the card, and "picture" the one of the button too. Gold lesson: S5.4.
import {PICTURE, full, inOrder, moved} from './common.js';
import {KIND, UNREAD, gainsOf} from './item.js';

export const schema = {properties: {picture: PICTURE, pictures: {type: 'object', minProperties: 1, additionalProperties: PICTURE}}};
export const texts = [];
const worn = steps => (steps.find(s => s[0] === 'guardian') || []).slice(1);
/** The numbers at the start of the control come first. A switch that starts with the items on starts, for the card, with them off. */
export const run = (_, {others, own, first, control}) => { const names = worn(own); return names.length ? [...others, ...(worn(first).length ? control.options[0].do || [] : first), ['card', 'guardian', names]] : undefined; };

// PoB shows the numbers of the guardian itself when Animate Guardian is the main skill. They are no part of the damage of her other minions.
const ROWS = [['Hit DPS of the guardian', 'hitDps'], ['Attacks of the guardian each second', 'hitsPerSecond', {digits: 2}], ['Life of the guardian', 'life'], ['Energy shield of the guardian', 'energyShield'], ['Armour of the guardian', 'armour'],
  ...[['fire', 'Fire'], ['cold', 'Cold'], ['lightning', 'Lightning'], ['chaos', 'Chaos']].flatMap(([k, name]) => [[`${name} Resistance of the guardian`, `resist.${k}`, {unit: '%'}], [`${name} Resistance of the guardian above the cap`, `overCap.${k}`, {unit: '%'}]]),
  ['Movement speed of the guardian', 'movementSpeed', {unit: '%', signed: true}]];
const at = (r, path) => path.split('.').reduce((v, k) => v?.[k], r);
const rows = (was, now) => ROWS.flatMap(([label, path, more = {}]) => { const [from, to] = [at(was, path), at(now, path)]; return from === to ? [] : [{label, from, to, ...more}]; });

export function card(cause, reading, {tiles}) {
  const {now: was, none, own, items} = reading.card, empty = full(was, none), picture = (name, src = cause.pictures?.[name]) => src ? {picture: src} : {};
  const lines = i => { const all = full(empty, i.with), mine = full(own, i.own), bare = full(empty, i.bare), bareOwn = full(own, i.bareOwn);
    const parts = i.lines.map(l => ({text: l.text, sub: KIND[l.kind], d: gainsOf(tiles, was, all, full(all, l.without)), also: rows(full(mine, l.own), mine), ...(l.unread ? {notes: [UNREAD]} : {})}));
    const base = {text: i.base, sub: KIND.base, d: gainsOf(tiles, was, bare, empty), also: rows(own, bareOwn)};
    return inOrder(base.d.some(moved) || base.also.length ? [...parts, base] : parts); };
  const lead = 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.', share = 'Each per cent is a share of the number at the start.';
  if (items.length === 1) { const [i] = items; return {name: i.name, ...picture(i.name, cause.picture || cause.pictures?.[i.name]), facts: `Unique ${i.base}, on the Animate Guardian`, title: 'What each part gives', lead, parts: lines(i),
    note: `PoB took each part off alone. ${share} So the parts do not add up exactly to the whole item.`}; }
  return {name: `${items.length} items on the Animate Guardian`, ...picture('Animate Guardian', cause.picture || cause.pictures?.['Animate Guardian']), title: 'What each item gives', lead,
    parts: inOrder(items.map(i => { const does = lines(i).filter(p => p.d.some(moved)).map(p => p.text); return {text: i.name, sub: `Unique ${i.base}`, ...picture(i.name), d: gainsOf(tiles, was, full(empty, i.with), empty), also: does.length ? [] : rows(own, full(own, i.own)), ...(does.length ? {notes: does.map(t => `“${t}”`)} : {})}; })),
    note: `PoB put each item on the guardian alone. ${share} So the items do not add up exactly to all of them.`};
}
