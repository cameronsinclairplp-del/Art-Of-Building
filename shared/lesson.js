// Reads a lesson file: its runs, its answers, and its text with the engine's numbers.
import {fill, isOdds, look, show, WITHIN_ODDS} from './numbers.js';
import {cardsOf, causesOf, hasCards, packCards, whereOf} from './cause/index.js';
import {causeKey} from './cause/key.js';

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
  for (const c of cardsOf(lesson.diagram)) out[`cause/${c.key}`] = {build: c.build || lesson.build.file, do: c.do};
  lesson.questions.forEach((q, i) => q.versions.forEach((v, j) => add(`q${i + 1}v${j + 1}`, v.runs)));
  return out;
}

// Every position of the diagram. Each one is an engine run: the changes of the chosen option of each control, in order.
export function statesOf(diagram) {
  let all = [{at: [], do: [], build: undefined}];
  for (const c of diagram.controls) all = all.flatMap(s => c.options.map((o, i) => ({at: [...s.at, i], do: [...s.do, ...(o.do || [])], build: o.build || s.build})));
  return all.map(s => ({...s, key: s.at.join('-')}));
}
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

const deep = (x, f) => typeof x === 'string' ? f(x) : Array.isArray(x) ? x.map(y => deep(y, f)) : isRun(x) ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, deep(y, f)])) : x;

/** The lesson as the site shows it: text with numbers, answers inside, no runs. */
export function pack(lesson, marking) {
  const base = group(marking.runs, 'lesson');
  const {runs: _runs, $schema: _schema, questions, diagram, build, facts: _facts, ...rest} = lesson;
  const out = deep(rest, t => fill(t, base));
  out.build = {...deep({name: build.name, steps: build.steps}, t => fill(t, base)), code: build.file.replace(/^builds\//, '').replace(/\.xml$/, ''),
    see: build.see.map(s => ({label: s.label, value: (look(s.number.split('|')[0], base) >= 1e6 && !/\|[kKmMp]/.test(s.number) ? 'about ' : '') + fill(`{${s.number}}`, base)}))};
  const states = group(marking.runs, 'diagram'), cards = packCards(diagram, group(marking.runs, 'cause'), base);
  // causes: how many cards an option has. The button of the option shows the picture of the first one.
  const option = (c, o, i) => { const own = causesOf(c, i); return {label: o.label, ...(o.say ? {say: fill(o.say, base)} : {}), ...(own.length ? {causes: own.length} : {}), ...(c.kind === 'choose' && own[0]?.picture ? {picture: own[0].picture} : {})}; };
  out.diagram = {view: diagram.view, compare: diagram.compare || 'start', ...(diagram.bright ? {bright: diagram.bright} : {}), title: diagram.title, intro: fill(diagram.intro, base), alt: diagram.alt, start: startOf(diagram),
    controls: diagram.controls.map(c => ({kind: c.kind, label: c.label, options: c.options.map((o, i) => option(c, o, i))})), ...(hasCards(diagram) ? {cards} : {}),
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
    const named = new Set([...JSON.stringify(v).matchAll(/(?:\{|"number":\s*")(\w+)\./g)].map(m => m[1])), more = new Set([...Object.values(v.runs || {}), ...Object.entries(lesson.runs || {}).filter(([k]) => named.has(k)).map(([, r]) => r)].filter(isRun).flatMap(r => [r.build || build.file, ...(r.do || []).filter(c => c[0] === 'borrow').map(c => c[2])]).concat(builds || []));
    if ([...more].some(f => f !== build.file)) o.opens = [...more].map(f => ({label: buildName(f), code: f.replace(/^builds\//, '').replace(/\.xml$/, '')}));
    if (first?.build && first.build !== build.file) o.code = first.build.replace(/^builds\//, '').replace(/\.xml$/, '');
    return o;
  })}));
  return out;
}

/** The name of a build on its copy button: "level-92" is "the level 92 build". */
/** A step on another site, with a link or with the name of the site. It has no "Show me". */
export const onSite = step => step.includes('](http') || /^On the same page\b|\bon poedb\b|\bCraft of Exile\b|\bpage of the wiki\b/.test(step);
/** The copy button is for PoB on a PC. The panel opens the same build itself, and a build that he left needs a new import. */
export const inPanel = step => step.replace(/^Press “Copy build code” on this card, and import that build/, 'Import the build of this question').replace(/^Go back to this build\b/, 'Import the build of this question').replace(/^Go back to (the level \d+ build)\b/, 'Import $1');
export const buildName = file => { const n = file.replace(/^.*\//, '').replace(/\.xml$/, ''), c = /cases\/0*(\d+)-/.exec(file);
  const stage = /^ssf-(\d+)$/.exec(n);
  return stage ? `the SSF level ${stage[1]} build` : c ? `case build ${c[1]}` : file.includes('/source/') ? n : `the ${n === 'arc' ? 'Arc' : n.startsWith('level') ? n.replace('-', ' ') : n.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')} build`; };

const list = a => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
export const SCREENS = ['Warm-up', 'The idea', 'See it move', 'Worked example', 'Practice build', ...KINDS.map((k, i) => `Question ${i + 1}: ${KIND_NAMES[k]}`), 'Mark your answers', 'In your game'];

/** The cards of one option of a packed diagram, with the other controls at their start. */
export const cardsAt = (d, n, i, at = d.start.split('-').map(Number)) => Array.from({length: d.controls[n].options[i].causes || 0}, (_, k) => d.cards[causeKey(d.controls, n, i, k, at)]).filter(Boolean);
const sourcesOf = (d, n, i) => cardsAt(d, n, i).flatMap(whereOf);

/** The text of one screen of a packed lesson. "I'm stuck" and the topic pages use it. */
export function screenText(l, n) {
  if (n === 1) return [l.idea.sentence, ...l.idea.more].join('\n');
  if (n === 2) { const d = l.diagram, first = d.states[d.start];
    return [d.title, d.intro, ...d.controls.map(c => `${c.label}: ${c.options.map(o => o.label).join(' / ')}`),
      d.show.length ? 'At the start: ' + d.show.map((s, i) => `${s.label} ${show(first.v[i], s.digits)}${s.unit || ''}`).join(', ') : '',
      ...d.controls.flatMap((c, n) => c.options.map((o, i) => [o, sourcesOf(d, n, i)]).filter(([o, from]) => o.say || from.length).map(([o, from]) => `${o.label}: ${[o.say, ...from].filter(Boolean).join(' ')}`))].filter(Boolean).join('\n'); }
  if (n === 3) return [l.example.title, ...l.example.lines, l.example.result].join('\n');
  if (n === 4) return [l.build.name, list(l.build.steps), ...l.build.see.map(s => `${s.label}: ${s.value}`)].join('\n');
  if (n >= 5 && n <= 9) return versionText(l.questions[n - 5].versions[0]);
  if (n === 10) return 'Copy the three written answers for Claude, then paste the score code.';
  if (n === 11) return [l.game.task, l.game.rule].join('\n');
  return '';
}
export const versionText = v => [v.ask, v.about ? 'What this asks: ' + v.about : '', v.predict, v.steps?.length ? list(v.steps) : '', v.choices ? 'Choices: ' + v.choices.join(' / ') : ''].filter(Boolean).join('\n');
