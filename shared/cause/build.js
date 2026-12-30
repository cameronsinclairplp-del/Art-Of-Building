// The kind "build": what is different between two builds, part by part. The engine side is tools/engine/cards/build.lua.
// {"kind": "build", "from": "builds/ssf/ssf-60.xml", "pictures": {"Body Armour": "https://…"}}
// The option of the control names the later build, and from is the build that it stands against. Gold lesson: S0.1.
// In a diagram about the points of two trees (treeDiff.new and treeDiff.gone), the parts are the points that come and the points that leave.
import {show} from '../numbers.js';
import {PICTURE, alsoOf, boxNotes, full, inOrder, known, moved, movesOf, pct} from './common.js';

export const schema = {required: ['from'], properties: {from: {type: 'string', pattern: '^builds/.+\\.xml$'}, picture: PICTURE, pictures: {type: 'object', additionalProperties: PICTURE}}};
export const texts = [];
const POINTS = {'treeDiff.new': 'came', 'treeDiff.gone': 'left'};
const aboutTree = tiles => tiles.every(t => POINTS[t]);
/** The run: the later build with the changes of its option, and then the card. The build that stands against itself has no card. The step "treeDiff" is a reading, so it stays out. */
export const run = (cause, {others, own, control, option}) => control.options[option].build === cause.from ? null
  : [...others, ...own.filter(s => s[0] !== 'treeDiff'), ['card', 'build', cause.from, ...(own.some(s => s[0] === 'treeDiff') ? ['tree'] : [])]];

