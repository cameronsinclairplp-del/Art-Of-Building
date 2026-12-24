// Makes src/made/ for the site: each lesson with its numbers, the build codes, and the list of lessons.
import {mkdirSync, rmSync, writeFileSync, readdirSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pack} from '../../shared/lesson.js';
import {packCase} from '../../shared/case.js';
import {lessons, cases, markingOf, course, buildCode, ROOT} from './files.mjs';

const made = join(ROOT, 'src/made');
rmSync(made, {recursive: true, force: true});
mkdirSync(join(made, 'lessons'), {recursive: true}); mkdirSync(join(made, 'builds'), {recursive: true}); mkdirSync(join(made, 'cases'), {recursive: true});
const write = (name, x) => writeFileSync(join(made, name), JSON.stringify(x));
const live = lessons().map(x => pack(x.lesson, markingOf(x.lesson.id))), files = new Map();
for (const {lesson} of lessons()) {
  files.set(lesson.build.file, 1);
  for (const q of lesson.questions) for (const v of q.versions) { for (const r of Object.values(v.runs || {})) if (r.build) files.set(r.build, 1); for (const f of v.builds || []) files.set(f, 1); }
}
for (const l of live) write(`lessons/${l.id}.json`, l);
const studies = cases().map(x => { files.set(x.study.file, 1); return packCase(x.study, markingOf(x.study.id)); });
for (const c of studies) write(`cases/${c.id}.json`, c);
for (const f of files.keys()) { const name = f.replace(/^builds\//, '').replace(/\.xml$/, ''); mkdirSync(join(made, 'builds', name, '..'), {recursive: true}); write(`builds/${name}.json`, {code: buildCode(f)}); }
const decks = readdirSync(join(ROOT, 'public/decks')).filter(f => f.endsWith('.txt')).sort().map(f => ({file: f, topic: parseInt(f, 10), cards: readFileSync(join(ROOT, 'public/decks', f), 'utf8').trim().split('\n').length}));
write('course.json', {...course(), decks,
  cases: course().cases.flatMap(c => { const s = studies.find(x => x.id === c.id); return s ? [{...c, topic: s.topic, store: s.store, count: s.questions.length}] : []; }),
  live: live.map(l => ({id: l.id, topic: l.topic, title: l.title, minutes: l.minutes})),
  terms: live.flatMap(l => l.terms.map(t => ({...t, lesson: l.id}))).sort((a, b) => a.name.localeCompare(b.name)),
  sources: [...live, ...studies].flatMap(l => l.sources.map(s => ({...s, lesson: l.id})))});
console.log(`${live.length} lessons and ${studies.length} case studies packed`);
