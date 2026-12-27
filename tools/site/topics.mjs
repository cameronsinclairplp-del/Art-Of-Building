// Makes dist/topics/1.txt to 14.txt, and S0.txt to S5.txt for the SSF section: the text of the live lessons of each topic. The deck chat reads them.
import {mkdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pack, screenText, SCREENS} from '../../shared/lesson.js';
import {lessons, markingOf, allTopics, json, ROOT} from './files.mjs';

// A lesson of the SSF section explains some words of topics 1 to 14 again. Their meaning is the one of the Glossary.
const meaning = new Map(json(join(ROOT, 'src/made/course.json')).terms.map(t => [t.name.toLowerCase(), t]));
const live = lessons().map(x => pack(x.lesson, markingOf(x.lesson.id)));
mkdirSync(join(ROOT, 'dist/topics'), {recursive: true});
for (const t of allTopics()) {
  const mine = live.filter(l => l.topic === t.id);
  const text = [`Art of Building. Topic ${t.id}: ${t.name}`, `Outcome: "${t.outcome}"`, `Live lessons: ${mine.length} of ${t.lessons.length}`,
    ...mine.map(l => [`\n=== Lesson ${l.id}: ${l.title} ===`, ...[1, 2, 3, 5, 6, 7, 8, 9].map(n => {
      const v = l.questions[n - 5]?.versions[0];
      return `\n[${SCREENS[n]}]\n${screenText(l, n)}${v ? `\nAnswer: ${v.key ?? `${v.text ?? v.number}. ${v.why}`}` : ''}`;
    }), l.terms.length ? '\n[Terms]\n' + l.terms.map(x => `${x.name}: ${x.meaning}`).join('\n') : '',
      l.again?.length ? '\n[Terms, explained again]\n' + l.again.map(w => meaning.get(w.toLowerCase())).map(x => `${x.name}: ${x.meaning}`).join('\n') : ''].join('\n'))];
  if (!mine.length) text.push('\nThis topic has no live lesson yet.');
  writeFileSync(join(ROOT, `dist/topics/${t.id}.txt`), text.join('\n') + '\n');
}
console.log('topics/1.txt to 14.txt and S0.txt to S5.txt written');
