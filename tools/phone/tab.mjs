// node tools/phone/tab.mjs TAB: starts the phone engine with no screen and tests the bridge file of one tab on three builds of the course. It must print TAB READY.
// The test of a tab is tools/phone/tabs/TAB.mjs. It must call every function of src/phone/bridge/TAB.lua.
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, MARKING, json, buildCode} from '../site/files.mjs';
import {runsOf} from '../../shared/lesson.js';
import {bridgeFile, engine} from './engine.mjs';

const tab = process.argv[2], test = join(import.meta.dirname, `tabs/${tab}.mjs`);
if (!tab || !existsSync(bridgeFile(tab)) || !existsSync(test)) { console.log(`STOPPED: write src/phone/bridge/${tab}.lua and tools/phone/tabs/${tab}.mjs first.`); process.exit(1); }
const BUILDS = ['builds/practice/level-70.xml', 'builds/source/guide-starter.xml', 'builds/ssf/ssf-80.xml'];
let bad = 0, good = 0; const called = new Set();
const {ask: raw} = await engine();
/** ok(true or false, what it proves). same(a, b, what) compares two numbers as marking/ does. */
const ok = (yes, what) => { if (yes) good++; else { bad++; console.log('PROBLEM ' + what); } };
const same = (a, b, what) => ok(typeof a === 'number' && Math.abs(a - b) <= 2e-4 * Math.max(1, Math.abs(b)), `${what}: the panel has ${a}, and marking/ has ${b}`);
/** The maximum hits and the resistances of the side bar against a run of marking/. */
const rows = (side, m, what) => { for (const [part, kind] of [['maxHit', 'Max Hit'], ['resist', 'Resistance']]) for (const [type, x] of Object.entries(m?.[part] ?? {})) {
  const r = side.rows.find(r => r[1] && plain(r[0]).replace(/:$/, '') === `${type === 'physical' ? 'Phys' : type[0].toUpperCase() + type.slice(1)} ${kind}`); if (r) { const n = parseFloat(plain(r[1]).replace(/,/g, '')); ok(Math.abs(n - x) <= Math.max(1, x * 2e-4), `${what}: ${plain(r[0])} is ${n}, and marking/ has ${x}`); }
} };
const plain = s => String(s ?? '').replace(/\^x[0-9A-Fa-f]{6}|\^\d/g, '');
const ask = async (name, ...args) => { called.add(name); try { return await raw(name, ...args); } catch (e) { bad++; console.log(`PROBLEM ${name} ${JSON.stringify(args)}: ${e.message.slice(0, 400)}`); throw e; } };
/** Every run of marking/ on this build with exactly these changes. do is a list, such as [["config", "enemyIsBoss", "None"]]. */
const lessons = readdirSync(join(ROOT, 'content')).filter(f => /^S?\d+\.\d+\.json$/.test(f)).map(f => json(join(ROOT, 'content', f)));
const marked = (build, change = []) => { for (const l of lessons) for (const [k, r] of Object.entries(runsOf(l))) if (r.build === build && JSON.stringify(r.do) === JSON.stringify(change)) return json(join(MARKING, l.id + '.json')).runs[k]; return null; };
const {default: run} = await import(test);
await raw('watch', []); called.add('watch'); // the page sends the texts of the question after each import
for (const build of BUILDS) {
  const t = performance.now();
  // A fresh import for each test. again() opens the build once more.
  const again = () => ask('load', buildCode(build));
  try { await run({build, ask, ok, same, marked: change => marked(build, change), side: await again(), again, rows, plain}); } catch (e) { bad++; console.log(`PROBLEM ${build}: ${e.stack.slice(0, 500)}`); }
  console.log(`${build}: ${((performance.now() - t) / 1000).toFixed(1)} s, ${Math.round(engine.mb)} MB`);
}
for (const [, f] of readFileSync(bridgeFile(tab), 'utf8').matchAll(/^function B\.(\w+)/gm)) if (!called.has(f)) { bad++; console.log(`PROBLEM the test never calls ${f}`); }
console.log(bad ? `${bad} problems, ${good} right` : `TAB READY: ${tab}, ${good} checks`); process.exit(bad ? 1 : 0);
