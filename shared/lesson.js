// Reads a lesson file: its runs, its answers, and its text with the engine's numbers.
import {fill, isOdds, look, show, WITHIN_ODDS} from './numbers.js';

export const KINDS = ['find', 'change', 'compare', 'explain', 'transfer'];
export const KIND_NAMES = {find: 'Find', change: 'Change', compare: 'Compare', explain: 'Explain', transfer: 'Transfer'};
/** A lesson, topic or case study of the SSF section has an id that starts with S: S1.1, S1, SC1. See docs/SSF.md. */
export const isSsf = id => String(id).startsWith('S');
/** "Case study 3" for C3, and "Case study SC1" for SC1. */
export const caseLabel = id => `Case study ${id.replace(/^C/, '')}`;
const isRun = v => v && typeof v === 'object' && !Array.isArray(v);

// Every run of a lesson, with a key that says where it is: "lesson/base" or "q2v1/after".
export function runsOf(lesson) {
  const out = {};
  const add = (place, runs) => {
    for (const [name, r] of Object.entries(runs || {})) if (isRun(r)) out[`${place}/${name}`] = {build: r.build || lesson.build.file, do: r.do || []};
  };
  add('lesson', lesson.runs);
  for (const st of statesOf(lesson.diagram)) out[`diagram/${st.key}`] = {build: st.build || lesson.build.file, do: st.do};
  for (const it of itemsOf(lesson.diagram)) out[`item/${it.key}`] = {build: it.build || lesson.build.file, do: [['item', it.slot]]};
  lesson.questions.forEach((q, i) => q.versions.forEach((v, j) => add(`q${i + 1}v${j + 1}`, v.runs)));
  return out;
}

// Every position of the diagram. Each one is an engine run: the changes of the chosen option of each control, in order.
export function statesOf(diagram) {
  let all = [{at: [], do: [], build: undefined}];
  for (const c of diagram.controls) all = all.flatMap(s => c.options.map((o, i) => ({at: [...s.at, i], do: [...s.do, ...(o.do || [])], build: o.build || s.build})));
  return all.map(s => ({...s, key: s.at.join('-')}));
}
/** Every option of the diagram that shows an item part by part. Each one is an engine run of its own: the build as it opens, then the reading "item". */
export const itemsOf = diagram => diagram.controls.flatMap((c, n) => c.options.flatMap((o, i) => o.item ? [{key: `${n}-${i}`, slot: o.item.slot, build: o.build, option: o}] : []));
export const startOf = diagram => diagram.controls.map(c => c.start || 0).join('-');
// The numbers of a swap sheet: the eight numbers that matter, and what a swap can break.
const SHEET = ['hitDps', 'combinedDps', 'hitsPerSecond', 'critChance', 'life', 'energyShield', 'effectiveHitPool', 'lowestMaxHit', 'resist', 'resistCap', 'manaCostPerSecond', 'manaRegenPerSecond', 'str', 'strNeeded', 'dex', 'dexNeeded', 'int', 'intNeeded', 'level', 'itemLevelNeeded', 'manaUnreserved', 'lifeUnreserved'];

// A swap sheet of the SSF section also needs the numbers of the minions.
const sheetOf = id => isSsf(id) ? [...SHEET, 'minion'] : SHEET;

export const group = (numbers, place) => Object.fromEntries(Object.entries(numbers).filter(([k]) => k.startsWith(place + '/')).map(([k, v]) => [k.slice(place.length + 1), v]));

// Which choice is right. The engine decides, unless the answer is a fact with a source.
export function rightChoice(answer, runs) {
  const r = answer.rule;
  if (r.fact !== undefined) return r.fact;
  if (r.change) {
    const [a, b] = [look(`${r.from}.${r.change}`, runs), look(`${r.to}.${r.change}`, runs)];
    const is = Math.abs(b / a - 1) < 0.0005 || a === b ? 'same' : b > a ? 'up' : 'down';
    const at = answer.choices.findIndex(c => c.is === is);
    if (at < 0) throw new Error(`the number goes "${is}", and no choice says so`);
    return at;
  }
  const stat = r.highest || r.lowest, vals = answer.choices.map(c => c.run ? look(`${c.run}.${c.stat || stat}`, runs) : NaN); // A choice without a run says "the same".
  const real = vals.filter(v => !Number.isNaN(v)), best = r.highest ? Math.max(...real) : Math.min(...real);
  if (vals.filter(v => Math.abs(v - best) <= Math.abs(best) * 0.02).length > 1) throw new Error('two choices are within 2% of each other');
  return vals.indexOf(best);
}

