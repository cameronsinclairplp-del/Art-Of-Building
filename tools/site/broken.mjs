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
  ['a word under “terms” and under “again”', 'under "terms" and under "again"', l => { l.again = ['Build code']; l.terms = [{name: 'Build code', meaning: 'A test.'}]; }],
  ['a word under “again” that the text does not explain', 'is not in the text in bold', l => { l.again = ['Fossil']; }],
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

// Lesson 0.0 as a lesson of the SSF section, and case study 1 as SC1. Unchanged, the gate must take them. With trade in them, it must stop them.
export const asSsf = l => ({...copy(l), id: 'S1.1', topic: 'S1'});
const NONE = 'no place in the SSF section';
export const SSF_BREAKS = [
  ['a price in chaos', NONE, l => { l.idea.more[0] = 'This helmet costs {base.life} chaos.'; }],
  ['a price in Divine Orbs', NONE, l => { l.example.result = 'A finished wand is worth {base.life} Divine Orbs.'; }],
  ['the word “price”', NONE, l => { l.questions[2].about = 'Compare the price of the two helmets.'; }],
  ['the word “buy”', NONE, l => { l.game.task = 'Buy a helmet with more life.'; }],
  ['a trade link', NONE, l => { l.questions[3].versions[0].steps.push('Open [the trade site](https://www.pathofexile.com/trade).'); }],
  ['a trade site in the sources', NONE, l => { l.sources.push({name: 'Trade', url: 'https://www.pathofexile.com/trade'}); }],
  ['a number of topics 1 to 14', 'must have topic S1', l => { l.topic = 1; }],
  ['a lesson that the plan does not have', 'has no lesson S1.9', l => { l.id = 'S1.9'; }],
];
export const asSsfCase = (c, title) => { const s = {...copy(c), id: 'SC1', topic: 'S3', title}; s.marking.rules = s.marking.rules.map(t => t.replace(', price', '')); return s; };
export const SSF_CASE_BREAKS = [
  ['a price', NONE, c => { c.lead = 'Her wand costs {base.life} chaos.'; }],
  ['the word “buy”', NONE, c => { c.written[0].ask = 'What do you buy first?'; }],
  ['a trade link', NONE, c => { c.sources.push({name: 'Trade', url: 'https://www.pathofexile.com/trade'}); }],
];

// Lesson S1.1 has a cause card for each of its ten items. The gate must stop each fault that a script can see (docs/PATTERNS.md, "A cause card").
export const CAUSE_BREAKS = [
  ['an option that moves a number and has no card', 'it has no cause card', l => { delete l.diagram.controls[0].options[1].cause; }],
  ['a card without a bar for a number that moves', 'no part of its card has a bar', (l, m, f) => { const c = f['cause/0-1-0'].card; c.lines.forEach(x => { x.without = {}; }); c.bare = c.off = {}; }],
  ['a card whose bars all go the wrong way', 'goes the other way', (l, m, f) => { const c = f['cause/0-1-0'].card, turn = (now, diff) => { for (const k of Object.keys(diff || {})) if (typeof diff[k] === 'number' && typeof now?.[k] === 'number') diff[k] = 2 * now[k] - diff[k]; else if (diff[k] && typeof diff[k] === 'object') turn(now?.[k], diff[k]); };
    [...c.lines.map(x => x.without), c.bare, c.off].forEach(d => turn(c.now, d)); }],
  ['a sixth number beside a card', 'five is the most', l => { l.diagram.show.push(...['str', 'dex', 'int'].map(stat => ({label: stat, stat}))); }],
  ['a kind of card that nobody made', 'lesson.schema.json', l => { l.diagram.controls[0].options[1].cause.kind = 'spell'; }],
  ['a card with a field that its kind does not have', 'shared/cause/item.js', l => { l.diagram.controls[0].options[1].cause.colour = 'red'; }],
  ['a source without its two texts', 'shared/cause/item.js', l => { delete l.diagram.controls[0].options[1].cause.lines; }],
  ['a card with a line that the item does not have', 'has no line', l => { l.diagram.controls[0].options[1].cause.key = '+2 to Level of all Minion Skill Gems'; }],
];

export function prove(lesson, marking, fresh, breaks = BREAKS, problemsOf = problems) {
  const missed = [];
  for (const [name, expect, change] of breaks) {
    const l = copy(lesson), m = copy(marking), f = copy(fresh); change(l, m, f);
    const found = problemsOf(l, m, f).find(p => p.includes(expect));
    if (found) console.log(`  stopped: ${name} -> ${found}`); else missed.push(`the check did not stop ${name}`);
  }
  return missed;
}
