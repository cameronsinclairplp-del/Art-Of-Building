// npm run check: the gate for every lesson. It must print LESSONS READY.
// CONTENT_DIR and MARKING_DIR point it at other folders, for a test.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {inflateSync} from 'node:zlib';
import {lessons, cases, markingOf, runAll, buildCode, coverage, course, allTopics, json, ROOT, CONTENT} from './files.mjs';
import {WAITING, problems, caseProblems, checkProblems, examProblems, shopping, together} from './gate.mjs';
import {asSsf, asSsfCase, prove, CASE_BREAKS, CAUSE_BREAKS, SSF_BREAKS, SSF_CASE_BREAKS} from './broken.mjs';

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
for (const file of new Set([...studies.map(c => c.file), ...good.flatMap(l => [l.build.file, ...Object.values(l.runs).map(r => r.build), ...l.questions.flatMap(q => q.versions.flatMap(v => [...Object.values(v.runs || {}).map(r => r.build), ...(v.builds || [])]))])].filter(Boolean))) {
  const xml = readFileSync(join(ROOT, file), 'utf8');
  if (inflateSync(Buffer.from(buildCode(file), 'base64url')).toString('utf8') !== xml) report(file, ['its build code does not open']);
  if (!file.startsWith('builds/cases/') && /<Input name="customMods" string="[^"]*\S/.test(xml)) report(file, ['it has a custom modifier']);
}
// Decks: a question, one tab, an answer. The name starts with the topic: 03-damage.txt, or S1-ssf-thinking.txt for the SSF section, which has no trade.
for (const f of readdirSync(join(ROOT, 'public/decks'))) readFileSync(join(ROOT, 'public/decks', f), 'utf8').trim().split(/\r?\n/).forEach((line, i) => { if (!i && !/^(\d\d|S[0-5])-.+\.txt$/.test(f)) report(`public/decks/${f}`, ['its name must start with a topic, such as 03- or S1-']); if (f.startsWith('S')) report(`public/decks/${f}`, shopping([{at: `line ${i + 1}`, t: line}])); if (!/^[^\t]*\S[^\t]*\t[^\t]*\S[^\t]*$/.test(line)) report(`public/decks/${f}`, [`line ${i + 1} is not a question, one tab and an answer`]); });

if (CONTENT === join(ROOT, 'content')) {
  report('content/exams.json', examProblems(json(join(CONTENT, 'exams.json'))));
  { const copy = json(join(CONTENT, 'exams.json')); copy.exams[0].marks[1][1] = '4,000,000'; const p = examProblems(copy); if (!p.length) report('the gate', ['it does not stop an exam with another mark than docs/SPEC.md']); else console.log(`  stopped: an exam with a wrong mark -> ${p[0]}`); }
  const ids = found.map(x => x.lesson.id), topics = allTopics(); report('content/course.json', checkProblems(ids));
  // Broken copies of a topic check: the gate must stop each one.
  const broken = change => { const copy = structuredClone(topics); change(copy.find(t => t.check).check); return checkProblems(ids, copy); };
  for (const [name, change] of [['only four questions', c => c.pop()], ['a question from a lesson that is not live', c => { c[0].from = '9.9'; }], ['a lesson without a question', c => { c.find(x => x.lessons.length > 1).lessons.shift(); }], ['question 3, which Claude marks', c => { c[0].question = 3; }]]) { const p = broken(change); if (!p.length) report('the gate', [`it does not stop a topic check with ${name}`]); else console.log(`  stopped: a topic check with ${name} -> ${p[0]}`); }
  for (const t of topics) if (!t.check && t.lessons.every((_, i) => ids.includes(`${t.id}.${i + 1}`))) console.log(`to do: all lessons of topic ${t.id} are live, and it has no topic check yet`);
  // A check of an SSF topic works the same way.
  { const s = structuredClone(course().ssf.topics[0]), all = s.lessons.map((_, i) => `${s.id}.${i + 1}`); s.check = all.slice(0, 5).map((id, i) => ({from: id, question: 1, lessons: i < 4 ? [id] : all.slice(4)})); // five questions for all lessons of the topic
    if (checkProblems(all, [s]).length) report('the gate', [`it stops a good check of topic ${s.id}: ${checkProblems(all, [s])[0]}`]);
    s.check[0].from = '1.1'; const p = checkProblems([...all, '1.1'], [s]); if (!p.length) report('the gate', ['it does not stop a check of an SSF topic with a question of topic 1']); else console.log(`  stopped: a check of an SSF topic with a question of topic 1 -> ${p[0]}`); }
  const page = join(ROOT, 'docs/config-coverage.md');
  if (!existsSync(page) || readFileSync(page, 'utf8') !== coverage(found.map(x => x.lesson))) report('docs/config-coverage.md', ['it is old. Run npm run answers']);
  const zero = json(join(CONTENT, '0.0.json'));
  if (markingOf('0.0') && fresh['0.0']) { console.log('Broken copies of lesson 0.0:'); report('the gate', prove(zero, markingOf('0.0'), fresh['0.0']));
    { const l = {...structuredClone(zero), id: 'S0.9', terms: [], again: ['Golden helmet']}, p = together([...good, l]); if (!p.length) report('the gate', ['it does not stop a word under “again” that no lesson defines']); else console.log(`  stopped: a word under “again” that no lesson defines -> ${p[0]}`); }
    // This copy has no cause card, so here its number is on the waiting list.
    const wait = {waiting: ['S1.1', 'S1.9'], list: {}}, waits = (...x) => problems(...x, wait), ssf = asSsf(zero); report('the gate stops a good SSF lesson', waits(ssf, markingOf('0.0'), fresh['0.0']));
    console.log('Broken copies of lesson 0.0 as a lesson of the SSF section:'); report('the gate', prove(ssf, markingOf('0.0'), fresh['0.0'], SSF_BREAKS, waits)); }
  const gold = good.find(l => l.id === 'S1.1');
  if (gold && markingOf('S1.1')) { console.log('Broken copies of lesson S1.1 and its cause cards:'); report('the gate', prove(gold, markingOf('S1.1'), fresh['S1.1'], CAUSE_BREAKS));
    const p = problems(gold, markingOf('S1.1'), fresh['S1.1'], {waiting: ['S1.1'], list: {}}); if (!p.length) report('the gate', ['it does not stop a finished lesson on the waiting list']); else console.log(`  stopped: a finished lesson on the waiting list -> ${p[0]}`); }
  for (const id of [...WAITING.waiting, ...Object.keys(WAITING.list)]) if (!ids.includes(id)) report('tools/site/causes.json', [`it names ${id}, and no such lesson is live`]);
  if (WAITING.waiting.length) console.log(`to do: ${WAITING.waiting.length} lessons of the SSF section have no cause card yet: ${WAITING.waiting.join(', ')}`);
  const one = studies.find(c => c.id === 'C1');
  if (one && markingOf('C1')) { console.log('Broken copies of case study 1:'); report('the gate', prove(one, markingOf('C1'), fresh.C1, CASE_BREAKS, caseProblems));
    const ssf = asSsfCase(one, course().ssf.cases[0].title); report('the gate stops a good SSF case study', caseProblems(ssf, markingOf('C1'), fresh.C1));
    console.log('Broken copies of case study 1 as a case study of the SSF section:'); report('the gate', prove(ssf, markingOf('C1'), fresh.C1, SSF_CASE_BREAKS, caseProblems)); }
}
console.log(bad ? `${bad} PROBLEMS` : 'LESSONS READY');
process.exit(bad ? 1 : 0);
