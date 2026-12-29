// The kind "item": one item, part by part. Each modifier is a part, and so is the base type. The engine side is tools/engine/cards/item.lua.
// {"kind": "item", "slot": "Helmet", "picture": "https://…", "key": "+1 to Level of all Minion Skill Gems", "source": "Craft", "base": "…", "lines": "…"}
// Gold lessons: S1.1 with the sources, S0.2 without them.
import {show} from '../numbers.js';
import {PICTURE, SOURCE, TEXT, alsoOf, full, givesOf, inOrder, known, movesOf, tile} from './common.js';

/** source, base and lines come together: a lesson about where items come from has all three, and another lesson has none. */
export const schema = {required: ['slot'], properties: {slot: TEXT, picture: PICTURE, key: TEXT, source: SOURCE, base: TEXT, lines: TEXT},
  dependencies: {source: ['base', 'lines'], base: ['source', 'lines'], lines: ['source', 'base']}};
/** The fields that he reads as text. The gate counts their words, and the pack puts the numbers in. */
export const texts = ['base', 'lines'];
/** The run: the build with the item on, then the reading of the card. A switch puts the item on with its second option. */
export const run = (cause, {others, on}) => [...others, ...on, ['card', 'item', cause.slot]];

const KIND = {base: 'Base type', enchant: 'Enchantment', implicit: 'Implicit modifier: it comes with the base type', prefix: 'Prefix', suffix: 'Suffix', bench: 'Crafting bench', modifier: 'Modifier'};
const DEFENCES = [['Armour', 'Armour'], ['Evasion', 'Evasion Rating'], ['EnergyShield', 'Energy Shield'], ['Ward', 'Ward'], ['BlockChance', 'Chance to Block', '%']];
/** The parts of an item from its reading: each line, then the base type. */
export function partsOf(it, ctx, key) {
  const {tiles} = ctx;
  known(tiles, it.now);
  const parts = it.lines.map(l => { const without = full(it.now, l.without); return {text: l.text, sub: KIND[l.kind], ...(key === l.text ? {chosen: 'She chose this line'} : {}), d: movesOf(tiles, it.now, without), also: alsoOf(it.now, without, ctx, l.text)}; });
  if (key && !parts.some(p => p.chosen)) throw new Error(`the item in this slot has no line "${key}". Its lines are: ${it.lines.map(l => l.text).join(' / ')}`);
  // What the base type gives without any modifier: its defences and its sockets. A ring has neither, so it has no such part.
  // Its facts are the numbers of the item with no modifier. The text of the item in PoB shows them with its own modifiers, so a body armour shows more there.
  // Its move is a share of the number that she has now, as the move of a line is. So its bar compares with the bars of the lines, and the parts add up nearly to the whole item.
  const bare = full(it.now, it.bare), off = full(it.now, it.off), def = it.bareDefence || {}, share = t => { const n = tile(t, it.now); return n ? Math.round((tile(t, off) - tile(t, bare)) / n * 1e4) / 100 : 0; };
  const facts = [...DEFENCES.filter(([k]) => def[k]).map(([k, name, unit = '']) => `${name} ${show(def[k])}${unit}`), ...(it.sockets ? [`Sockets ${it.sockets}`] : [])], gives = givesOf(bare, off);
  const base = {text: it.base, sub: `${KIND.base}${facts.length ? `: ${facts.join(', ')}` : ''}`, d: tiles.map(share), also: [],
    ...(gives.length ? {gives: {title: 'For her, this base type gives:', rows: gives, foot: 'These are her numbers, so they can differ from the text of the item.'}} : {}),
    ...(it.sockets ? {notes: ['A gem in a socket of its own colour has more quality. PoB keeps the gems of an empty slot, so they lose only that quality. In the game, these gems stop.']} : {})};
  if (base.d.some(Boolean) || gives.length) parts.push(base);
  return inOrder(parts);
}
/** The head of the card of an item. */
export function headOf(it, cause) {
  const needs = [it.levelNeeded && `level ${it.levelNeeded}`, it.strNeeded && `${it.strNeeded} Strength`, it.dexNeeded && `${it.dexNeeded} Dexterity`, it.intNeeded && `${it.intNeeded} Intelligence`].filter(Boolean);
  const rarity = it.rarity[0] + it.rarity.slice(1).toLowerCase();
  return {name: it.name, ...(cause.picture ? {picture: cause.picture} : {}), facts: `${rarity} ${it.base}, [[item level]] ${it.itemLevel}`, ...(needs.length ? {needs: `Needs ${needs.join(', ')}`} : {})};
}
/** The card, as the page shows it. */
export function card(cause, reading, ctx) {
  const it = reading.card;
  return {...headOf(it, cause), ...(cause.source ? {tag: cause.source} : {}),
    title: 'What each part gives her', lead: 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.',
    parts: partsOf(it, ctx, cause.key), note: 'PoB took each part off alone. So the parts do not add up exactly to the whole item.',
    ...(cause.source ? {where: [['Its base type', cause.base], ['Its lines', cause.lines]]} : {})};
}