// An answer can be one number of a run, or a sum of two: "base.dex - off.dex", "now.hitsPerSecond * now.gem.castTime".
const SUMS = {'+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b};
const value = (expr, runs) => { const m = /^(\S+) ([-+*]) (\S+)$/.exec(expr); return m ? SUMS[m[2]](look(m[1], runs), look(m[3], runs)) : look(expr, runs); };

/** The answer of each version: a number, the place of the right choice, or the answer key. */
export function answersOf(lesson, numbers) {
  const base = group(numbers, 'lesson');
  return lesson.questions.map((q, i) => q.versions.map((v, j) => {
    const runs = {...base, ...group(numbers, `q${i + 1}v${j + 1}`)};
    if (!v.answer) return {key: fill(v.key, runs)};
    if (v.answer.number) return {number: value(v.answer.number, runs)};
    const right = rightChoice(v.answer, runs);
    return {choice: right, text: fill(v.answer.choices[right].text, runs)};
  }));
}

// How far a number moved, in per cent. A number that starts at zero has no per cent.
const pct = (now, was) => was ? Math.round((now / was - 1) * 1e4) / 100 : 0;
const ELEMENTS = [['fire', 'Fire'], ['cold', 'Cold'], ['lightning', 'Lightning'], ['chaos', 'Chaos']];
/** What one part of an item moves besides the tiles: a list of {label, from, to}. was and now are two readings of the engine, with the part and without it. */
function alsoOf(was, now, tiles, part) {
  const out = [], at = (r, path) => path.split('.').reduce((v, k) => v?.[k], r);
  const put = (label, path, more = {}) => { const [a, b] = [at(was, path), at(now, path)]; if (typeof a === 'number' && typeof b === 'number' && a !== b && !tiles.includes(path)) out.push({label, from: a, to: b, ...more}); return a !== b; };
  if (was.minion) { put(`Gem level of ${was.minion.skill}`, 'minion.gemLevel'); put('Life of one minion', 'minion.life'); } else put(`Gem level of ${was.skill}`, 'gemLevel');
  put(`Quality of ${was.skill}`, 'gemQuality', {unit: '%'});
  // The names of the side bar of PoB, so that he finds the rows there. A shield gives block with its base type, and that can be the largest part of an Effective Hit Pool.
  put('Block Chance', 'block', {unit: '%'}); put('Spell Block Chance', 'spellBlock', {unit: '%'}); put('Spell Suppression Chance', 'spellSuppression', {unit: '%'});
  put('Energy shield', 'energyShield');
  // Dexterity gives a little evasion. That row helps nobody, so armour and evasion show only for a part that names them.
  for (const [k, name] of [['armour', 'Armour'], ['evasion', 'Evasion']]) if (part.text.includes(name)) put(name, k);
  // A resistance that moves also moves the maximum hit of its damage type. Above the cap, only the part above the cap moves.
  for (const [k, name] of ELEMENTS) { if (put(`${name} Resistance`, `resist.${k}`, {unit: '%'})) put(`${name} maximum hit`, `maxHit.${k}`); else put(`${name} Resistance above the cap`, `overCap.${k}`, {unit: '%'}); }
  for (const [k, name] of [['str', 'Strength'], ['dex', 'Dexterity'], ['int', 'Intelligence']]) put(name, k, now[k] < now[`${k}Needed`] ? {need: now[`${k}Needed`]} : {});
  put('Mana', 'mana'); put('Mana regeneration each second', 'manaRegenPerSecond', {digits: 1}); put('Movement speed', 'movementSpeed', {unit: '%', signed: true});
  return out;
}
/** What the base type of an item gives her: a list of {label, value}. bare and off are two readings of the engine: the item with no modifier, and the empty slot.
 * These are amounts, and not "from … to …": the item with no modifier is a state that he never sees in PoB, so its numbers would only confuse him.
 * They are her numbers. Her passive tree can make them larger than the text of the item, and some points work only with a shield: then a shield gives resistance too. */
function givesOf(bare, off) {
  const out = [], at = (r, path) => path.split('.').reduce((v, k) => v?.[k], r);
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
const DEFENCES = [['Armour', 'Armour'], ['Evasion', 'Evasion Rating'], ['EnergyShield', 'Energy Shield'], ['Ward', 'Ward'], ['BlockChance', 'Chance to Block', '%']];
/** The item of one option, as the page shows it: its text, then each part with what it moves. The part with the biggest move comes first. */
export function itemCard(option, reading, shown) {
  const it = reading.item, own = option.item, tiles = shown.map(s => s.stat);
  const moves = (part, was, now) => ({...part, d: tiles.map(t => pct(look(t, now), look(t, was))), also: alsoOf(was, now, tiles, part)});
  const parts = it.lines.map(l => moves({text: l.text, kind: l.kind, ...(own.key === l.text ? {key: true} : {})}, it.now, l.without));
  if (own.key && !parts.some(p => p.key)) throw new Error(`the item in ${own.slot} has no line "${own.key}". Its lines are: ${it.lines.map(l => l.text).join(' / ')}`);
  // What the base type gives without any modifier: its defences and its sockets. A ring has neither, so it has no such part.
  // Its facts are the numbers of the item with no modifier. The text of the item in PoB shows them with its own modifiers, so a body armour shows more there.
  // Its move is a share of the number that she has now, as the move of a line is. So its bar compares with the bars of the lines, and the parts add up nearly to the whole item.
  const def = it.bareDefence || it.defence || {}, share = t => { const n = look(t, it.now); return n ? Math.round((look(t, it.off) - look(t, it.bare)) / n * 1e4) / 100 : 0; };
  const base = {text: it.base, kind: 'base', facts: [...DEFENCES.filter(([k]) => def[k]).map(([k, name, unit = '']) => `${name} ${show(def[k])}${unit}`), ...(it.sockets ? [`Sockets ${it.sockets}`] : [])],
    ...(it.sockets ? {sockets: true} : {}), d: tiles.map(share), also: [], gives: givesOf(it.bare, it.off)};
  if (base.d.some(Boolean) || base.gives.length) parts.push(base);
  const size = p => Math.max(0, ...p.d.map(Math.abs));
  parts.sort((a, b) => size(b) - size(a) || Number(b.also.length > 0 || b.gives?.length > 0) - Number(a.also.length > 0 || a.gives?.length > 0));
  const needs = [it.levelNeeded && `level ${it.levelNeeded}`, it.strNeeded && `${it.strNeeded} Strength`, it.dexNeeded && `${it.dexNeeded} Dexterity`, it.intNeeded && `${it.intNeeded} Intelligence`].filter(Boolean);
  return {slot: own.slot, name: it.name, base: it.base, rarity: it.rarity.toLowerCase(), itemLevel: it.itemLevel, needs: needs.join(', '), ...(own.picture ? {picture: own.picture} : {}),
    ...(own.source ? {source: own.source, from: own.base, how: own.lines} : {}), parts};
}

const deep = (x, f) => typeof x === 'string' ? f(x) : Array.isArray(x) ? x.map(y => deep(y, f)) : isRun(x) ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, deep(y, f)])) : x;

