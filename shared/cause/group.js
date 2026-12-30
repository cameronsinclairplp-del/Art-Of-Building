// The kind "group": gems of one socket group go off or come on, with "gemOff", "gemOn" or "swapGem". Each gem is a part. The engine side is tools/engine/cards/group.lua.
// {"kind": "group", "gem": "Minion Life"} or {"kind": "group", "gem": ["Void Manipulation", "Minion Damage"]}. gem names every gem that the control changes. After a swap it is the gem that comes in.
// With "source" and "from", the card says where she gets the gem: {"source": "Quest", "from": "…"}.
// Gold lessons: S0.5 with one gem for each option, S1.3 with several gems on a slide.
import {PICTURE, SOURCE, TEXT, alsoOf, full, inOrder, known, moved, movesOf} from './common.js';
import {hers, inSlot, listOf, names, pictureOf} from './gems.js';

export const schema = {required: ['gem'], properties: {gem: {anyOf: [TEXT, {type: 'array', minItems: 1, uniqueItems: true, items: TEXT}]}, picture: PICTURE, source: SOURCE, from: TEXT}, dependencies: {source: ['from'], from: ['source']}};
export const texts = ['from'];

const STEPS = ['gemOff', 'gemOn', 'swapGem'];
/** The changes of a position that this card is about. The other changes of the same position belong to the run before the card. */
const mine = (cause, steps) => steps.filter(s => STEPS.includes(s[0]) && listOf(cause.gem).includes(s[0] === 'swapGem' ? s[2] : s[1]));
/** The card reads each gem out alone, so all of them are in when it starts. A gem that takes the place of another one goes in on the card, so that both are parts. */
export function run(cause, {others, own, control}) {
  const all = control.options.flatMap(o => mine(cause, o.do || []));
  for (const g of listOf(cause.gem)) if (!all.some(s => g === (s[0] === 'swapGem' ? s[2] : s[1]))) throw new Error(`“${control.label}” does not change the gem ${g}`);
  const its = mine(cause, own), swaps = its.filter(s => s[0] === 'swapGem');
  return [...others, ...own.filter(s => !its.includes(s)), ['card', 'group', listOf(cause.gem), ...(swaps.length ? [swaps] : [])]];
}

