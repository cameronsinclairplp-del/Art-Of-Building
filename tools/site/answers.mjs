// npm run answers: works out every number of every lesson in the engine, and writes marking/.
import {writeFileSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {answersOf} from '../../shared/lesson.js';
import {lessons, runAll, save, coverage, MARKING, ROOT} from './files.mjs';

const list = lessons().map(x => x.lesson), numbers = await runAll(list);
mkdirSync(MARKING, {recursive: true});
for (const l of list) {
  save(join(MARKING, l.id + '.json'), {lesson: l.id, engine: 'PoB v2.69.1', answers: answersOf(l, numbers[l.id]), runs: numbers[l.id]});
  console.log(`${l.id} ${l.title}: ${Object.keys(numbers[l.id]).length} runs`);
}
if (!process.env.CONTENT_DIR) writeFileSync(join(ROOT, 'docs/config-coverage.md'), coverage(list));
console.log('ANSWERS READY');
