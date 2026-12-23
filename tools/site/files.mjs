// Where the lessons are, and how to run the engine for them.
import {readFileSync, readdirSync, writeFileSync, mkdtempSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir, availableParallelism} from 'node:os';
import {execFile} from 'node:child_process';
import {deflateSync} from 'node:zlib';
import {runsOf} from '../../shared/lesson.js';
import {runsOfCase} from '../../shared/case.js';

export const ROOT = join(import.meta.dirname, '../..');
export const CONTENT = process.env.CONTENT_DIR || join(ROOT, 'content');
export const MARKING = process.env.MARKING_DIR || join(ROOT, 'marking');
export const json = path => JSON.parse(readFileSync(path, 'utf8'));
export const save = (path, x) => writeFileSync(path, JSON.stringify(x, null, 1) + '\n');
export const course = () => json(join(ROOT, 'content/course.json'));
export const optionNames = () => Object.values(json(join(ROOT, 'content/options.json'))).flat();
const order = id => id.split('.').reduce((a, n) => a * 100 + Number(n), 0);
/** Every live lesson, in the order of its number. content/held/ is not live. */
export const lessons = () => readdirSync(CONTENT).filter(f => /^\d+\.\d+\.json$/.test(f)).map(f => ({file: f, lesson: json(join(CONTENT, f))})).sort((a, b) => order(a.file.slice(0, -5)) - order(b.file.slice(0, -5)));
/** Every live case study, in the order of its number. */
export const cases = () => { const dir = join(CONTENT, 'cases'); return !existsSync(dir) ? [] : readdirSync(dir).filter(f => /^C\d+\.json$/.test(f)).map(f => ({file: f, study: json(join(dir, f))})).sort((a, b) => parseInt(a.file.slice(1), 10) - parseInt(b.file.slice(1), 10)); };
export const markingOf = id => { const p = join(MARKING, id + '.json'); return existsSync(p) ? json(p) : null; };
export const buildCode = file => deflateSync(readFileSync(join(ROOT, file)), {level: 9}).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');

const engine = (jobs, dir, i) => new Promise((done, fail) => {
  const [JOBS, OUT] = [join(dir, `jobs${i}.json`), join(dir, `out${i}.json`)];
  writeFileSync(JOBS, JSON.stringify(jobs));
  execFile('bash', [join(ROOT, 'tools/engine/run.sh'), join(ROOT, 'tools/engine/answers.lua')], {env: {...process.env, JOBS, OUT}, maxBuffer: 1e8}, (err, stdout) =>
    stdout.includes('RUNS READY') ? done(json(OUT)) : fail(new Error('The engine stopped: ' + (stdout.trim().slice(-600) || err))));
});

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
  const all = [...jobs.values()], n = Math.min(4, availableParallelism(), Math.ceil(all.length / 6)) || 1, dir = mkdtempSync(join(tmpdir(), 'aob-'));
  const parts = await Promise.all(Array.from({length: n}, (_, i) => engine(all.filter((_, k) => k % n === i), dir, i)));
  const got = Object.assign({}, ...parts), out = {};
  for (const [id, key, job] of wanted) {
    if (got[job].error) throw new Error(`Lesson ${id}, run ${key}: ${got[job].error}`);
    (out[id] ||= {})[key] = got[job];
  }
  return out;
}

/** docs/config-coverage.md: which lesson teaches each Configuration option. */
export function coverage(list) {
  const lines = ['# Which lesson teaches each Configuration option', '', 'Made by "npm run answers" from the lesson files. Do not write in it.', ''];
  let taught = 0;
  for (const [group, names] of Object.entries(json(join(ROOT, 'content/options.json')))) {
    lines.push(`## ${group}`, '', '| Option | Lesson |', '| - | - |');
    for (const n of names) { const ids = list.filter(l => l.options.includes(n)).map(l => l.id); if (ids.length) taught++; lines.push(`| ${n} | ${ids.join(', ') || 'none yet'} |`); }
    lines.push('');
  }
  lines.splice(3, 0, `${taught} of ${optionNames().length} options have a lesson.`);
  return lines.join('\n');
}
