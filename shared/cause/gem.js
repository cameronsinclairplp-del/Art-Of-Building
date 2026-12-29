// The kind "gem": a gem at another level, with "gemLevel", or another main skill, with "main". The engine side is tools/engine/cards/gem.lua.
// {"kind": "gem"}: the gem of the main skill, or the new main skill when the control has the change "main". {"kind": "gem", "gem": "Absolution"}: that gem. {"kind": "gem", "gem": ["Chance to Poison", "Minion Damage"]}: several gems, and each one is a part.
// A bar here is what one part moves on the way from the start of the control to this position. So it has the sign of the tile: a higher level is a gain. The start itself has no card. A switch goes from on to off.
// With "source" and "from", the card says where she gets the gem. Gold lesson: S1.2, for both. S1.3 has the level beside a card of the kind "group".
import {PICTURE, SOURCE, TEXT, alsoOf, full, inOrder, known, moved, movesOf, tile} from './common.js';
import {counted, hers, inSlot, listOf, names, pictureOf} from './gems.js';

export const schema = {properties: {gem: {anyOf: [TEXT, {type: 'array', minItems: 2, uniqueItems: true, items: TEXT}]}, picture: PICTURE, source: SOURCE, from: TEXT}, dependencies: {source: ['from'], from: ['source']}};
export const texts = ['from'];

const MAIN = ['main', 'part', 'minionSkill'];
/** Is this card about the main skill? Only a card that names no gem can be. */
const isMain = (cause, control) => !cause.gem && control.options.some(o => (o.do || []).some(s => s[0] === 'main'));
export function run(cause, {others, own, first, option, start, control}) {
  const change = control.kind === 'switch';
  if (!change && option === start) return null;
  const its = s => isMain(cause, control) ? MAIN.includes(s[0]) : s[0] === 'gemLevel' && (!cause.gem || listOf(cause.gem).includes(s[1]));
  const from = change ? own : first, to = change ? control.options[0].do || [] : own;
  if (![...from, ...to].some(its)) throw new Error(`“${control.label}” does not change ${cause.gem ? `the level of ${names(listOf(cause.gem))}` : 'the main skill or the level of a gem'}`);
  return [...others, ...own.filter(s => !its(s)), ['card', 'gem', listOf(cause.gem), from.filter(its), to.filter(its)]];
}

