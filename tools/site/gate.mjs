// The gate: everything that must be true before a lesson goes live. check.mjs uses it.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import Ajv from 'ajv';
import {KINDS, answersOf, pack, screenText, statesOf, versionText} from '../../shared/lesson.js';
import {PLACE, show} from '../../shared/numbers.js';
import {ROOT, json, optionNames, course} from './files.mjs';

const valid = new Ajv({allErrors: false, strict: false}).compile(json(join(ROOT, 'content/lesson.schema.json')));
const stopped = /These have no right use in a lesson, so the check stops them: ([^\n]+)\./.exec(readFileSync(join(ROOT, 'GLOSSARY.md'), 'utf8'))[1].split(', ');
const stop = new RegExp(`\\b(${stopped.map(w => w.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})(s|es)?\\b`, 'i');
const known = optionNames(), map = course();
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const sentences = s => s.split(/(?<=[.!?])\s+|\n/).filter(Boolean);
const close = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= Math.abs(b) * 0.001 : a === b;

// Every text that the learner reads, with its place and its longest sentence.
function texts(l) {
  const out = [], add = (at, t, max = 25) => t && out.push({at, t, max});
  add('title', l.title); add('idea', l.idea.sentence); l.idea.more.forEach(t => add('idea', t));
  for (const k of ['title', 'intro', 'alt']) add('diagram', l.diagram[k]);
  l.diagram.show.forEach(s => add('diagram', s.label)); l.diagram.controls.forEach(c => { add('diagram', c.label); c.options.forEach(o => { add('diagram', o.label); add('diagram', o.say); }); });
  add('example', l.example.title); l.example.lines.forEach(t => add('example', t)); add('example', l.example.result);
  add('build', l.build.name); l.build.steps.forEach(t => add('build step', t, 20)); l.build.see.forEach(s => add('build', s.label));
  l.questions.forEach((q, i) => { add(`question ${i + 1}`, q.guide); q.versions.forEach((v, j) => {
    const at = `question ${i + 1} version ${j + 1}`;
    for (const k of ['ask', 'predict', 'hint', 'why', 'key']) add(at, v[k]);
    v.steps.forEach(t => add(at + ' step', t, 20)); v.answer?.choices?.forEach(c => add(at, c.text)); add(at, v.answer?.label); add(at, v.copy?.label);
  }); });
  add('in your game', l.game.task, 20); add('in your game', l.game.rule);
  l.terms.forEach(t => add(`term ${t.name}`, t.meaning)); l.pictures.forEach(p => add(`picture ${p.name}`, p.alt));
  return out;
}