const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`, list = (title, names) => names.length ? [`${title}: ${names.join(', ')}.`] : [];
/** A line that was there before with another number says so: "+107 to maximum Life (before: +92)". */
const shape = t => t.replace(/\d+(\.\d+)?/g, '#'), sizes = t => t.match(/[+−-]?\d+(\.\d+)?%?/g)?.join(' to ');
const withBefore = (came, left) => came.map(t => { const was = left.find(x => shape(x) === shape(t)); return was ? `${t} (before: ${sizes(was)})` : t; });
/** The name of a part, and what stands under it. at is the level of the old build. */
function words(p) {
  if (p.kind === 'level') return {text: 'Her level', sub: `Level ${p.from} becomes level ${p.to}`};
  if (p.kind === 'tree') return {text: 'Her passive tree', sub: [p.came && `${many(p.came, 'new point')}`, p.left && `${many(p.left, 'point')} gone`, p.ascendancy.count && many(p.ascendancy.count, 'new ascendancy point'), p.ascendancy.left && `${many(p.ascendancy.left, 'ascendancy point')} gone`].filter(Boolean).join(', '), lines: list('New notables', [...p.cameNotables, ...p.ascendancy.notables])};
  if (p.kind === 'gems') return {text: 'Her gems', sub: p.came.length ? `${many(p.came.length, 'new gem')}, and other levels` : 'The same gems, with other levels', lines: list('New', p.came)};
  if (p.kind === 'box') return {text: p.name, sub: `Configuration tab: ${p.from} becomes ${p.to}`};
  const base = !p.base ? `${p.oldBase} is gone` : !p.oldBase ? `New: ${p.base}` : p.base === p.oldBase ? p.base : `${p.oldBase} becomes ${p.base}`;
  return {text: p.name.replace(/^Jewel \d+$/, 'Jewel in the tree'), sub: p.came.length ? `${base}. New lines:` : base, lines: withBefore(p.came, p.left)};
}
/** The grey rows of a part, from the number without this change to the number with it: “becomes” in the part goes from old to new too. */
const rows = (...a) => readRows(...a).map(({from, to, need: _, ...r}) => ({...r, from: to, to: from}));
/** The energy shield of an item can move with no line about it. Then its base type is the cause, because nothing else of the item gives energy shield. */
const ofBase = (p, tiles, d) => p.kind === 'slot' && p.base !== p.oldBase && moved(d[tiles.indexOf('energyShield')] || 0) && ![...p.came, ...p.left].some(t => /Energy Shield/.test(t)) ? {notes: ['No line of this item gives energy shield. The new base type has another amount of it than the old one.']} : {};
/** The rows as the engine read them, with the change and without it. A part with a bar keeps only the rows that can explain it: a tree or an item moves many more, and nobody reads twelve rows.
 * With another main skill, the gem level and the minion belong to another gem, so a row "from … to …" would compare two things. */
function readRows(now, without, ctx, text, bar) {
  const minions = ctx.tiles.some(t => t.startsWith('minion.')), out = alsoOf(now, without, ctx, text).filter(a => now.skill === without.skill || !/^(Gem level|Quality|Life of one)/.test(a.label));
  if (!bar) {
    // In a build of minions her own hits are no news, so the damage of one minion comes before them.
    const [x, y] = [now.minion?.hitDps, without.minion?.hitDps];
    if (now.skill === without.skill && x !== undefined && y !== undefined && moved(pct(y, x)) && !/^Gem level/.test(out[0]?.label)) out.unshift({label: 'Hit DPS of one minion', from: x, to: y});
    return out;
  }
  const [a, b] = [now.lifeUnreserved, without.lifeUnreserved], held = r => r.life - r.lifeUnreserved;
  // Auras take life and not mana with Blood Magic. Then a hit has less life to take before it kills her.
  if (Math.abs(held(without) - held(now)) > 1) out.unshift({label: 'Life that no aura reserves', from: a, to: b});
  return out.filter(r => !/ above the cap$| Max Hit$|^(Strength|Dexterity|Intelligence|Mana|Movement|Energy shield)/.test(r.label) && (minions || !/^(Gem level|Quality|Life of one)/.test(r.label)));
}
/** The parts of a card about two passive trees: the notables, the masteries and the small points that leave, and the same for the points that come. Each part names its points. */
const POINT = {Notable: ['notable', 'notables'], Keystone: ['keystone', 'keystones'], Mastery: ['mastery', 'masteries'], Socket: ['jewel socket', 'jewel sockets'], Normal: ['small point', 'small points']};
function pointParts(tree, tiles) {
  return ['left', 'came'].flatMap(side => Object.entries(POINT).flatMap(([type, [one, more]]) => {
    const its = tree[side].list.filter(p => p.type === type), n = its.reduce((a, p) => a + p.count, 0); if (!n) return [];
    return [{text: `${n} ${n === 1 ? one : more} ${side === 'left' ? (n === 1 ? 'leaves' : 'leave') : (n === 1 ? 'comes' : 'come')}`, ...(type === 'Socket' ? {} : {lines: [`${its.map(p => p.count > 1 ? `${p.name} (${p.count})` : p.name).join(', ')}.`]}),
      ...(side === 'left' ? {tone: 'gone'} : {}), d: tiles.map(t => POINTS[t] === side ? Math.round(n / tree[side].count * 1e4) / 100 : 0), also: []}];
  }));
}

export function card(cause, reading, ctx) {
  const r = reading.card, {tiles} = ctx, picture = cause.picture ? {picture: cause.picture} : {};
  if (aboutTree(tiles)) return {name: `Level ${r.oldLevel} to level ${r.level}`, ...picture, facts: `Her passive tree: ${many(r.tree.came.count, 'new point')}, ${r.tree.left.count ? `and ${many(r.tree.left.count, 'point')} gone` : 'and no point leaves'}`,
    title: 'Which points come, and which leave', plain: true, lead: 'Each per cent is a share of all points that come, or of all points that leave.', parts: inOrder(pointParts(r.tree, tiles)), note: 'The names are the ones of PoB. A number behind a name counts the points with that name.'};
  known(tiles, r.now);
  const same = [], parts = [], pictures = cause.pictures || {}, seen = new Set();
  for (const p of r.parts) {
    const without = full(r.now, p.without), d = movesOf(tiles, r.now, without), w = words(p), bar = d.some(moved), also = rows(r.now, without, ctx, (w.lines || []).join(' '), bar);
    if (pictures[p.name]) seen.add(p.name);
    if (bar) parts.push({...w, ...(pictures[p.name] ? {picture: pictures[p.name]} : {}), d, also, ...(p.kind === 'box' ? boxNotes(p.name, tiles, d) : ofBase(p, tiles, d))});
    else same.push([w.text, also[0]]);
  }
  for (const k of Object.keys(pictures)) if (!seen.has(k)) throw new Error(`“pictures” names ${k}, and that slot is the same in both builds`);
  inOrder(parts);
  const rest = movesOf(tiles, full(r.now, r.off), full(r.now, r.rest));
  if (rest.some(moved)) parts.push({text: 'The rest', sub: 'What only the parts together do', d: rest, also: []});
  const amount = (a, v) => `${show(v, a.digits)}${a.unit || ''}`, told = same.filter(([, a]) => a).map(([t, a]) => `${t}: ${a.label}, ${amount(a, a.from)} to ${amount(a, a.to)}`);
  if (same.length) parts.push({text: `${same.length} more changes`, sub: same.map(([t]) => t).join(', '), d: tiles.map(() => 0), also: [], ...(told.length ? {notes: told} : {})});
  return {name: `Level ${r.oldLevel} to level ${r.level}`, ...picture, facts: `The two builds differ in ${r.parts.length} things`,
    title: 'What each change gives her', lead: `PoB put one thing of the level ${r.oldLevel} build back, alone. A minus: she has less without this change. A plus: she has more without it. The small rows go from the number without the change to the number with it.`,
    parts, note: `Each part went back alone, so the parts do not add up to the whole change.${rest.some(moved) ? '' : ` With all of them back, PoB shows the level ${r.oldLevel} numbers again.`}`};
}
