// node tools/phone/check.mjs: runs every run of marking/ in the phone engine, and compares each number. It must print PHONE ENGINE READY.
// node tools/phone/check.mjs 2 takes two shards only, as tools/ci/check.sh does. A shard has 40 runs, because the memory of one engine only grows.
// All shards take about 25 minutes. A session keeps each result in /opt/aob/phone-memory, so a stopped check goes on where it was. AOB_FRESH=1 works everything out again.
// PARTS=3 runs three engines at a time. Each one needs 1 GB of memory.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {execFile, execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {availableParallelism, tmpdir} from 'node:os';
import {join} from 'node:path';

const ROOT = join(import.meta.dirname, '../..'), ENGINE = join(import.meta.dirname, 'engine'), POB = process.env.POB_ROOT || '/opt/aob', json = p => JSON.parse(readFileSync(p, 'utf8'));
const SHARD = 40;
// Two routes to a tree point cost the same in these runs, and this engine takes the other one. Step 33 repairs it, and then this list goes.
const KNOWN = json(join(import.meta.dirname, 'known.json'));

if (process.argv[2] === '--shard') await shard(process.argv[3], process.argv[4], process.argv[5]); else await all(Number(process.argv[2]) || Infinity);

/** One engine: tools/engine/answers.lua in WebAssembly, with the PoB files of pob.tar. */
async function shard(tar, jobs, out) {
  const M = await createRequire(import.meta.url)(join(ENGINE, 'lean.js'))({print: s => /error/i.test(s) && console.log(s.slice(0, 300)), printErr: s => console.log(s), wasmBinary: readFileSync(join(ENGINE, 'lean.wasm'))});
  const made = new Set(), dir = d => { if (!d || made.has(d)) return; dir(d.slice(0, d.lastIndexOf('/'))); made.add(d); try { M.FS.mkdir('/' + d); } catch { /* it exists */ } };
  const put = (p, c) => { dir(p.slice(0, p.lastIndexOf('/'))); M.FS.writeFile('/' + p, c); };
  const b = readFileSync(tar), text = (at, n) => { let e = at; while (e < at + n && b[e]) e++; return b.toString('latin1', at, e); };
  for (let at = 0; at < b.length && b[at];) {
    const pre = text(at + 345, 155), name = (pre ? pre + '/' : '') + text(at, 100), n = parseInt(text(at + 124, 12), 8);
    put(name, b.subarray(at + 512, at + 512 + n)); at += 512 + Math.ceil(n / 512) * 512;
  }
  const copy = d => { for (const f of readdirSync(join(ROOT, d), {withFileTypes: true})) { const p = `${d}/${f.name}`; if (f.isDirectory()) copy(p); else put('aob/' + p, readFileSync(join(ROOT, p))); } };
  copy('builds'); copy('tools/engine'); put('jobs.json', readFileSync(jobs)); M.FS.chdir('/pob/src');
  const r = M.ccall('run', 'string', ['string'], [`local g = os.getenv os.getenv = function(k) return ({ AOB = "/aob", JOBS = "/jobs.json", OUT = "/out.json", POB_ROOT = "/none" })[k] end
    dofile("/pob/shim52.lua") arg = {} dofile("/aob/tools/engine/answers.lua")`]);
  if (r) throw new Error(r);
  writeFileSync(out, M.FS.readFile('/out.json'));
}

