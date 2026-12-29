// The gate: everything that must be true before a lesson goes live. check.mjs uses it.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import Ajv from 'ajv';
import {KINDS, answersOf, cardsAt, isSsf, pack, screenText, statesOf, versionText} from '../../shared/lesson.js';
import {answers} from '../../shared/cause/key.js';
import {KINDS as CAUSES, allCauses, cardsOf, hasCards, numbersOf, whereOf} from '../../shared/cause/index.js';
import {EVERY, moved as moves, pct} from '../../shared/cause/common.js';
import {answersOfCase, packCase} from '../../shared/case.js';
import {PLACE, near, show} from '../../shared/numbers.js';
import {ROOT, json, optionNames, allTopics, allCases} from './files.mjs';

const form = name => new Ajv({allErrors: false, strict: false}).compile(json(join(ROOT, 'content', name)));
const valid = form('lesson.schema.json'), validCase = form('case.schema.json');
// Each kind of cause card has its own fields: the schema in shared/cause/<kind>.js.
const validCause = Object.fromEntries(Object.entries(CAUSES).map(([k, x]) => [k, new Ajv({allErrors: false, strict: false}).compile({type: 'object', additionalProperties: false, ...x.schema, properties: {kind: {const: k}, ...EVERY, ...x.schema.properties}})]));
/** waiting: the SSF lessons that have no cause card yet. It started with 37 lessons, and it only gets shorter. list: the lessons where a list of modifiers is the cause, each with its reason. */
export const WAITING = json(join(ROOT, 'tools/site/causes.json'));
const stopped = /These have no right use in a lesson, so the check stops them: ([^\n]+)\./.exec(readFileSync(join(ROOT, 'GLOSSARY.md'), 'utf8'))[1].split(', ');
const stop = new RegExp(`\\b(${stopped.map(w => w.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')).join('|')})(s|es)?\\b`, 'i');
const known = optionNames(), topics = allTopics();
const words = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const sentences = s => s.split(/(?<=[.!?])\s+|\n/).filter(Boolean);
const close = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) <= Math.abs(b) * 0.001 : a === b;

// Every text that the learner reads, with its place and its longest sentence.
function texts(l) {
  const out = [], add = (at, t, max = 25) => t && out.push({at, t, max});
  add('title', l.title); add('idea', l.idea.sentence); l.idea.more.forEach(t => add('idea', t));
  for (const k of ['title', 'intro', 'alt']) add('diagram', l.diagram[k]);
  l.diagram.show.forEach(s => add('diagram', s.label)); l.diagram.controls.forEach(c => { add('diagram', c.label); c.options.forEach(o => { add('diagram', o.label); add('diagram', o.say); }); });
  for (const c of allCauses(l.diagram)) for (const k of CAUSES[c.kind]?.texts || []) add('diagram', c[k]);
  add('example', l.example.title); l.example.lines.forEach(t => add('example', t)); add('example', l.example.result);
  add('build', l.build.name); l.build.steps.forEach(t => add('build step', t, 20)); l.build.see.forEach(s => add('build', s.label));
  l.questions.forEach((q, i) => { add(`question ${i + 1}`, q.guide); add(`question ${i + 1}, what this asks`, q.about); q.versions.forEach((v, j) => {
    const at = `question ${i + 1} version ${j + 1}`;
    for (const k of ['ask', 'about', 'predict', 'hint', 'why', 'key']) add(at, v[k]);
    v.steps.forEach(t => add(at + ' step', t, 20)); v.answer?.choices?.forEach(c => add(at, c.text)); add(at, v.answer?.label); add(at, v.copy?.label);
  }); });
  add('in your game', l.game.task, 20); add('in your game', l.game.rule);
  l.terms.forEach(t => add(`term ${t.name}`, t.meaning)); l.pictures.forEach(p => add(`picture ${p.name}`, p.alt));
  return out;
}

