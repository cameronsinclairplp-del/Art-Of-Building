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
  ['a stopped word', 'is stopped', l => { l.idea.more[0] = 'This exercise is easy.'; }],
  ['a sentence that is too long', 'words in one sentence', l => { l.idea.more[0] = 'word '.repeat(26).trim() + '.'; }],
];

export function prove(lesson, marking, fresh) {
  const missed = [];
  for (const [name, expect, change] of BREAKS) {
    const l = copy(lesson), m = copy(marking); change(l, m);
    const found = problems(l, m, fresh).find(p => p.includes(expect));
    if (found) console.log(`  stopped: ${name} -> ${found}`); else missed.push(`the check did not stop ${name}`);
  }
  return missed;
}