/** What a support gem gives to the skill that it helps, when that is not the main skill: rows "from … to …" with the name of that skill or its minion. */
function ownRows({own}, leaveOut = []) {
  if (!own) return [];
  const out = [], {skill, minion, from, to} = own, put = (label, a, b, more = {}) => { if (typeof b === 'number' && !leaveOut.includes(label)) out.push({label, from: a || 0, to: b, ...more}); };
  if (minion) {
    put(`Hit DPS of one ${minion}`, from.minion?.hitDps, to.minion?.hitDps); put(`Life of one ${minion}`, from.minion?.life, to.minion?.life);
    put(`Chance to poison of one ${minion}`, from.minion?.poisonChance, to.minion?.poisonChance, {unit: '%'});
  } else put(`Hit DPS of ${skill}`, from.hitDps, to.hitDps);
  if (out.length) return out;
  // Nothing of the skill itself moves. Then the card names what the gem costs, with the label of the side bar of PoB. A cost for each second is the same news again.
  for (const [label, b] of Object.entries(to.side || {})) if (out.length < 2 && !/per second$/.test(label)) put(/ Cost$/.test(label) ? `${label} of ${skill}` : label, from.side?.[label], b === false ? 0 : b);
  return out;
}
/** One gem as a part. now: the numbers with it, off: the numbers with only this gem out. comes: a swap puts this gem in, so its bars and rows go the other way: from the group without it to the group with it. */
function partOf(g, now, off, ctx, main, mark, comes = false) {
  const {tiles} = ctx, helps = g.supports || [], [a, b] = comes ? [off, now] : [now, off], d = movesOf(tiles, a, b);
  let also = hers(alsoOf(a, b, ctx, g.lines.join(' ')), now.minion);
  if (!d.some(moved)) { const its = ownRows(g, ctx.leaveOut).map(r => comes ? {...r, from: r.to, to: r.from} : r); also = [...its, ...also.filter(a => !its.some(r => r.label === a.label))]; }
  const kind = `${g.support ? 'Support gem' : 'Skill gem'}, level ${g.level}${g.quality ? `, quality ${g.quality}` : ''}`, other = names(helps);
  return {text: g.name, picture: pictureOf(g.name), sub: !g.support || helps.includes(main) ? kind : other ? `${kind}. It helps ${other}, and not ${main}.` : `${kind}. It helps no skill here.`,
    // The multiplier raises the cost, so it stands here only when a tile shows the cost.
    lines: [...g.lines, ...(g.cost && tiles.includes('manaCostPerSecond') ? [`Cost & Reservation Multiplier: ${g.cost}%`] : [])], ...mark, d, also};
}
/** The card, as the page shows it. */
export function card(cause, {card: r}, ctx) {
  const {tiles, option, control} = ctx, wanted = listOf(cause.gem), changed = r.gems.filter(g => g.changed), steps = control.options.map(o => mine(cause, o.do || []));
  known(tiles, r.now);
  const out = i => new Set(steps[i].filter(s => s[0] === 'gemOff').map(s => s[1])), off = out(option), before = out(control.start || 0), swapped = new Set(steps[option].filter(s => s[0] === 'swapGem').map(s => s[2]));
  const mark = name => control.kind === 'switch' ? {chosen: swapped.has(name) ? 'The switch puts this gem in' : 'The switch takes this gem out'}
    : off.has(name) ? {chosen: 'This gem is out', tone: 'gone'} : swapped.has(name) || before.has(name) ? {chosen: 'This gem comes in', tone: 'new'} : {};
  const parts = r.gems.map(g => partOf(g, r.now, full(r.now, g.without), ctx, r.main, g.changed ? mark(g.name) : {}, Boolean(g.changed && swapped.has(g.name))));
  for (const g of r.left || []) parts.push(partOf(g, full(r.now, g.now), full(r.now, g.without), ctx, r.main, {chosen: 'This gem leaves', tone: 'gone'}));
  inOrder(parts);
  const one = wanted.length === 1 && changed[0], supports = r.gems.filter(g => g.support), helped = [...new Set(supports.flatMap(g => g.supports))], main = helped.includes(r.main);
  // The skills that are not the main skill, and that the engine read for this card.
  const read = [...new Set(r.gems.flatMap(g => g.own ? [g.own.skill] : []))];
  // Several gems have one name when they are all the support gems of a skill.
  const every = !one && changed.length === supports.length && helped.length === 1, slot = inSlot(changed[0].slot), apart = supports.length > 0 && !main && one.support;
  const linked = changed.every(g => g.support) && helped.length ? `, linked with ${names(helped)}` : '';
  return {name: every ? `The support gems of ${helped[0]}` : names(wanted), picture: cause.picture ?? pictureOf(every ? helped[0] : wanted[0]),
    facts: one ? `${one.support ? '[[Support gem]]' : 'Skill gem'}, level ${one.level}${slot && `,${slot}`}${linked}` : `${changed.length} [[support gems]]${slot}${every ? '' : linked}`,
    ...(cause.source ? {tag: cause.source} : {}), ...(r.left?.length ? {from: {name: names(r.left.map(g => g.name)), ...(r.left.length === 1 ? {picture: pictureOf(r.left[0].name), facts: `${r.left[0].support ? '[[Support gem]]' : 'Skill gem'}, level ${r.left[0].level}`} : {})}} : {}),
    title: parts.length === 1 ? 'What this gem gives her' : main ? 'What each support gem gives her' : apart ? 'The support gems of this group' : 'What each gem gives her',
    lead: apart ? `The numbers above are for ${r.main}. No gem of this group helps it.` : parts.length > 1 ? 'The gem with the biggest change comes first. Press “Why?” on a number to see only its gems.' : 'PoB took this gem out, and read the numbers again.',
    parts, note: apart && read.length ? `PoB took each gem out alone. It read the numbers of ${names(read)} with that skill as the main skill.` : parts.length > 1 ? 'PoB took each gem out alone, with the others in. ' + (swapped.size ? '' : 'Each per cent is a share of the number with that gem in. ') + 'So the parts do not add up exactly to all of them together.' + (swapped.size ? ' The gem that comes in shows what it adds to the other gems. Its per cent is a share of the number just before it came in. Each other gem shows what goes when it leaves.' : '') : 'All the other gems stayed in. Each per cent is a share of the number with this gem in.',
    ...(cause.source ? {where: [['Where she gets it', cause.from]]} : {})};
}
