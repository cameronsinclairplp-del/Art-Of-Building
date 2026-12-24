// Proves that the gate still works: it breaks copies of lesson 0.0 on purpose, and the gate must stop each copy.
import {problems} from './gate.mjs';

const copy = x => structuredClone(x);
export const BREAKS = [
  ['a wrong number in the answer key', 'wrong number', (l, m) => { const k = Object.keys(m.runs)[0]; m.runs[k].hitDps = Math.round(m.runs[k].hitDps * 1.05); }],
  ['a wrong answer', 'wrong answer', (l, m) => { m.answers[0][0].number += 90; }],
  ['a wrong number typed in the text', 'typed by hand', l => { l.idea.more[0] = 'This build has 17,250 Hit DPS.'; }],
  ['a missing question', 'lesson.schema.json', l => { l.questions.splice(3, 1); }],
  ['questions in the wrong order', 'in this order', l => { l.questions.push(l.questions.splice(2, 1)[0]); }],
  ['only one version of a number question', 'lesson.schema.json', l => { l.questions[0].versions.pop(); }],
  ['a question without “What this asks”', 'lesson.schema.json', l => { delete l.questions[2].about; }],
  ['“What this asks” that shows the answer', 'shows the answer', (l, m) => { l.questions[0].about = `Type {now.life} in the box.`; }],
  ['“What this asks” with three sentences', 'two is the most', l => { l.questions[3].about = 'Say one thing. Say a second thing. Say a third thing.'; }],
  ['“What this asks” of version 2 that shows the answer', 'version 2: "What this asks" shows the answer', l => { l.questions[0].versions[1].about = `Type {${l.questions[0].versions[1].answer.number}} in the box.`; }],
  ['a stopped word', 'is stopped', l => { l.idea.more[0] = 'This exercise is easy.'; }],
  ['a sentence that is too long', 'words in one sentence', l => { l.idea.more[0] = 'word '.repeat(26).trim() + '.'; }],
];

export const CASE_BREAKS = [
  ['a wrong number in the answer key', 'wrong number', (c, m) => { m.runs['case/noShield'].raw.TotalEHP *= 1.05; }],
  ['a wrong answer', 'wrong answer', (c, m) => { m.answers[1].choice = 0; }],
  ['a wrong number typed in the text', 'typed by hand', c => { c.lead = 'She has 7,100,000 Combined DPS.'; }],
  ['only nine questions', 'needs ten or eleven', c => { c.questions.splice(0, 2); }],
  ['a question without a box on the map', 'place on the map', c => { c.map.damage.pop(); }],
  ['a question without a topic', 'case.schema.json', c => { delete c.questions[3].topic; }],
  ['only one written answer', 'case.schema.json', c => { c.written.pop(); }],
  ['a question without “What this asks”', 'case.schema.json', c => { delete c.questions[2].about; }],
  ['“What this asks” that shows the answer', 'shows the answer', c => { c.questions[2].about = 'It is the wand and Herald of Ash.'; }],
  ['bars without a title', 'case.schema.json', c => { delete c.questions[0].why[0].bars.title; }],
  ['a text that the page does not fill', 'is not filled', c => { c.note += ' {base.raw.TotalEHP}'; }],
  ['a box that shows the answer', 'shows the answer', c => { c.boxes.weak.name = c.questions[1].answer.choices[2].text; }],
];

export function prove(lesson, marking, fresh, breaks = BREAKS, problemsOf = problems) {
  const missed = [];
  for (const [name, expect, change] of breaks) {
    const l = copy(lesson), m = copy(marking); change(l, m);
    const found = problemsOf(l, m, fresh).find(p => p.includes(expect));
    if (found) console.log(`  stopped: ${name} -> ${found}`); else missed.push(`the check did not stop ${name}`);
  }
  return missed;
}