// A fresh engine run against marking/.
function compared(marking, fresh) {
  const bad = [], say = t => bad.push(t);
  for (const key of new Set([...Object.keys(fresh), ...Object.keys(marking.runs)])) {
    if (!fresh[key] || !marking.runs[key]) { say(`run ${key} is not the same in the lesson and in marking/. Run npm run answers`); continue; }
    const walk = (a, b, at) => { for (const k of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
      if (typeof a?.[k] === 'object' || typeof b?.[k] === 'object') walk(a?.[k], b?.[k], `${at}.${k}`);
      else if (!close(a?.[k], b?.[k])) say(`wrong number: ${at}.${k} is ${b?.[k]} in marking/, and the engine says ${a?.[k]}`);
    } };
    walk(fresh[key], marking.runs[key], key);
  }
  return bad;
}
// The words and the hand-typed numbers in a list of texts.
function wording(all, facts) {
  const bad = [], say = t => bad.push(t);
  for (const {at, t, max} of all) {
    for (const s of sentences(t)) if (words(s) > max) say(`${at}: ${words(s)} words in one sentence, and ${max} is the most: "${s}"`);
    const w = stop.exec(t); if (w) say(`${at}: the word "${w[0]}" is stopped in GLOSSARY.md`);
    for (const m of t.replace(PLACE, '').replace(/\]\([^)\s]*\)/g, ']').matchAll(/\d[\d.,]*/g)) { const n = m[0].replace(/[.,]+$/, ''); if (!facts.has(n)) say(`${at}: the number ${n} is typed by hand. Take it from a run, or list it in "facts" with its source`); }
  }
  return bad;
}

// The SSF section has no trade: no price, no trade link and no "buy". A count of materials, such as "54 Orbs of Alteration", is not a price. See rules 1 and 3 of docs/SSF.md.
const COUNT = String.raw`(?:\d[\d.,]*\s?k?|\{[^{}]*\})\s*`, CURRENCY = '(?:chaos|divines?|exalt(?:s|ed)?|mirrors?)';
const TRADE = [
  ['the word', /\b(?:buy|buys|buying|buyer|bought|purchas(?:e|es|ed|ing))\b/i],
  ['a price', /\b(?:prices?|priced|pricey)\b/i],
  // "40 chaos" and "3 div" are prices. "1 Chaos Orb", "40 chaos damage" and "40% chaos resistance" are not.
  ['a price', new RegExp(String.raw`(?<![\d.,])${COUNT}(?:${CURRENCY}(?=\s*(?:$|[.,;:!?)/]|(?:each|per|for|on|in|at|or|and|to)\b))|(?:divs?|exa?|c)\b)`, 'i')],
  ['a price', new RegExp(String.raw`\b(?:worth|sells? for|sold for|costs? you)\s+(?:about |around |only |up to )?${COUNT}${CURRENCY}\b`, 'i')],
];
const LINK = /pathofexile\.com\/(?:[a-z]+\/)?trade|poe\.trade|poeprices\.info|tradeofexile|poe\.ninja\/(?!(?:poe1\/)?builds)\w/i;
/** Everything in these texts that belongs to trade. all is a list of {at, t}. whole is the file as one text, for the links. */
export function shopping(all, whole = '') {
  const bad = [];
  for (const {at, t} of all) {
    // "No price" and "without a price" say the rule of the section, so they can stay.
    const plain = t.replace(/\]\([^)\s]*\)/g, ']').replace(/\b(?:no|without an?|without any|never a|not a) prices?\b/gi, '');
    // "Maximum hits: 9,000 fire, 4,000 chaos" is a list of damage types, so its chaos is no currency. A sentence that says what something costs stays under the rule.
    const said = sentences(plain).map(s => /\b(hits?|resistances?|damage)\b/i.test(s) && !/\b(costs?|pays?|paid|worth|spend|sells?|sold)\b/i.test(s) ? s.replace(/\bchaos\b/gi, '') : s).join(' ');
    for (const [what, find] of TRADE) { const m = find.exec(said); if (m) { bad.push(`${at}: ${what} "${m[0].trim()}" has no place in the SSF section. She never trades`); break; } }
  }
  const link = LINK.exec(whole); if (link) bad.push(`the trade link "${link[0]}" has no place in the SSF section. She never trades`);
  return bad;
}

