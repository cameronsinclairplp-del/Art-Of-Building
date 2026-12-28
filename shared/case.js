// Reads a case study file: its runs, its answers, and its text with the engine's numbers.
import {fill, isOdds, look, show, WITHIN_ODDS} from './numbers.js';
import {group, rightChoice} from './lesson.js';

/** Every run of a case study: "case/base", "case/noShield". */
export const runsOfCase = c => Object.fromEntries(Object.entries(c.runs).map(([name, r]) => [`case/${name}`, {build: r.build || c.file, do: r.do || []}]));

// PoB leaves a DPS number out when the skill does not deal that damage. If the whole build has it, a run without it deals zero.
function runsFor(numbers) {
  const runs = structuredClone(group(numbers, 'case'));
  for (const r of Object.values(runs)) for (const k of Object.keys(runs.base.raw)) if (k.endsWith('DPS')) r.raw[k] ??= 0;
  return runs;
}

// A number can be times a plain number: "base.raw.CritMultiplier * 100", because PoB shows 5.05 as 505%.
const value = (x, runs) => { const m = /^(\S+) \* (\d+)$/.exec(x); return m ? look(m[1], runs) * m[2] : look(x, runs); };

/** The answer of each question: numbers, or the place of the right choice. */
export function answersOfCase(c, numbers) {
  const runs = runsFor(numbers);
  return c.questions.map(({answer}) => {
    if (answer.numbers) return {numbers: answer.numbers.map(n => value(n.number, runs))};
    const choice = rightChoice(answer, runs);
    return {choice, text: answer.choices[choice].text};
  });
}

// The rows of a bar list. "loss" shows how much is gone, against the run "base".
function bars({title, stat, show: form, loss, rows}, runs) {
  const of = (run, own) => look(`${run}.${own || stat}`, runs);
  const out = rows.map(r => {
    const n = of(r.run, r.stat), v = loss ? (1 - n / of('base', r.stat)) * 100 : n;
    return {n: v, label: r.label, value: r.say ? fill(r.say, runs) : loss ? `−${show(v, 0)}%` : show(v, form), ...(r.main ? {main: true} : {}), ...(r.note ? {note: fill(r.note, runs)} : {})};
  });
  const most = loss ? 100 : Math.max(...out.map(r => r.n));
  return {title, rows: out.map(({n, ...r}) => ({...r, width: Math.round(Math.max(0, n / most) * 1000) / 10}))};
}

/** The case study as the site shows it: text with numbers, answers inside, no runs. */
export function packCase(c, marking) {
  const runs = runsFor(marking.runs), t = s => fill(s, runs);
  const block = b => b.text ? {text: t(b.text)} : b.bars ? {bars: bars(b.bars, runs)} : b.list ? {list: b.list}
    : {mix: b.mix.map(m => { const v = look(m.stat, runs); return {label: m.label, colour: m.colour, width: Math.round(v * 10) / 10, value: show(v, 0) + '%'}; })};
  return {
    id: c.id, title: c.title, store: c.store, topic: c.topic, lead: t(c.lead), code: c.file.replace(/^builds\//, '').replace(/\.xml$/, ''),
    see: c.see.map(s => ({label: s.label, value: t(s.value)})), steps: c.steps.map(t),
    questions: c.questions.map((q, i) => ({
      topic: q.topic, box: q.box, ask: t(q.ask), ...(q.sub ? {sub: t(q.sub)} : {}), ...(q.about ? {about: t(q.about)} : {}), steps: q.steps.map(t), hint: t(q.hint), why: q.why.map(block),
      ...(q.answer.numbers ? {numbers: q.answer.numbers.map((n, j) => ({label: n.label, number: marking.answers[i].numbers[j], ...(isOdds(n.number) ? {within: WITHIN_ODDS} : {})}))} : {choices: q.answer.choices.map(x => x.text), choice: marking.answers[i].choice}),
    })),
    map: c.map, boxes: Object.fromEntries(Object.entries(c.boxes).map(([k, b]) => [k, {...b, value: t(b.value)}])),
    worth: c.worth.map(w => bars({...w, loss: true}, runs)), written: c.written.map(w => ({...w, ask: t(w.ask), ...(w.about ? {about: t(w.about)} : {})})),
    marking: {build: t(c.marking.build), rules: c.marking.rules.map(t), facts: c.marking.facts.map(t)}, note: c.note, sources: c.sources,
  };
}
