// What every kind of cause card uses. docs/PATTERNS.md, "A cause card", has the contract of a kind.
import {look} from '../numbers.js';

/** How far a number moved, in per cent. A number that starts at zero has no per cent. */
export const pct = (now, was) => was ? Math.round((now / was - 1) * 1e4) / 100 : 0;
/** The page shows a move from 0.05% on. A smaller one is "no change", so it is no bar. */
export const moved = p => Math.abs(p) >= 0.05;

const isBranch = v => v && typeof v === 'object' && !Array.isArray(v);
/** A whole reading again. The engine writes the first reading of a card in full, and each other one only as what differs. false: that number is gone. */
export function full(now, diff) {
  const out = {...now};
  for (const [k, v] of Object.entries(isBranch(diff) ? diff : {})) if (v === false) delete out[k]; else out[k] = isBranch(v) && isBranch(now[k]) ? full(now[k], v) : v;
  return out;
}
/** The number of one tile in a reading. A number that is gone counts as zero: the build has no minion, or no such row. */
export const tile = (path, reading) => { try { return look(`r.${path}`, {r: reading}); } catch { return 0; } };
/** The moves of a part, one for each tile: from the reading with the part to the reading without it. */
export const movesOf = (tiles, now, without) => tiles.map(t => pct(tile(t, without), tile(t, now)));
/** Every tile must have a number in the reading of the card. If not, a bar would say "no change" where nobody looked. */
export const known = (tiles, now) => tiles.forEach(t => look(`the card.${t}`, {'the card': now}));

const at = (r, path) => path.split('.').reduce((v, k) => v?.[k], r);
const ELEMENTS = [['fire', 'Fire'], ['cold', 'Cold'], ['lightning', 'Lightning'], ['chaos', 'Chaos']];
/** What one part moves besides the tiles: a list of {label, from, to}. was and now are two readings of the engine, with the part and without it. text is the line of the part.
 * leaveOut: the numbers that no card of this cause may show, because a question asks for one of them. */
export function alsoOf(was, now, {tiles, leaveOut = []}, text = '') {
  const out = [];
  const put = (label, path, more = {}) => { const [a, b] = [at(was, path), at(now, path)]; if (typeof a === 'number' && typeof b === 'number' && a !== b && !tiles.includes(path) && !leaveOut.includes(path)) out.push({label, from: a, to: b, ...more}); return a !== b; };
  if (was.minion) { put(`Gem level of ${was.minion.skill}`, 'minion.gemLevel'); put('Life of one minion', 'minion.life'); } else put(`Gem level of ${was.skill}`, 'gemLevel');
  put(`Quality of ${was.skill}`, 'gemQuality', {unit: '%'});
  // The names of the side bar of PoB, so that he finds the rows there. A shield gives block with its base type, and that can be the largest part of an Effective Hit Pool.
  put('Block Chance', 'block', {unit: '%'}); put('Spell Block Chance', 'spellBlock', {unit: '%'}); put('Spell Suppression Chance', 'spellSuppression', {unit: '%'});
  put('Energy shield', 'energyShield');
  // Dexterity gives a little evasion. That row helps nobody, so armour and evasion show only for a part that names them.
  for (const [k, name] of [['armour', 'Armour'], ['evasion', 'Evasion']]) if (text.includes(name)) put(name, k);
  // A resistance that moves also moves the maximum hit of its damage type. Above the cap, only the part above the cap moves.
  for (const [k, name] of ELEMENTS) { if (put(`${name} Resistance`, `resist.${k}`, {unit: '%'})) put(`${name} maximum hit`, `maxHit.${k}`); else put(`${name} Resistance above the cap`, `overCap.${k}`, {unit: '%'}); }
  for (const [k, name] of [['str', 'Strength'], ['dex', 'Dexterity'], ['int', 'Intelligence']]) put(name, k, now[k] < now[`${k}Needed`] ? {need: now[`${k}Needed`]} : {});
  put('Mana', 'mana'); put('Mana regeneration each second', 'manaRegenPerSecond', {digits: 1}); put('Movement speed', 'movementSpeed', {unit: '%', signed: true});
  // A part with no bar and no row above can still move a row of PoB's side bar. Then the card says that row, with the name that PoB gives it.
  if (!out.length && !movesOf(tiles, was, now).some(moved)) for (const [side, whose] of [['side', ''], ['minionSide', ' of one minion']])
    for (const label of new Set([...Object.keys(was[side] || {}), ...Object.keys(now[side] || {})])) { const [a, b] = [was[side]?.[label] || 0, now[side]?.[label] || 0]; if (out.length < 3 && a !== b && !leaveOut.includes(label) && (!a || moved(pct(b, a)))) out.push({label: label + whose, from: a, to: b}); }
  return out;
}