// The site prints a place such as {base.hitDps} as it stands, when shared/ does not fill that text.
const unfilled = packed => [...new Set([...JSON.stringify(packed).matchAll(/\{\w+\.[^{}"]+\}/g)].map(m => m[0]))].map(p => `the page shows the raw text ${p}, because this text is not filled`);

/** The part of the cause test (docs/plan/ssf-causes.md) that a script can see: each option that moves a shown number has a card with a bar for that number.
 * Options and combinations: for each control, each option against the start of that control, in every position of the other controls. */
export function causeFaults(l, packed) {
  const d = l.diagram, p = packed.diagram, start = p.start.split('-').map(Number), bad = new Set(), still = hasCards(d) && cardsOf(d).some(c => c.still);
  for (const st of statesOf(d)) d.controls.forEach((c, n) => {
    const i = st.at[n]; if (i === start[n] || (still && st.at.some((x, m) => m !== n && x !== start[m]))) return;
    const from = p.states[st.at.map((x, m) => m === n ? start[n] : x).join('-')], now = p.states[st.key], cards = cardsAt(p, n, i, st.at);
    d.show.forEach((s, t) => { const was = from.v[t], is = now.v[t]; if (was === is || (was && !moves(pct(is, was)))) return;
      if (!cards.length) bad.add(`“${c.options[i].label}” of “${c.label}” moves “${s.label}”, and it has no cause card`);
      else if (!cards.some(x => x.parts.some(q => moves(q.d[t])))) bad.add(`“${c.options[i].label}” of “${c.label}” moves “${s.label}”, and no part of its card has a bar for it`);
      else if (!cards.some(x => answers(x, t, is > was))) bad.add(`“${c.options[i].label}” of “${c.label}” moves “${s.label}” ${is > was ? 'up' : 'down'}, and each bar for it on its card goes the other way`); });
  });
  // “Why?” compares with the start of the whole diagram. So in every position, the card of a control that moved must answer it.
  if (!still) for (const st of statesOf(d)) d.show.forEach((s, t) => { const was = p.states[p.start].v[t], is = p.states[st.key].v[t]; if (was === is || (was && !moves(pct(is, was)))) return;
    const cards = d.controls.flatMap((c, n) => st.at[n] === start[n] ? [] : cardsAt(p, n, st.at[n], st.at));
    if (cards.length && !cards.some(x => answers(x, t, is > was))) bad.add(`in the position ${st.key}, “${s.label}” goes ${is > was ? 'up' : 'down'}, and no card of a control that moved has a bar that goes the same way`); });
  for (const [k, c] of Object.entries(p.cards || {})) if (c.parts.some((q, i, a) => i && Math.max(...q.d.map(Math.abs)) > Math.max(...a[i - 1].d.map(Math.abs)) + 1e-9)) bad.add(`the parts of the card ${k} do not stand in the order of their largest move`);
  // The page draws no bar for a part that is not there now, so such a part may not have one.
  for (const [k, c] of Object.entries(p.cards || {})) for (const q of c.parts) if (q.tone === 'absent' && q.d.some(moves)) bad.add(`the part “${q.text}” of the card ${k} is "absent", and it has a bar that the page does not show`);
  return [...bad];
}
/** The faults of a lesson that must pass, and a lesson on the waiting list that passes already. */
export function causeTest(l, packed, lists = WAITING) {
  const wait = lists.waiting.includes(l.id), list = lists.list[l.id], bad = [];
  if (list !== undefined) { if (wait) bad.push('it is on the waiting list and under "list" in tools/site/causes.json'); if (!/\w.{30}/.test(list)) bad.push('tools/site/causes.json needs a reason for a lesson under "list"'); if (l.diagram.view !== 'pool' && !statesOf(l.diagram).every(s => s.do.some(x => /^(pool|odds|weight)$/.test(x[0])))) bad.push('it is under "list" in tools/site/causes.json, and its diagram has no list of modifiers'); return bad; }
  const faults = causeFaults(l, packed);
  if (!wait) return faults;
  return hasCards(l.diagram) && !faults.length ? ['its cause cards are complete, so it must leave the waiting list in tools/site/causes.json'] : [];
}

/** Everything that is wrong with one lesson. An empty list means that it can go live. */
export function problems(l, marking, fresh, lists = WAITING) {
  const bad = [], say = t => bad.push(t);
  if (!valid(l)) { const e = valid.errors[0]; return [`the file does not follow lesson.schema.json: ${e.instancePath || 'the lesson'} ${e.message}${e.params.additionalProperty ? ` (${e.params.additionalProperty})` : ''}`]; }
  const kinds = l.questions.map(q => q.kind);
  if (kinds.join() !== KINDS.join()) say(`the questions must be ${KINDS.join(', ')}, in this order. They are ${kinds.join(', ')}`);
  if (l.id !== '0.0') {
    const [t, n] = l.id.split('.'), topic = topics.find(x => String(x.id) === t);
    if (!topic?.lessons[n - 1]) say(`content/course.json has no lesson ${l.id}`); else if (l.topic !== topic.id) say(`lesson ${l.id} must have topic ${t}`);
  }

  // The diagram: every position is one engine run.
  const d = l.diagram, positions = statesOf(d).length;
  if (positions > 24) say(`the diagram has ${positions} positions, and 24 is the most`);
  if (d.controls.filter(c => c.options.some(o => o.build)).length > 1) say('only one control of the diagram can name builds');
  d.controls.forEach(c => { if (c.kind === 'switch' && c.options.length !== 2) say(`the switch "${c.label}" must have two options: off, then on`); if ((c.start || 0) >= c.options.length) say(`the control "${c.label}" starts at an option that it does not have`); });
  if (d.view !== 'sheet' && !d.show.length) say('the diagram shows no number');
  if (d.view === 'pool' && statesOf(d).some(s => !s.do.some(x => x[0] === 'pool'))) say('each position of a "pool" diagram needs a "pool" reading');
  // The cause cards join each part to a tile with a colour, and the page has five such colours.
  for (const c of allCauses(d)) if (!validCause[c.kind](c)) { const e = validCause[c.kind].errors[0]; return [...bad, `the cause "${c.kind}" does not follow the schema in shared/cause/${c.kind}.js: ${e.instancePath || 'the cause'} ${e.message}${e.params.additionalProperty ? ` (${e.params.additionalProperty})` : ''}`]; }
  if (hasCards(d)) {
    if (!['tiles', 'sum', 'sheet'].includes(d.view)) say(`a cause card needs the view "tiles", "sum" or "sheet", and not "${d.view}"`);
    if (!d.show.length) say('a cause card needs a number in "show", so that a part has a tile');
    if (d.show.length > 5) say(`the diagram shows ${d.show.length} numbers beside a cause card, and five is the most`);
    d.controls.forEach(c => { if (c.cause && c.kind === 'choose') say(`the control "${c.label}" is a "choose" control, so each of its options needs its own cause`); if (c.kind === 'switch' && c.options.some(o => o.cause)) say(`the switch "${c.label}" needs one cause for the control, and none on its options`); });
    if (bad.length) return bad;
  }

  // Numbers: a fresh engine run against marking/.
  if (!marking) return [...bad, 'marking/ has no file for it. Run npm run answers'];
  bad.push(...compared(marking, fresh));
  let packed;
  try {
    const now = answersOf(l, fresh);
    now.forEach((vs, i) => vs.forEach((a, j) => { const b = marking.answers[i]?.[j] || {};
      for (const k of Object.keys(a)) if (!close(b[k], a[k])) say(`wrong answer: question ${i + 1} version ${j + 1} is ${JSON.stringify(b[k])} in marking/, and the engine says ${JSON.stringify(a[k])}`); }));
    packed = pack(l, {...marking, answers: now, runs: fresh});
    now.slice(0, 2).forEach(([a, b], i) => { if (a.number !== undefined && b.number !== undefined && near(a.number, b.number, packed.questions[i].versions[1].within)) say(`both versions of question ${i + 1} have the same answer`); });
  } catch (e) { return [...bad, `a number in the text does not work: ${e.message}`]; }

  for (const p of unfilled(packed)) say(p);

  // Words.
  const all = texts(l), facts = new Set(l.facts.map(f => f.number)), whole = all.map(x => x.t).join('\n');
  bad.push(...wording(all, facts));
  if (isSsf(l.id)) bad.push(...shopping(all, JSON.stringify(l)));
  for (let n = 1; n <= 11; n++) {
    if (n === 2) { packed.diagram.controls.forEach((c, k) => c.options.forEach((o, i) => { const w = Math.max(0, ...[[], ...cardsAt(packed.diagram, k, i).map(whereOf)].map(t => words([packed.diagram.intro, o.say, ...t].filter(Boolean).join(' ')))); if (w > 80) say(`screen 2 has ${w} words with “${o.label}”, and 80 is the most`); })); continue; }
    const most = n >= 5 && n <= 9 ? 110 : 80; // a question screen also holds "What this asks"
    if (words(screenText(packed, n)) > most) say(`screen ${n} has ${words(screenText(packed, n))} words, and ${most} is the most`);
  }
  packed.questions.slice(0, 2).forEach((q, i) => { if (words(versionText(q.versions[1])) > 110) say(`question ${i + 1} version 2 has more than 110 words`); });
  // "What this asks": one or two sentences, and never the answer.
  packed.questions.forEach((q, i) => { let last;
    q.versions.forEach((v, j) => { const about = v.about; if (!about) return;
      if (about !== last && sentences(about).length > 2) say(`question ${i + 1}: "What this asks" has ${sentences(about).length} sentences, and two is the most`); last = about;
      const a = v.number !== undefined ? (v.number >= 100 ? show(v.number) : null) : v.choices?.[v.choice];
      if (a && about.toLowerCase().includes(a.toLowerCase())) say(`question ${i + 1} version ${j + 1}: "What this asks" shows the answer, ${a}`); }); });
  // Screens 1 to 4 must not show the answer of question 1 or 2.
  const before = [1, 2, 3, 4].map(n => screenText(packed, n)).join('\n');
  const moved = Object.values(packed.diagram.states).flatMap(s => [...s.v, ...Object.values(s.sheet || {}).filter(x => typeof x === 'number')]);
  // A cause card shows more numbers: each one that a part moves.
  for (const c of Object.values(packed.diagram.cards || {})) moved.push(...numbersOf(c));
  packed.questions.slice(0, 2).forEach((q, i) => q.versions.forEach((v, n) => { const a = v.number;
    if (a >= 100 && n === 0 && before.includes(show(a))) say(`question ${i + 1}: an earlier screen shows its answer, ${show(a)}`);
    else if (a >= 100 && moved.some(x => show(x) === show(a))) say(`question ${i + 1} version ${n + 1}: a position of the diagram shows its answer, ${show(a)}`); }));

  if (isSsf(l.id)) bad.push(...causeTest(l, packed, lists));

  // Lists.
  for (const o of l.options) if (!known.includes(o)) say(`content/options.json has no option "${o}"`);
  for (const t of l.terms) if (!whole.toLowerCase().includes(t.name.toLowerCase())) say(`the term "${t.name}" is not in the text`);
  for (const w of l.again || []) {
    if (l.terms.some(t => t.name.toLowerCase() === w.toLowerCase())) say(`the word "${w}" stands under "terms" and under "again"`);
    if (![...whole.matchAll(/\*\*(.+?)\*\*/g)].some(m => m[1].toLowerCase().includes(w.toLowerCase()))) say(`the word "${w}" of "again" is not in the text in bold`);
  }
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
  for (const l of list) for (const w of l.again || []) { const home = first[w.toLowerCase()]; if (!home || isSsf(home)) bad.push(`${l.id} explains "${w}" again, and no lesson of topics 1 to 14 defines it`); }
  return bad;
}

// Every text of a case study that the learner reads.
function caseTexts(c) {
  const out = [], add = (at, t, max = 25) => t && out.push({at, t, max});
  add('title', c.title); add('start', c.lead); c.see.forEach(s => { add('start', s.label); add('start', s.value); }); c.steps.forEach(t => add('start', t, 20)); add('note', c.note.replace(/\d+\/\d+\/\d+|v?\d+(\.\d+)+/g, '')); // a date and a version are not game numbers
  const bars = (at, b) => { add(at, b.title); b.rows.forEach(r => { add(at, r.label); add(at, r.note); add(at, r.say); }); };
  c.questions.forEach((q, i) => { const at = `question ${i + 1}`;
    add(at, q.ask); add(at, q.sub); add(at + ', what this asks', q.about); q.steps.forEach(t => add(at + ' step', t, 20)); add(at, q.hint); (q.answer.choices || []).forEach(x => add(at, x.text)); (q.answer.numbers || []).forEach(x => add(at, x.label));
    q.why.forEach(b => { add(at, b.text); if (b.bars) bars(at, b.bars); (b.mix || []).forEach(m => add(at, m.label)); (b.list || []).forEach(x => { add(at, x.big); add(at, x.name); add(at, x.text); }); });
  });
  Object.entries(c.boxes).forEach(([k, b]) => { add(`box ${k}`, b.name); add(`box ${k}`, b.value); add(`box ${k}`, b.until); });
  c.worth.forEach(w => bars('results', w)); c.written.forEach(w => { add('written answer', w.ask); add('written answer, what this asks', w.about); });
  return out;
}

/** Everything that is wrong with one case study. An empty list means that it can go live. */
export function caseProblems(c, marking, fresh) {
  if (!validCase(c)) { const e = validCase.errors[0]; return [`the file does not follow case.schema.json: ${e.instancePath || 'the case study'} ${e.message}${e.params.additionalProperty ? ` (${e.params.additionalProperty})` : ''}`]; }
  const bad = [], say = t => bad.push(t), listed = allCases().find(x => x.id === c.id);
  if (!listed) say(`content/course.json has no case study ${c.id}`); else if (listed.title !== c.title) say('content/course.json has another title for it');
  // One box on the build map for each question. A written answer can be one of the ten questions: then it has a topic and a box too.
  const asked = [...c.questions, ...c.written].map(q => q.box).filter(Boolean), placed = Object.values(c.map).flat();
  if (asked.length < 10 || asked.length > 11) say(`it has ${asked.length} questions, and it needs ten or eleven`);
  for (const b of new Set([...asked, ...placed, ...Object.keys(c.boxes)])) for (const [where, list] of [['question', asked], ['place on the map', placed], ['entry in "boxes"', Object.keys(c.boxes)]]) {
    const n = list.filter(x => x === b).length; if (n !== 1) say(`the box "${b}" has ${n || 'no'} ${where}${n > 1 ? 's' : ''}. It needs one`);
  }
  if (!marking) return [...bad, 'marking/ has no file for it. Run npm run answers'];
  bad.push(...compared(marking, fresh));
  try {
    const now = answersOfCase(c, fresh);
    now.forEach((a, i) => { if (JSON.stringify(a) !== JSON.stringify(marking.answers[i])) say(`wrong answer: question ${i + 1} is ${JSON.stringify(marking.answers[i])} in marking/, and the engine says ${JSON.stringify(a)}`);
      // A box that waits must not show the right choice.
      const b = c.boxes[c.questions[i].box]; if (a.text && b && (b.until || b.name).toLowerCase() === a.text.toLowerCase()) say(`question ${i + 1}: its box on the map shows the answer`); });
    const p = packCase(c, {...marking, answers: now, runs: fresh});
    for (const x of unfilled(p)) say(x);
    p.questions.forEach((q, i) => { (q.numbers || []).forEach(n => { if ([q.ask, q.sub, q.about, q.hint, ...q.steps].join('\n').includes(show(n.number))) say(`question ${i + 1} shows its answer, ${show(n.number)}`); });
      // "What this asks": one or two sentences, and never the right choice.
      if (q.about && sentences(q.about).length > 2) say(`question ${i + 1}: "What this asks" has ${sentences(q.about).length} sentences, and two is the most`);
      if (q.about && q.choices && q.about.toLowerCase().includes(q.choices[q.choice].toLowerCase())) say(`question ${i + 1}: "What this asks" shows the answer, ${q.choices[q.choice]}`); });
    c.written.forEach((w, i) => { if (w.about && sentences(w.about).length > 2) say(`written answer ${i + 1}: "What this asks" has more than two sentences`); });
  } catch (e) { return [...bad, `a number in the text does not work: ${e.message}`]; }
  bad.push(...wording(caseTexts(c), new Set(c.facts.map(f => f.number))));
  if (isSsf(c.id)) bad.push(...shopping([...caseTexts(c), ...[c.marking.build, ...c.marking.rules, ...c.marking.facts].map(t => ({at: 'marking', t}))], JSON.stringify(c)));
  return bad;
}

/** Everything that is wrong with the two exams. The marks must be the marks of docs/SPEC.md. */
export function examProblems(x) {
  const spec = /<exams>([\s\S]*?)<\/exams>/.exec(readFileSync(join(ROOT, 'docs/SPEC.md'), 'utf8'))[1], all = [], add = (at, t, max = 25) => all.push({at, t, max});
  // The spec writes 5 million and 1.3 million. The page writes the number in full.
  const said = spec.replace(/([\d.]+) million/g, (_, n) => (Number(n) * 1e6).toLocaleString('en-US')), bad = [];
  x.rules.forEach(t => add('rule', t)); add('after', x.after);
  for (const e of x.exams) {
    const at = `exam ${e.id}`, part = said.split(/(?=Exam \d:|Both exams:)/).find(t => t.startsWith(`Exam ${e.id}:`));
    for (const t of [e.title, e.lead, e.first?.text, e.first?.label, ...e.boxes.flatMap(b => b.slice(1))]) if (t) add(at, t);
    e.steps.forEach(t => add(`${at} step`, t, 20));
    for (const [k, v] of e.marks) { const n = /[\d,]+/.exec(v)[0]; if (!part?.includes(n)) bad.push(`${at}: the mark ${k} is ${n}, and docs/SPEC.md says something else`); }
  }
  return [...bad, ...wording(all, new Set(['75', '92', '80', '2']))];
}

/** Everything that is wrong with the topic checks in content/course.json. ids are the live lessons. A topic with fewer than five lessons uses a lesson for two questions. */
export function checkProblems(ids, list = topics) {
  const bad = [];
  for (const t of list) {
    if (!t.check) continue;
    const say = x => bad.push(`the check of topic ${t.id}: ${x}`), all = t.lessons.map((_, i) => `${t.id}.${i + 1}`), shown = t.check.flatMap(c => c.lessons);
    if (t.check.length !== 5) say(`it has ${t.check.length} questions, and it needs five`);
    for (const c of t.check) { if (!all.includes(c.from) || !ids.includes(c.from)) say(`lesson ${c.from} is not a live lesson of this topic`); if (![1, 2].includes(c.question)) say('the page can only check question 1 or 2 of a lesson'); if (!c.lessons.includes(c.from)) say(`the question from ${c.from} does not send him to ${c.from}`); }
    for (const id of all) { const n = shown.filter(x => x === id).length; if (n < 1 || n > 1 && all.length >= 5) say(`lesson ${id} stands under ${n} questions, and it needs one`); if (!ids.includes(id)) say(`lesson ${id} is not live yet`); }
    t.check.forEach((c, i) => t.check.slice(0, i).some(x => x.from === c.from && x.question === c.question) && say(`it asks question ${c.question} of lesson ${c.from} two times`));
    for (const id of shown) if (!all.includes(id)) say(`${id} is not a lesson of this topic`);
  }
  return bad;
}