async function all(most) {
  const {lessons, cases, cardFiles} = await import('../site/files.mjs'), {runsOf} = await import('../../shared/lesson.js'), {runsOfCase} = await import('../../shared/case.js');
  const jobs = new Map(), wanted = [];
  for (const l of [...lessons().map(x => x.lesson), ...cases().map(x => x.study)]) {
    const raw = [...new Set([...JSON.stringify(l).matchAll(/\braw\.(\w+)/g)].map(m => m[1]))];
    for (const [key, run] of Object.entries(l.boxes ? runsOfCase(l) : runsOf(l))) { const s = JSON.stringify([run, raw]); if (!jobs.has(s)) jobs.set(s, {key: String(jobs.size), ...run, raw}); wanted.push([l.id, key, jobs.get(s).key]); }
  }
  const files = {}, read = p => files[p] ||= readFileSync(join(ROOT, p)), engine = ['tools/phone/engine/lean.wasm', 'tools/phone/engine/shim52.lua', 'tools/phone/engine/pack.py', 'tools/engine/answers.lua', 'tools/engine/engine.lua', 'tools/setup.sh'];
  const stamp = engine.reduce((h, p) => h.update(read(p)), createHash('sha256')).digest('hex');
  const memory = process.env.GITHUB_ACTIONS || process.env.AOB_FRESH ? null : join(POB, 'phone-memory'); if (memory) mkdirSync(memory, {recursive: true});
  const place = j => join(memory, createHash('sha256').update(stamp + JSON.stringify([j.build, j.do, j.raw]) + cardFiles(j.do).map(read).join('')).update(read(j.build)).digest('hex') + '.json');
  const list = [...jobs.values()], of = Math.ceil(list.length / SHARD), got = {}, dir = mkdtempSync(join(tmpdir(), 'aob-phone-')), tar = join(dir, 'pob.tar');
  execFileSync('python3', [join(ENGINE, 'pack.py'), 'check', tar], {stdio: 'inherit'});
  // Every 60th run goes in the same shard, so that two shards have runs of all topics.
  const shards = Array.from({length: Math.min(of, most)}, (_, i) => list.filter((_, k) => k % of === i)), work = shards.map(s => s.filter(j => { if (memory && existsSync(place(j))) { got[j.key] = json(place(j)); return false; } return true; }));
  const n = Math.min(Number(process.env.PARTS) || 4, availableParallelism()); let next = 0, done = 0;
  await Promise.all(Array.from({length: n}, async () => { while (next < work.length) {
    const i = next++, mine = work[i], [a, b] = [join(dir, `jobs${i}.json`), join(dir, `out${i}.json`)];
    if (mine.length) {
      writeFileSync(a, JSON.stringify(mine));
      await new Promise((ok, no) => execFile(process.execPath, [import.meta.filename, '--shard', tar, a, b], {maxBuffer: 1e8}, (e, out) => e || !existsSync(b) ? no(new Error(`Shard ${i}: ${String(out).slice(-400)} ${e?.message.slice(-800) ?? ''}`)) : ok()));
      const o = json(b); for (const j of mine) { got[j.key] = o[j.key]; if (memory && !o[j.key].error) writeFileSync(place(j), JSON.stringify(o[j.key])); }
    }
    console.log(`shard ${i + 1} is done, ${++done} of ${work.length}`);
  } }));
  // PoB on the PC and this engine agree when each number differs by less than 0.02%.
  const marks = {}, bad = [], seen = new Set(); let runs = 0;
  const diff = (a, b, at, out) => { if (a && typeof a === 'object') { for (const k in a) diff(a[k], b?.[k], `${at}.${k}`, out); } else if (typeof a === 'number' ? !(typeof b === 'number' && Math.abs(a - b) <= 2e-4 * Math.max(1, Math.abs(a))) : a !== b) out.push(`${at.slice(1)} is ${b}, and marking/ has ${a}`); };
  for (const [id, key, job] of wanted) {
    if (!got[job]) continue; runs++;
    const out = []; if (got[job].error) out.push(got[job].error.slice(-300)); else diff((marks[id] ||= json(join(ROOT, 'marking', id + '.json'))).runs[key], got[job], '', out);
    if (!out.length) continue;
    if (KNOWN[id]?.includes(key)) seen.add(`${id} ${key}`); else bad.push(`${id} ${key}: ${out.length} differ. ${out[0]}`);
  }
  for (const x of bad.slice(0, 20)) console.log('PROBLEM ' + x);
  // A repaired run must leave the list, so that the list never hides a new fault.
  const gone = Object.entries(KNOWN).flatMap(([id, keys]) => keys.map(k => [id, k])).filter(([id, k]) => got[wanted.find(w => w[0] === id && w[1] === k)?.[2]] && !seen.has(`${id} ${k}`));
  for (const [id, k] of gone) console.log(`PROBLEM ${id} ${k} is right now. Take it out of tools/phone/known.json.`);
  if (bad.length || gone.length) { console.log(`${bad.length} of ${runs} runs differ`); process.exit(1); }
  console.log(`PHONE ENGINE READY: ${runs} runs of ${wanted.length}, ${seen.size} with the known difference of a tree route`);
}