/** PoB works out the Effective Hit Pool with the hits of the enemy that the Configuration tab names. A boss hits harder, and more damage of one hit does not make her stronger. So a box that names another enemy says it. */
export const boxNotes = (box, tiles, d) => box === 'Is the enemy a Boss?' && moved(d[tiles.indexOf('effectiveHitPool')] || 0) ? {notes: ['PoB measures this pool with the hits of the chosen enemy. So this box does not make her tougher.']} : {};

/** The largest move of a part. */
const size = p => Math.max(0, ...p.d.map(Math.abs));
const says = p => Number(p.also.length > 0 || p.gives?.rows.length > 0);
/** The parts in the order of their largest move. */
export const inOrder = parts => parts.sort((a, b) => size(b) - size(a) || says(b) - says(a));

/** What the base type of an item gives her: a list of {label, value}. bare and off are two readings of the engine: the item with no modifier, and the empty slot.
 * These are amounts, and not "from … to …": the item with no modifier is a state that he never sees in PoB, so its numbers would only confuse him.
 * They are her numbers. Her passive tree can make them larger than the text of the item, and some points work only with a shield: then a shield gives resistance too. */
export function givesOf(bare, off) {
  const out = [];
  const say = (label, value, more = {}) => { if (Number.isFinite(value) && Math.abs(value) >= (more.digits ? 0.05 : 0.5)) out.push({label, value, ...more}); };
  const put = (label, path, more) => say(label, at(bare, path) - at(off, path), more);
  put(`Quality of ${bare.skill}`, 'gemQuality', {unit: '%'});
  put('Block Chance', 'block', {unit: '%'}); put('Spell Block Chance', 'spellBlock', {unit: '%'}); put('Spell Suppression Chance', 'spellSuppression', {unit: '%'});
  put('Energy shield', 'energyShield'); put('Armour', 'armour'); put('Evasion', 'evasion');
  // A resistance with its part above the cap, so the amount is the same whether she is at the cap or not. Three equal amounts are one row.
  const res = ELEMENTS.map(([k, name]) => [name, bare.resist[k] + bare.overCap[k] - off.resist[k] - off.overCap[k]]), [fire, cold, lightning] = res;
  if (fire[1] && fire[1] === cold[1] && cold[1] === lightning[1]) { say('Fire, Cold and Lightning Resistance', fire[1], {unit: '%'}); res.splice(0, 3); }
  for (const [name, v] of res) say(`${name} Resistance`, v, {unit: '%'});
  put('Mana regeneration each second', 'manaRegenPerSecond', {digits: 1}); put('Movement speed', 'movementSpeed', {unit: '%'});
  return out;
}

/** Every kind takes this field too. The gate adds it to the schema of the kind. */
export const EVERY = {leaveOut: {type: 'array', minItems: 1, items: {type: 'string', minLength: 1}}};
// The fields of a cause that more than one kind has. A kind puts them in its own schema.
export const TEXT = {type: 'string', minLength: 1};
export const PICTURE = {type: 'string', pattern: '^https://(web\\.poecdn\\.com|cdn\\.poedb\\.tw|www\\.poewiki\\.net/images)/'};
/** Her source, as builds/README.md names it. */
export const SOURCE = {enum: ['Drop', 'Vendor', 'Vendor recipe', 'Quest', 'Crafting bench', 'Craft']};
