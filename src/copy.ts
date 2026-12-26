// The blocks of text that go to Claude, and the learner report.
import {KIND_NAMES, SCREENS, caseLabel, isSsf, screenText, versionText} from '../shared/lesson.js';
import {show} from '../shared/numbers.js';
import type {Case, Lesson, Version} from './types';
import {answerOf, get, getCase} from './store';
import {SITE, allCases, allTopics, course, isDone, loadBuild, loadCase, loadLesson, topicName} from './course';

const ABOUT = 'Path of Exile 1, patch 3.30, Path of Building (PoB) v2.69.1';
const link = (id: string, screen?: number) => `${SITE}#/lesson/${id}${screen === undefined ? '' : '/' + screen}`;
const plain = (s: string) => s.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g, '$1 ($2)').replace(/\[([^\]]+)\]\(#[^)\s]+\)/g, '$1');

const RULES = `MARKING RULES
1. Mark the reason, not the words. PoB numbers pass within 2%, simulator results within 15%, and live prices pass on the method.
2. For a wrong answer, give one hint and wait for one retry. Then show the worked answer. Do not show the answer key before that.
3. Use short, plain sentences, and one small example where it helps.
4. At the end, give one score code for each lesson, such as 3.2-RHR. It has one letter for each of questions 3, 4 and 5: R is right, H is right after the hint, W is wrong.`;
// What docs/SSF.md, marking, says about a lesson of the SSF section.
const SSF_RULES = `
5. A lesson with an S in its number is about solo self-found (SSF) play, so no answer has a price. A cost is a count of materials, and it passes within 15% of the key.
6. A question can ask me to choose: craft now, farm first, or wear something else. Each of the three can be right. Pass my reason when it has the cost in materials and the gain from PoB.`;

export function markBlock(lessons: Lesson[]) {
  const one = (l: Lesson) => `LESSON ${l.id}: ${l.title}\n${link(l.id)}\n\n` + [2, 3, 4].map(i => {
    const q = l.questions[i], v = q.versions[0];
    return `Question ${i + 1} (${KIND_NAMES[q.kind]}): ${plain(versionText(v))}\nMy answer: ${answerOf(l.id, i).text?.trim() || '(empty)'}\nAnswer key: ${plain(v.key!)}`;
  }).join('\n\n');
  return `Mark my answers to ${lessons.length === 1 ? 'one lesson' : lessons.length + ' lessons'} of the course "Art of Building" (${ABOUT}).\n\n${RULES}${lessons.some(l => isSsf(l.id)) ? SSF_RULES : ''}\n\n${lessons.map(one).join('\n\n')}\n`;
}

export async function stuckBlock(l: Lesson, n: number, words: string, warm?: {from: string; v: Version}) {
  const q = n >= 5 && n <= 9 ? n - 5 : -1, a = q >= 0 ? answerOf(l.id, q) : null, v = warm?.v ?? l.questions[q]?.versions[0];
  const soFar = a && [a.predict && `I expected ${a.predict}`, a.text, a.tries.length ? `I tried ${a.tries.join(', ')}` : ''].filter(Boolean).join('. ');
  return `I am stuck in lesson ${l.id}, "${l.title}", of the course "Art of Building" (${ABOUT}).
${link(l.id, n)}
Screen: ${SCREENS[n]}${warm ? ` (a question from lesson ${warm.from})` : ''}

THE TEXT ON THE SCREEN
${plain(warm ? versionText(warm.v) : screenText(l, n))}
${a ? `\nMy answer so far: ${soFar || '(nothing yet)'}\n` : ''}
What confuses me: ${words.trim() || '(not written)'}

Explain it in short, plain sentences for a 15-year-old who has never played. Put one idea in each sentence. Define each game word when you first use it. Give one small example.${v ? ' Do not give me the answer to the question.' : ''}

The PoB build code of this lesson, if you need it:
${await loadBuild(v?.code ?? l.build.code)}
`;
}

const caseName = (c: Case) => `"${caseLabel(c.id)}: ${c.title}" (${ABOUT})`;

export function caseStuck(c: Case, i: number, words: string) {
  const q = c.questions[i], s = getCase(c.store), tried = s.tried[i] ?? [];
  const screen = q ? `Question ${i + 1}: ${plain([q.ask, q.sub, q.about && `What this asks: ${q.about}`].filter(Boolean).join(' '))}\nSteps on the screen: ${q.steps.map((t, n) => `${n + 1}. ${plain(t)}`).join(' ')}\n${q.choices ? `Choices: ${q.choices.join(' / ')}\n` : ''}My tries so far: ${tried.map(t => (typeof t === 'number' ? q.choices?.[t] : t)).join(', ') || 'none'}`
    : i < 0 ? `Screen: the start\n${c.steps.map((t, n) => `${n + 1}. ${plain(t)}`).join(' ')}` : `Screen: the results\n${c.written.map((w, n) => `${n + 1}. ${w.ask}`).join('\n')}`;
  return `I am stuck in ${caseName(c)}.\n${screen}\nWhat confuses me: ${words.trim() || '(not written)'}\n\n${c.marking.build}\n\nExplain it in short, plain sentences for someone who is learning, with one small example.${q && !s.done[i] ? ' Do not give me the answer to the question.' : ''}\n`;
}

export function caseMark(c: Case) {
  const s = getCase(c.store), rules = [...c.marking.rules, `At the end, give one score code, such as ${c.id}-RH. It has one letter for each written answer: R is right, H is right after the hint, W is wrong.`];
  return `Mark my answers for ${caseName(c)}.\n\n${c.marking.build}\n\nMy ${c.questions.length} questions, first try: ${c.questions.map((q, i) => `${i + 1} ${s.first[i] === true ? 'right' : s.first[i] === undefined ? 'not done' : 'wrong'} (${topicName(q.topic)})`).join(', ')}.\n
${c.written.map((w, i) => `Written ${i + 1}. ${w.ask}${w.about ? `\nWhat this asks: ${w.about}` : ''}\nMy answer: ${s.w[i]?.trim() || '(empty)'}`).join('\n\n')}\n\nMARKING RULES\n${rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n\nFACTS FROM THE ENGINE\n${c.marking.facts.join('\n')}\n`;
}

export type ExamText = {id: string; key: string; minutes: number; title: string; lead: string; marks: string[][]; first?: {text: string; label: string}; steps: string[]; boxes: string[][]};
const MARKER = 'Read CLAUDE.md, then docs/EXAMS.md, and follow it. Do not start the next step of HANDOFF.md, and change nothing in the repo.';
const examMarks = (e: ExamText) => e.marks.map(([k, v]) => `${k}: ${v}`).join('\n');
export const examStart = (e: ExamText) => `Exam ${e.id} of the course "Art of Building" (${ABOUT}). I choose this skill: ${get().exams[e.key]?.skill?.trim()}.\n\n${MARKER}\n\nCan this skill reach these marks? Build your own version in the engine first. Then tell me only yes or no.\n${examMarks(e)}\n`;
export const examBlock = (e: ExamText, rules: string[]) => `Mark exam ${e.id} of the course "Art of Building" (${ABOUT}).\n\n${MARKER}\n\nTHE MARKS\n${examMarks(e)}\n\nTHE RULES\n${rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n${e.first ? `\nMY SKILL\n${get().exams[e.key]?.skill?.trim() || '(empty)'}\n` : ''}\n${e.boxes.map(([b, label]) => `${label.toUpperCase()}\n${get().exams[e.key]?.[b]?.trim() || '(empty)'}`).join('\n\n')}\n`;

export async function report() {
  const s = get(), out = ['LEARNER REPORT, Art of Building', '', 'SCORES'];
  const missed: string[] = [];
  for (const {id} of course.live) {
    if (!s.answers[id] && !isDone(id)) continue;
    const l = await loadLesson(id), marks = [0, 1].map(i => answerOf(id, i).mark ?? '-');
    out.push(`${id} ${l.title}: page ${marks.join('')}, Claude ${s.codes[id] ?? 'not marked yet'}`);
    l.questions.forEach((q, i) => {
      const m = i < 2 ? marks[i] : s.codes[id]?.[i - 2];
      if (m === 'H' || m === 'W') missed.push(`${id} question ${i + 1} (${KIND_NAMES[q.kind]}, ${topicName(l.topic)}), ${m === 'H' ? 'right after a hint' : 'wrong'}: ${plain(q.versions[0].ask)}${answerOf(id, i).tries.length ? ` Tried: ${answerOf(id, i).tries.join(', ')}.` : ''}${q.versions[0].number !== undefined ? ` Answer: ${show(q.versions[0].number)}.` : ''}`);
    });
  }
  for (const {id, store} of allCases) {
    const mine = getCase(store), tried = Object.keys(mine.first).length;
    if (!tried && !isDone(id)) continue;
    const c = await loadCase(id), name = caseLabel(id);
    out.push(`${name} ${c.title}: ${tried ? `${Object.values(mine.first).filter(x => x === true).length} of ${c.questions.length} right on the first try` : 'done'}, Claude ${s.codes[id] ?? 'not marked yet'}`);
    c.questions.forEach((q, i) => { if (mine.first[i] === false || mine.first[i] === 'shown') missed.push(`${name} question ${i + 1} (${topicName(q.topic)}), ${mine.first[i] === 'shown' ? 'answer shown' : 'not right on the first try'}: ${plain(q.ask)}`); });
  }
  for (const t of allTopics) if (t.check && s.checks[t.id]?.some(a => a?.mark)) t.check.forEach((c, i) => {
    const m = s.checks[t.id][i]?.mark; out.push(`Topic check ${t.id}, question ${i + 1} (lesson ${c.from}): ${m === 'R' ? 'right' : m === 'H' ? 'right after a hint' : m === 'W' ? 'wrong' : 'not done'}`);
  });
  for (const n of [1, 2]) if (s.done[`E${n}`]) out.push(`Exam ${n}: passed`);
  for (const [k, w] of Object.entries(s.warm)) if (w.mark !== 'R') missed.push(`Warm-up from ${k.split('/')[0]} question ${Number(k.split('/')[1]) + 1}: ${w.mark === 'H' ? 'right after a hint' : 'wrong'}`);
  if (out.length === 3) out.push('No lesson yet.');
  out.push('', 'MISSED QUESTIONS', ...(missed.length ? missed : ['None.']), '', 'NOTES FOR THE BUILDER', ...(s.notes.length ? s.notes.map(n => `${n.lesson}, ${n.screen}: ${n.text}`) : ['None.']));
  return out.join('\n') + '\n';
}
