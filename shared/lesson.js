// Reads a lesson file: its runs, its answers, and its text with the engine's numbers.
import {fill, look} from './numbers.js';

export const KINDS = ['find', 'change', 'compare', 'explain', 'transfer'];
export const KIND_NAMES = {find: 'Find', change: 'Change', compare: 'Compare', explain: 'Explain', transfer: 'Transfer'};
const isRun = v => v && typeof v === 'object' && !Array.isArray(v);

// Every run of a lesson, with a key that says where it is: "lesson/base" or "q2v1/after".
export function runsOf(lesson) {
  const out = {};
  const add = (place, runs) => {
    for (const [name, r] of Object.entries(runs || {})) if (isRun(r)) out[`${place}/${name}`] = {build: r.build || lesson.build.file, do: r.do || []};
  };
  add('lesson', lesson.runs);
  lesson.questions.forEach((q, i) => q.versions.forEach((v, j) => add(`q${i + 1}v${j + 1}`, v.runs)));
  return out;
}

const group = (numbers, place) => Object.fromEntries(Object.entries(numbers).filter(([k]) => k.startsWith(place + '/')).map(([k, v]) => [k.slice(place.length + 1), v]));

// Which choice is right. The engine decides, unless the answer is a fact with a source.
function rightChoice(answer, runs) {
  const r = answer.rule;
  if (r.fact !== undefined) return r.fact;
  if (r.change) {
    const [a, b] = [look(`${r.from}.${r.change}`, runs), look(`${r.to}.${r.change}`, runs)];
    const is = Math.abs(b / a - 1) < 0.0005 || a === b ? 'same' : b > a ? 'up' : 'down';
    const at = answer.choices.findIndex(c => c.is === is);
    if (at < 0) throw new Error(`the number goes "${is}", and no choice says so`);
    return at;
  }
  const stat = r.highest || r.lowest, vals = answer.choices.map(c => look(`${c.run}.${stat}`, runs));
  const best = r.highest ? Math.max(...vals) : Math.min(...vals);
  if (vals.filter(v => Math.abs(v - best) <= Math.abs(best) * 0.02).length > 1) throw new Error('two choices are within 2% of each other');
  return vals.indexOf(best);
}

/** The answer of each version: a number, the place of the right choice, or the answer key. */
export function answersOf(lesson, numbers) {
  const base = group(numbers, 'lesson');
  return lesson.questions.map((q, i) => q.versions.map((v, j) => {
    const runs = {...base, ...group(numbers, `q${i + 1}v${j + 1}`)};
    if (!v.answer) return {key: fill(v.key, runs)};
    if (v.answer.number) return {number: look(v.answer.number, runs)};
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
    see: build.see.map(s => ({label: s.label, value: fill(`{${s.number}}`, base)}))};
  out.diagram = {...deep({...diagram, options: [], show: []}, t => fill(t, base)), show: diagram.show.map(s => ({label: s.label})),
    options: diagram.options.map(o => ({label: o.label, say: fill(o.say, base), values: diagram.show.map(s => look(`${o.run}.${s.stat}`, base))}))};
  out.questions = questions.map((q, i) => ({kind: q.kind, ...(q.guide ? {guide: q.guide} : {}), versions: q.versions.map((v, j) => {
    const own = {...base, ...group(marking.runs, `q${i + 1}v${j + 1}`)}, {runs: _r, answer, key: _k, ...text} = v;
    const first = Object.values(v.runs || {}).find(isRun);
    const o = {...deep(text, t => fill(t, own)), ...marking.answers[i][j]};
    if (answer?.choices) o.choices = answer.choices.map(c => fill(c.text, own));
    if (answer?.label) o.label = answer.label;
    if (first?.build && first.build !== build.file) o.code = first.build.replace(/^builds\//, '').replace(/\.xml$/, '');
    return o;
  })}));
  return out;
}

const list = a => a.map((s, i) => `${i + 1}. ${s}`).join('\n');
export const SCREENS = ['Warm-up', 'The idea', 'See it move', 'Worked example', 'Practice build', ...KINDS.map((k, i) => `Question ${i + 1}: ${KIND_NAMES[k]}`), 'Mark your answers', 'In your game'];

/** The text of one screen of a packed lesson. "I'm stuck" and the topic pages use it. */
export function screenText(l, n) {
  if (n === 1) return [l.idea.sentence, ...l.idea.more].join('\n');
  if (n === 2) return [l.diagram.title, l.diagram.intro, ...l.diagram.options.map(o => `${o.label}: ${l.diagram.show.map((s, i) => `${s.label} ${Math.round(o.values[i]).toLocaleString('en-AU')}`).join(', ')}. ${o.say}`)].join('\n');
  if (n === 3) return [l.example.title, ...l.example.lines, l.example.result].join('\n');
  if (n === 4) return [l.build.name, list(l.build.steps), ...l.build.see.map(s => `${s.label}: ${s.value}`)].join('\n');
  if (n >= 5 && n <= 9) return versionText(l.questions[n - 5].versions[0]);
  if (n === 10) return 'Copy the three written answers for Claude, then paste the score code.';
  if (n === 11) return [l.game.task, l.game.rule].join('\n');
  return '';
}
export const versionText = v => [v.ask, v.predict, v.steps?.length ? list(v.steps) : '', v.choices ? 'Choices: ' + v.choices.join(' / ') : ''].filter(Boolean).join('\n');