/** The lesson as the site shows it: text with numbers, answers inside, no runs. */
export function pack(lesson, marking) {
  const base = group(marking.runs, 'lesson');
  const {runs: _runs, $schema: _schema, questions, diagram, build, facts: _facts, ...rest} = lesson;
  const out = deep(rest, t => fill(t, base));
  out.build = {...deep({name: build.name, steps: build.steps}, t => fill(t, base)), code: build.file.replace(/^builds\//, '').replace(/\.xml$/, ''),
    see: build.see.map(s => ({label: s.label, value: (look(s.number.split('|')[0], base) >= 1e6 && !/\|[kKmMp]/.test(s.number) ? 'about ' : '') + fill(`{${s.number}}`, base)}))};
  const states = group(marking.runs, 'diagram'), items = group(marking.runs, 'item');
  out.diagram = {view: diagram.view, compare: diagram.compare || 'start', title: diagram.title, intro: fill(diagram.intro, base), alt: diagram.alt, start: startOf(diagram),
    controls: diagram.controls.map((c, n) => ({kind: c.kind, label: c.label, options: c.options.map((o, i) => ({label: o.label, ...(o.say ? {say: fill(o.say, base)} : {}),
      ...(o.item ? {item: itemCard({...o, item: {...o.item, ...(o.item.source ? {base: fill(o.item.base, base), lines: fill(o.item.lines, base)} : {})}}, items[`${n}-${i}`], diagram.show)} : {})}))})),
    show: diagram.show.map(s => ({label: s.label, ...(s.unit ? {unit: s.unit} : {}), ...(s.digits !== undefined ? {digits: s.digits} : {})})),
    states: Object.fromEntries(statesOf(diagram).map(st => { const r = states[st.key];
      return [st.key, {v: diagram.show.map(s => look(s.stat, r)),
        ...(diagram.view === 'sheet' ? {sheet: Object.fromEntries(sheetOf(lesson.id).map(k => [k, r[k]]))} : {}),
        ...(diagram.view === 'pool' ? {pool: {weights: r.pool.weights, at: r.pool.at}} : {})}]; }))};
  out.questions = questions.map((q, i) => ({kind: q.kind, ...(q.guide ? {guide: q.guide} : {}), versions: q.versions.map((v, j) => {
    // "What this asks" is written once for a question, and each version shows it. Version 2 can have its own.
    const own = {...base, ...group(marking.runs, `q${i + 1}v${j + 1}`)}, {runs: _r, answer, key: _k, copy, builds, ...text} = v;
    const first = Object.values(v.runs || {}).find(isRun);
    const o = {...deep(text, t => fill(t, own)), ...(v.about || q.about ? {about: fill(v.about || q.about, own)} : {}), ...marking.answers[i][j]};
    if (answer?.choices) o.choices = answer.choices.map(c => fill(c.text, own));
    if (answer?.label) o.label = answer.label;
    if (answer?.number && isOdds(answer.number)) o.within = WITHIN_ODDS;
    if (copy) o.copy = copy;
    if (builds) o.builds = builds.map(f => ({label: `Copy ${buildName(f)}`, code: f.replace(/^builds\//, '').replace(/\.xml$/, '')}));
    // Every build that the question names, for the phone panel: "Import the level 97 build" opens it with one tap.
    const named = new Set([...JSON.stringify(v).matchAll(/(?:\{|"number":\s*")(\w+)\./g)].map(m => m[1])), more = new Set([...Object.values(v.runs || {}), ...Object.entries(lesson.runs || {}).filter(([k]) => named.has(k)).map(([, r]) => r)].filter(isRun).map(r => r.build || build.file).concat(builds || []));
    if ([...more].some(f => f !== build.file)) o.opens = [...more].map(f => ({label: buildName(f), code: f.replace(/^builds\//, '').replace(/\.xml$/, '')}));
    if (first?.build && first.build !== build.file) o.code = first.build.replace(/^builds\//, '').replace(/\.xml$/, '');
    return o;
  })}));
  return out;
}

/** The name of a build on its copy button: "level-92" is "the level 92 build". */
export const buildName = file => { const n = file.replace(/^.*\//, '').replace(/\.xml$/, ''), c = /cases\/0*(\d+)-/.exec(file);
  const stage = /^ssf-(\d+)$/.exec(n);
  return stage ? `the SSF level ${stage[1]} build` : c ? `case build ${c[1]}` : file.includes('/source/') ? n : `the ${n === 'arc' ? 'Arc' : n.startsWith('level') ? n.replace('-', ' ') : n.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')} build`; };

const list = a => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
export const SCREENS = ['Warm-up', 'The idea', 'See it move', 'Worked example', 'Practice build', ...KINDS.map((k, i) => `Question ${i + 1}: ${KIND_NAMES[k]}`), 'Mark your answers', 'In your game'];

/** The text of one screen of a packed lesson. "I'm stuck" and the topic pages use it. */
export function screenText(l, n) {
  if (n === 1) return [l.idea.sentence, ...l.idea.more].join('\n');
  if (n === 2) { const d = l.diagram, first = d.states[d.start];
    return [d.title, d.intro, ...d.controls.map(c => `${c.label}: ${c.options.map(o => o.label).join(' / ')}`),
      d.show.length ? 'At the start: ' + d.show.map((s, i) => `${s.label} ${show(first.v[i], s.digits)}${s.unit || ''}`).join(', ') : '',
      ...d.controls.flatMap(c => c.options.filter(o => o.say).map(o => `${o.label}: ${[o.say, o.item?.from, o.item?.how].filter(Boolean).join(' ')}`))].filter(Boolean).join('\n'); }
  if (n === 3) return [l.example.title, ...l.example.lines, l.example.result].join('\n');
  if (n === 4) return [l.build.name, list(l.build.steps), ...l.build.see.map(s => `${s.label}: ${s.value}`)].join('\n');
  if (n >= 5 && n <= 9) return versionText(l.questions[n - 5].versions[0]);
  if (n === 10) return 'Copy the three written answers for Claude, then paste the score code.';
  if (n === 11) return [l.game.task, l.game.rule].join('\n');
  return '';
}
export const versionText = v => [v.ask, v.about ? 'What this asks: ' + v.about : '', v.predict, v.steps?.length ? list(v.steps) : '', v.choices ? 'Choices: ' + v.choices.join(' / ') : ''].filter(Boolean).join('\n');
