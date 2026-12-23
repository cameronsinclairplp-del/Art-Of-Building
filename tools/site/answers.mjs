// npm run answers: works out every number of every lesson in the engine, and writes marking/.
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {answersOf} from '../../shared/lesson.js';
import {answersOfCase} from '../../shared/case.js';
import {lessons, cases, runAll, save, coverage, MARKING, ROOT} from './files.mjs';

const list = lessons().map(x => x.lesson), studies = cases().map(x => x.study), numbers = await runAll([...list, ...studies]);
mkdirSync(MARKING, {recursive: true});
for (const l of list) {
  save(join(MARKING, l.id + '.json'), {lesson: l.id, engine: 'PoB v2.69.1', answers: answersOf(l, numbers[l.id]), runs: numbers[l.id]});
  console.log(`${l.id} ${l.title}: ${Object.keys(numbers[l.id]).length} runs`);
}
for (const c of studies) {
  save(join(MARKING, c.id + '.json'), {case: c.id, engine: 'PoB v2.69.1', answers: answersOfCase(c, numbers[c.id]), runs: numbers[c.id]});
  console.log(`${c.id} ${c.title}: ${Object.keys(numbers[c.id]).length} runs`);
}
if (!process.env.CONTENT_DIR) writeFileSync(join(ROOT, 'docs/config-coverage.md'), coverage(list));
console.log('ANSWERS READY');