const kindOf = g => g.support ? '[[Support gem]]' : 'Skill gem';
/** The lines of one gem at two levels. on: a switch shows the line of the level that is on, and a choice shows the line of the level that he chose. */
function levelCard(r, ctx, on) {
  const {tiles} = ctx, here = on ? r.from : r.level, there = on ? r.level : r.from;
  const parts = r.parts.map(p => {
    const now = full(r.now, p.with), [a, b] = on ? [p.from, p.to] : [p.to, p.from], d = movesOf(tiles, r.now, now), also = hers(alsoOf(r.now, now, ctx, `${p.from} ${p.to}`), r.now.minion), say = t => d.some(moved) ? counted(t) : t;
    if (p.kind === 'level') return {text: `Level of the ${r.minion ? 'minion' : 'skill'}: ${a}`, sub: `At gem level ${there}: ${b}`, d, also};
    return p.kind ? {text: p.kind, d, also} : {text: a ? say(a) : `No line “${say(b)}”`, sub: b ? `At gem level ${there}: ${say(b)}` : `At gem level ${there}, the gem has no such line.`, d, also};
  }).filter(p => !/^Level of the/.test(p.text) || p.d.some(moved) || p.also.length);
  return {name: `${r.name}, level ${here}`, facts: `${kindOf(r)}${r.slot ? `,${inSlot(r.slot)}` : ''}`, parts,
    title: on ? `What level ${here} gives her, against level ${there}` : `What changes from level ${there} to level ${here}`, lead: 'The line with the biggest change comes first. Press “Why?” on a number to see only its lines.',
    note: 'PoB changed each line alone. So the parts do not add up exactly to the whole step.'};
}
/** Several gems at two levels: each gem is a part. */
function levelsCard(r, ctx, on) {
  const parts = r.parts.map(p => { const now = full(r.now, p.with), [a, b] = on ? [p.from, p.to] : [p.to, p.from], lines = on ? p.lines : p.linesTo;
    return {text: p.name, picture: pictureOf(p.name), sub: `${p.support ? 'Support gem' : 'Skill gem'}, level ${a}. ${on ? `The switch sets it to level ${b}` : `At the start: level ${b}`}.`, lines, d: movesOf(ctx.tiles, r.now, now), also: hers(alsoOf(r.now, now, ctx, lines.join(' ')), r.now.minion)}; });
  const slots = [...new Set(r.parts.map(p => p.slot))];
  return {name: names(r.parts.map(p => p.name)), ...(on ? {pick: ctx.control.label} : {}), facts: `${r.parts.length} [[${r.parts.every(p => p.support) ? 'support gems' : 'gems'}]]${slots.length === 1 ? inSlot(slots[0]) : ''}`, parts,
    title: on ? 'What the levels of each gem give her' : 'What the new level of each gem changes', lead: 'The gem with the biggest change comes first. Press “Why?” on a number to see only its gems.',
    note: 'PoB changed the level of each gem alone. So the parts do not add up exactly to all of them together.'};
}
/** Another main skill. Its parts are what the two skills do not share: the minion limit, the minion or the skill itself with no support gem, the support gems that stay behind, and the ones that help the new skill. */
function mainCard(r, ctx) {
  const {tiles} = ctx, {old, new: next} = r, now = r.now, then = full(now, next.now), bareOld = full(now, old.bare), bareNew = full(now, next.bare), parts = [];
  const less = {...ctx, leaveOut: [...(ctx.leaveOut || []), 'minion.gemLevel', 'gemLevel', 'gemQuality']};
  // The damage of all minions is one minion times the limit, and the line “Maximum 5 Raised Zombies” belongs to that part. So the limit is a part of its own, and the other parts keep the old limit.
  const limited = (x, limit) => x.minion ? {...x, minion: {...x.minion, limit, all: x.minion.combinedDps * limit}} : x;
  if (now.minion && then.minion && now.minion.limit !== then.minion.limit && tiles.some(t => /^minion\.(limit|all)$/.test(t)))
    parts.push({text: `Active Minion Limit: ${then.minion.limit}`, sub: `With ${old.name}: ${now.minion.limit}`, d: movesOf(tiles, now, limited(now, then.minion.limit)), also: []});
  const same = now.minion && then.minion, a = same ? limited(bareOld, now.minion.limit) : bareOld, b = same ? limited(bareNew, now.minion.limit) : bareNew, [was, is] = same ? [old.minion, next.minion] : [old.name, next.name];
  parts.push({text: same ? `One ${is}` : is, picture: pictureOf(next.name), sub: `In place of ${same ? `one ${was}` : was}, both with no support gem`, lines: parts.length ? next.lines.filter(t => !/^Maximum \d+ /.test(t)) : next.lines, d: movesOf(tiles, a, b), also: alsoOf(a, b, less)});
  for (const g of old.gems) { const x = full(now, g.without); parts.push({text: g.name, picture: pictureOf(g.name), tone: 'gone', sub: `Support gem, level ${g.level}. It helps ${old.name}, and not ${next.name}.`, d: movesOf(tiles, now, x), also: alsoOf(now, x, less)}); }
  for (const g of next.gems) { const x = full(then, g.without); parts.push({text: g.name, picture: pictureOf(g.name), tone: 'new', sub: `Support gem, level ${g.level}. It helps ${next.name}.`, d: movesOf(tiles, x, then), also: alsoOf(x, then, less)}); }
  return {name: next.name, facts: `Skill gem, level ${next.level}${next.slot ? `,${inSlot(next.slot)}` : ''}`, parts,
    title: `What changes with ${next.name} as the main skill`, lead: 'The part with the biggest change comes first. Press “Why?” on a number to see only its parts.',
    note: 'PoB took each support gem out alone. So the parts do not add up exactly to the whole change.'};
}
/** The card, as the page shows it. */
export function card(cause, {card: r}, ctx) {
  known(ctx.tiles.filter(t => !t.startsWith('minion.') || r.now.minion), r.now);
  // All the lines together must be the new level. If not, the gem has a number that no part shows.
  if (r.all !== undefined) for (const t of ctx.tiles) { const [x, y] = [r.to, r.all].map(z => tile(t, full(r.now, z))); if (Math.abs(x - y) > 5e-4 * Math.abs(x)) throw new Error(`the lines of ${r.name} do not explain ${t}: ${y} and not ${x}`); }
  const on = ctx.control.kind === 'switch', {facts, ...made} = {level: levelCard, levels: levelsCard, main: mainCard}[r.what](r, ctx, on), first = r.what === 'main' ? r.new.name : r.what === 'level' ? r.name : r.parts[0].name;
  return {picture: cause.picture ?? pictureOf(first), facts, ...(cause.source ? {tag: cause.source} : {}), ...made, parts: inOrder(made.parts), ...(cause.source ? {where: [['Where she gets it', cause.from]]} : {})};
}
