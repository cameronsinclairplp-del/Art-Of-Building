// node tools/phone/pack.mjs: opens every build of the course in the pack that the site serves, and compares three numbers with marking/. It must print PACK READY.
// "few" takes every fourth build, for GitHub, where the check stops at 20 minutes.
// check.mjs tests PoB with all its files. This one finds a file that pack.py left out.
import {execFile} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, MARKING, json, buildCode} from '../site/files.mjs';
import {runsOf} from '../../shared/lesson.js';
import {engine} from './engine.mjs';

const runs = new Map(), EACH = 8;
for (const f of readdirSync(join(ROOT, 'content')).filter(f => /^S?\d+\.\d+\.json$/.test(f))) { const l = json(join(ROOT, 'content', f)); for (const [k, r] of Object.entries(runsOf(l))) if (r.build && !r.do?.length && !runs.has(r.build)) runs.set(r.build, json(join(MARKING, l.id + '.json')).runs[k]); }
const few = process.argv.includes('few'), all = [...runs].filter((_, i) => !few || i % 4 === 0), part = process.argv.slice(2).find(x => /^\d+$/.test(x));
if (part === undefined) {
  const parts = Array.from({length: Math.ceil(all.length / EACH)}, (_, i) => i); let bad = 0;
  await Promise.all([0, 1].map(async () => { while (parts.length) { const i = parts.shift(); await new Promise(done => execFile('node', [import.meta.filename, String(i), ...(few ? ['few'] : [])], (e, out) => { process.stdout.write(out); if (e) { bad++; if (!out) console.log(`PROBLEM part ${i}: ${e.message.slice(0, 300)}`); } done(); })); } }));
  console.log(bad ? 'STOPPED: the pack of the site is not right.' : `PACK READY: ${all.length} builds`); process.exit(bad ? 1 : 0);
}
let bad = 0; const {ask} = await engine();
for (const [build, m] of all.slice(part * EACH, (+part + 1) * EACH)) {
  try { const {strip} = await ask('load', buildCode(build)); for (const [i, x] of [m.minion ? null : m.hitDps, m.effectiveHitPool, m.life].entries()) if (typeof x === 'number' && Math.abs(strip[i].now - x) > 2e-4 * Math.max(1, x)) { bad++; console.log(`PROBLEM ${build}: ${strip[i].label} is ${strip[i].now}, and marking/ has ${x}`); } }
  catch (e) { bad++; console.log(`PROBLEM ${build}: ${e.message.slice(0, 300)}`); }
}
process.exit(bad ? 1 : 0);
