// npm run check: the gate for every lesson. It must print LESSONS READY.
// CONTENT_DIR and MARKING_DIR point it at other folders, for a test.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {inflateSync} from 'node:zlib';
import {lessons, cases, markingOf, runAll, buildCode, coverage, json, ROOT, CONTENT} from './files.mjs';
import {problems, caseProblems, together} from './gate.mjs';
import {prove, CASE_BREAKS} from './broken.mjs';

let bad = 0;
const report = (who, list) => { for (const p of list) { bad++; console.log(`STOPPED ${who}: ${p}`); } };
const found = lessons(), good = [];
for (const {file, lesson} of found) {
  if (lesson.id + '.json' !== file) report(file, [`its id is ${lesson.id}`]);
  // A lesson without its runs cannot go to the engine, so look at its form first.
  else { const early = problems(lesson, null, {}).filter(p => !p.startsWith('marking/')); if (early.length) report(lesson.id, early); else good.push(lesson); }
}
const studies = [];
for (const {file, study} of cases()) {
  if (study.id + '.json' !== file) report(file, [`its id is ${study.id}`]);
  else { const early = caseProblems(study, null, {}).filter(p => !p.startsWith('marking/')); if (early.length) report(study.id, early); else studies.push(study); }
}
const fresh = good.length + studies.length ? await runAll([...good, ...studies]) : {};
for (const l of good) { const p = problems(l, markingOf(l.id), fresh[l.id]); report(l.id, p); if (!p.length) console.log(`good ${l.id} ${l.title}`); }
for (const c of studies) { const p = caseProblems(c, markingOf(c.id), fresh[c.id]); report(c.id, p); if (!p.length) console.log(`good ${c.id} ${c.title}`); }
report('content/', together(good));

// Every build code of a lesson opens and gives the same file. No practice build has a custom modifier.
for (const file of new Set([...studies.map(c => c.file), ...good.flatMap(l => [l.build.file, ...Object.values(l.runs).map(r => r.build), ...l.questions.flatMap(q => q.versions.flatMap(v => Object.values(v.runs || {}).map(r => r.build)))])].filter(Boolean))) {
  const xml = readFileSync(join(ROOT, file), 'utf8');
  if (inflateSync(Buffer.from(buildCode(file), 'base64url')).toString('utf8') !== xml) report(file, ['its build code does not open']);
  if (!file.startsWith('builds/cases/') && /<Input name="customMods" string="[^"]*\S/.test(xml)) report(file, ['it has a custom modifier']);
}
// Decks: a question, one tab, an answer.
for (const f of readdirSync(join(ROOT, 'public/decks'))) readFileSync(join(ROOT, 'public/decks', f), 'utf8').trim().split(/\r?\n/).forEach((line, i) => { if (!/^[^\t]*\S[^\t]*\t[^\t]*\S[^\t]*$/.test(line)) report(`public/decks/${f}`, [`line ${i + 1} is not a question, one tab and an answer`]); });

if (CONTENT === join(ROOT, 'content')) {
  const page = join(ROOT, 'docs/config-coverage.md');
  if (!existsSync(page) || readFileSync(page, 'utf8') !== coverage(found.map(x => x.lesson))) report('docs/config-coverage.md', ['it is old. Run npm run answers']);
  const zero = json(join(CONTENT, '0.0.json'));
  if (markingOf('0.0') && fresh['0.0']) { console.log('Broken copies of lesson 0.0:'); report('the gate', prove(zero, markingOf('0.0'), fresh['0.0'])); }
  const one = studies.find(c => c.id === 'C1');
  if (one && markingOf('C1')) { console.log('Broken copies of case study 1:'); report('the gate', prove(one, markingOf('C1'), fresh.C1, CASE_BREAKS, caseProblems)); }
}
console.log(bad ? `${bad} PROBLEMS` : 'LESSONS READY');
process.exit(bad ? 1 : 0);
