// Where the lessons are, and how to run the engine for them.
import {readFileSync, readdirSync, writeFileSync, mkdtempSync, mkdirSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {tmpdir, availableParallelism} from 'node:os';
import {execFile} from 'node:child_process';
import {deflateSync} from 'node:zlib';
import {isSsf, runsOf} from '../../shared/lesson.js';
import {runsOfCase} from '../../shared/case.js';

export const ROOT = join(import.meta.dirname, '../..');
export const CONTENT = process.env.CONTENT_DIR || join(ROOT, 'content');
export const MARKING = process.env.MARKING_DIR || join(ROOT, 'marking');
export const json = path => JSON.parse(readFileSync(path, 'utf8'));
export const save = (path, x) => writeFileSync(path, JSON.stringify(x, null, 1) + '\n');
export const course = () => json(join(ROOT, 'content/course.json'));
/** Topics 1 to 14, then the topics of the SSF section. */
export const allTopics = (map = course()) => [...map.topics, ...map.ssf.topics];
export const allCases = (map = course()) => [...map.cases, ...map.ssf.cases];
// Two lists of Configuration options: the 72 of docs/SPEC.md, and the options that move a number of the SSF course character.
const options = name => json(join(ROOT, 'content', name)), named = name => Object.values(options(name)).flat();
export const optionNames = () => [...new Set([...named('options.json'), ...named('ssf-options.json')])];
// The SSF section comes after topics 1 to 14.
const order = id => id.replace(/^S?C?/, '').split('.').reduce((a, n) => a * 100 + Number(n), isSsf(id) ? 1000 : 0);
/** Every live lesson, in the order of its number. content/held/ is not live. */
export const lessons = () => readdirSync(CONTENT).filter(f => /^S?\d+\.\d+\.json$/.test(f)).map(f => ({file: f, lesson: json(join(CONTENT, f))})).sort((a, b) => order(a.file.slice(0, -5)) - order(b.file.slice(0, -5)));
/** Every live case study, in the order of its number. */
export const cases = () => { const dir = join(CONTENT, 'cases'); return !existsSync(dir) ? [] : readdirSync(dir).filter(f => /^S?C\d+\.json$/.test(f)).map(f => ({file: f, study: json(join(dir, f))})).sort((a, b) => order(a.file.slice(0, -5)) - order(b.file.slice(0, -5))); };
export const markingOf = id => { const p = join(MARKING, id + '.json'); return existsSync(p) ? json(p) : null; };
export const buildCode = file => deflateSync(readFileSync(join(ROOT, file)), {level: 9}).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');

const engine = (jobs, dir, i) => new Promise((done, fail) => {
  const [JOBS, OUT] = [join(dir, `jobs${i}.json`), join(dir, `out${i}.json`)];
  writeFileSync(JOBS, JSON.stringify(jobs));
  execFile('bash', [join(ROOT, 'tools/engine/run.sh'), join(ROOT, 'tools/engine/answers.lua')], {env: {...process.env, JOBS, OUT}, maxBuffer: 1e8}, (err, stdout) =>
    stdout.includes('RUNS READY') ? done(json(OUT)) : fail(new Error('The engine stopped: ' + (stdout.trim().slice(-600) || err))));
});

/** The files in tools/engine/cards/ that a run reads: the card that it asks for, and each card that this one calls with E.card. A new kind of card then leaves the old results as they are. */
export function cardFiles(steps) {
  const files = new Set(), add = kind => { const f = `tools/engine/cards/${kind}.lua`; if (files.has(f)) return; files.add(f); for (const m of readFileSync(join(ROOT, f), 'utf8').matchAll(/E\.card\("(\w+)"/g)) add(m[1]); };
  for (const s of steps) if (s[0] === 'card') add(s[1]);
  return [...files].sort();
}

// In a session, a run that was worked out before comes from a memory outside the repo. Its name is made from everything that can change the result:
// the run, the build file, the engine files and the PoB version. GitHub has no such memory, so it works out every run. AOB_FRESH=1 does the same here.
const memory = () => {
  if (process.env.GITHUB_ACTIONS || process.env.AOB_FRESH) return null;
  const dir = join(process.env.POB_ROOT || '/opt/aob', 'memory'), files = {};
  try { mkdirSync(dir, {recursive: true}); } catch { return null; }
  const read = f => files[f] ||= readFileSync(join(ROOT, f), 'utf8'), tools = ['tools/engine/answers.lua', 'tools/engine/engine.lua', 'tools/engine/run.sh', 'tools/setup.sh'].map(read).join('\n');
  return job => join(dir, createHash('sha256').update(JSON.stringify([job.build, job.do, job.raw]) + tools + cardFiles(job.do).map(read).join('') + read(job.build)).digest('hex') + '.json');
};

/** Runs every run of these lessons and case studies in the engine, four at a time. Equal runs are done once. Gives { "0.0": { "lesson/base": numbers } }. */
export async function runAll(list) {
  const jobs = new Map(), wanted = [];
  for (const l of list) {
    const raw = [...new Set([...JSON.stringify(l).matchAll(/\braw\.(\w+)/g)].map(m => m[1]))];
    for (const [key, run] of Object.entries(l.boxes ? runsOfCase(l) : runsOf(l))) {
      const same = JSON.stringify([run, raw]); // one lesson's own numbers must not change the marking of another
      if (!jobs.has(same)) jobs.set(same, {key: String(jobs.size), ...run, raw});
      const job = jobs.get(same);
      wanted.push([l.id, key, job.key]);
    }
  }
  const place = memory(), got = {}, all = [];
  for (const job of jobs.values()) { const p = place?.(job); if (p && existsSync(p)) got[job.key] = json(p); else all.push(job); }
  // An engine opens a build once and then does all its runs, so the runs of one build stand together.
  all.sort((a, b) => (a.build < b.build ? -1 : a.build > b.build ? 1 : 0));
  // Each engine gets at most 120 runs, because run.sh stops an engine after five minutes.
  const dir = mkdtempSync(join(tmpdir(), 'aob-')), n = Math.min(4, availableParallelism()), size = Math.max(6, Math.min(120, Math.ceil(all.length / n)));
  const parts = Array.from({length: Math.ceil(all.length / size)}, (_, i) => all.slice(i * size, (i + 1) * size));
  let next = 0;
  await Promise.all(Array.from({length: n}, async () => { while (next < parts.length) { const i = next++; Object.assign(got, await engine(parts[i], dir, i));
    if (place) for (const job of parts[i]) if (!got[job.key].error) save(place(job), got[job.key]); } })); // A stopped run keeps what is done.
  const out = {};
  for (const [id, key, job] of wanted) {
    if (got[job].error) throw new Error(`Lesson ${id}, run ${key}: ${got[job].error}`);
    (out[id] ||= {})[key] = got[job];
  }
  return out;
}

/** docs/config-coverage.md: which lesson teaches each Configuration option. The SSF section has its own table, from content/ssf-options.json. */
export function coverage(list) {
  const lines = ['# Which lesson teaches each Configuration option', '', 'Made by "npm run answers" from the lesson files. Do not write in it.'];
  const table = (name, mine, level) => {
    const all = named(name), taught = all.filter(n => mine.some(l => l.options.includes(n))).length;
    lines.push(`${taught} of ${all.length} options have a lesson.`, '');
    for (const [group, names] of Object.entries(options(name))) {
      lines.push(`${level} ${group}`, '', '| Option | Lesson |', '| - | - |');
      for (const n of names) lines.push(`| ${n} | ${mine.filter(l => l.options.includes(n)).map(l => l.id).join(', ') || 'none yet'} |`);
      lines.push('');
    }
  };
  table('options.json', list.filter(l => !isSsf(l.id)), '##');
  lines.push('## The SSF section', ''); table('ssf-options.json', list.filter(l => isSsf(l.id)), '###');
  return lines.join('\n');
}