/** Everything that is wrong with one lesson. An empty list means that it can go live. */
export function problems(l, marking, fresh) {
  const bad = [], say = t => bad.push(t);
  if (!valid(l)) { const e = valid.errors[0]; return [`the file does not follow lesson.schema.json: ${e.instancePath || 'the lesson'} ${e.message}${e.params.additionalProperty ? ` (${e.params.additionalProperty})` : ''}`]; }
  const kinds = l.questions.map(q => q.kind);
  if (kinds.join() !== KINDS.join()) say(`the questions must be ${KINDS.join(', ')}, in this order. They are ${kinds.join(', ')}`);
  if (l.id !== '0.0') {
    const [t, n] = l.id.split('.').map(Number), title = map.topics[t - 1]?.lessons[n - 1];
    if (!title) say(`content/course.json has no lesson ${l.id}`); else if (l.topic !== t) say(`lesson ${l.id} must have topic ${t}`);
  }

  // The diagram: every position is one engine run.
  const d = l.diagram, positions = statesOf(d).length;
  if (positions > 24) say(`the diagram has ${positions} positions, and 24 is the most`);
  if (d.controls.filter(c => c.options.some(o => o.build)).length > 1) say('only one control of the diagram can name builds');
  d.controls.forEach(c => { if (c.kind === 'switch' && c.options.length !== 2) say(`the switch "${c.label}" must have two options: off, then on`); if ((c.start || 0) >= c.options.length) say(`the control "${c.label}" starts at an option that it does not have`); });
  if (d.view !== 'sheet' && !d.show.length) say('the diagram shows no number');
  if (d.view === 'pool' && statesOf(d).some(s => !s.do.some(x => x[0] === 'pool'))) say('each position of a "pool" diagram needs a "pool" reading');

  // Numbers: a fresh engine run against marking/.
  if (!marking) return [...bad, 'marking/ has no file for it. Run npm run answers'];
  for (const key of new Set([...Object.keys(fresh), ...Object.keys(marking.runs)])) {
    if (!fresh[key] || !marking.runs[key]) { say(`run ${key} is not the same in the lesson and in marking/. Run npm run answers`); continue; }
    const walk = (a, b, at) => { for (const k of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
      if (typeof a?.[k] === 'object' || typeof b?.[k] === 'object') walk(a?.[k], b?.[k], `${at}.${k}`);
      else if (!close(a?.[k], b?.[k])) say(`wrong number: ${at}.${k} is ${b?.[k]} in marking/, and the engine says ${a?.[k]}`);
    } };
    walk(fresh[key], marking.runs[key], key);
  }
  let packed;
  try {
    const now = answersOf(l, fresh);
    now.forEach((vs, i) => vs.forEach((a, j) => { const b = marking.answers[i]?.[j] || {};
      for (const k of Object.keys(a)) if (!close(b[k], a[k])) say(`wrong answer: question ${i + 1} version ${j + 1} is ${JSON.stringify(b[k])} in marking/, and the engine says ${JSON.stringify(a[k])}`); }));
    now.slice(0, 2).forEach(([a, b], i) => { if (a.number !== undefined && b.number !== undefined && Math.abs(a.number / b.number - 1) <= 0.02) say(`both versions of question ${i + 1} have the same answer`); });
    packed = pack(l, {...marking, answers: now, runs: fresh});
  } catch (e) { return [...bad, `a number in the text does not work: ${e.message}`]; }

  // Words.
  const all = texts(l), facts = new Set(l.facts.map(f => f.number)), whole = all.map(x => x.t).join('\n');
  for (const {at, t, max} of all) {
    for (const s of sentences(t)) if (words(s) > max) say(`${at}: ${words(s)} words in one sentence, and ${max} is the most: "${s}"`);
    const w = stop.exec(t); if (w) say(`${at}: the word "${w[0]}" is stopped in GLOSSARY.md`);
    for (const m of t.replace(PLACE, '').replace(/\]\([^)\s]*\)/g, ']').matchAll(/\d[\d.,]*/g)) { const n = m[0].replace(/[.,]+$/, ''); if (!facts.has(n)) say(`${at}: the number ${n} is typed by hand. Take it from a run, or list it in "facts" with its source`); }
  }
  for (let n = 1; n <= 11; n++) {
    if (n === 2) { packed.diagram.controls.forEach(c => c.options.forEach(o => words(`${packed.diagram.intro} ${o.say || ''}`) > 80 && say('screen 2 has more than 80 words'))); continue; }
    if (words(screenText(packed, n)) > 80) say(`screen ${n} has ${words(screenText(packed, n))} words, and 80 is the most`);
  }
  packed.questions.slice(0, 2).forEach((q, i) => { if (words(versionText(q.versions[1])) > 80) say(`question ${i + 1} version 2 has more than 80 words`); });
  // Screens 1 to 4 must not show the answer of question 1 or 2.
  const before = [1, 2, 3, 4].map(n => screenText(packed, n)).join('\n');
  const moved = Object.values(packed.diagram.states).flatMap(s => [...s.v, ...Object.values(s.sheet || {}).filter(x => typeof x === 'number')]);
  packed.questions.slice(0, 2).forEach((q, i) => q.versions.forEach((v, n) => { const a = v.number;
    if (a >= 100 && n === 0 && before.includes(show(a))) say(`question ${i + 1}: an earlier screen shows its answer, ${show(a)}`);
    else if (a >= 100 && moved.some(x => show(x) === show(a))) say(`question ${i + 1} version ${n + 1}: a position of the diagram shows its answer, ${show(a)}`); }));

  // Lists.
  for (const o of l.options) if (!known.includes(o)) say(`content/options.json has no option "${o}"`);
  for (const t of l.terms) if (!whole.toLowerCase().includes(t.name.toLowerCase())) say(`the term "${t.name}" is not in the text`);
  for (const p of l.pictures) if (!whole.includes(p.name)) say(`the picture "${p.name}" is for a name that is not in the text`);
  const gems = [...JSON.stringify(l).matchAll(/\["(?:gemLevel|gemQuality|gemOff|gemOn|main|swapGem)","([^"]+)"(?:,"([^"]+)")?/g)].flatMap(m => [m[1], m[2]]).filter(Boolean);
  for (const g of new Set(gems)) if (whole.includes(g) && !l.pictures.some(p => p.name === g)) say(`the gem "${g}" has no picture`);
  for (const s of l.build.see) if (l.runs[s.number.split('.')[0]]?.do?.length) say(`build: "${s.label}" must come from a run without changes`);
  return bad;
}

/** Everything that is wrong between lessons. */
export function together(list) {
  const bad = [], first = {};
  for (const l of list) for (const t of l.terms) { const k = t.name.toLowerCase(); if (first[k]) bad.push(`"${t.name}" is defined in ${first[k]} and again in ${l.id}`); else first[k] = l.id; }
  return bad;
}
