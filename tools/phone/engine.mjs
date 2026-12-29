// The worker of the panel with no browser: src/phone/worker.js, the pack of public/phone/, and the bridge files of src/phone/bridge/ as they are now.
// const {ask, stop} = await engine(); await ask('load', code); await ask('side')
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {join} from 'node:path';
import vm from 'node:vm';
import {ROOT, json} from '../site/files.mjs';

const LIST = join(ROOT, 'src/made/phone.json'), PACK = join(ROOT, 'public/phone'), BRIDGE = ['core', 'side', 'calcs', 'config', 'skills', 'items', 'craft', 'tree', 'compare', 'import'];
export const bridgeFile = t => join(ROOT, `src/phone/bridge/${t}.lua`);
export async function engine() {
  // The lead makes the pack before the workers start. Two at a time would write over each other.
  if (!existsSync(LIST) || !existsSync(PACK)) execFileSync('python3', [join(ROOT, 'tools/phone/engine/pack.py'), 'site'], {stdio: 'inherit'});
  const pack = json(LIST), order = BRIDGE.filter(t => existsSync(bridgeFile(t))), wait = new Map(); let nth = 0;
  const bridge = gzipSync(Buffer.concat(order.flatMap(t => { const b = readFileSync(bridgeFile(t)); return [Buffer.from(`@@ bridge/${t}.lua ${b.length}\n`), b, Buffer.from('\n')]; })));
  const g = {console, performance, TextDecoder, TextEncoder, WebAssembly, Uint8Array, setTimeout, clearTimeout, URL, Promise, Blob, Response, DecompressionStream, atob};
  g.self = g; g.globalThis = g; g.location = {href: 'https://x/worker.js'};
  g.postMessage = m => { if (m.kind === 'note') console.log('  PoB printed:', m.s.slice(0, 300)); if (m.kind !== 'answer') return; const [ok, no] = wait.get(m.id); wait.delete(m.id); if (m.error) no(new Error(m.error)); else { engine.ms = m.ms; engine.mb = m.mb; ok(structuredClone(m.ok)); } };
  g.fetch = async u => new Response(u === pack.bridge.file ? bridge : readFileSync(join(PACK, u)));
  const c = vm.createContext(g); g.importScripts = u => vm.runInContext(readFileSync(join(PACK, u), 'utf8'), c);
  vm.runInContext(readFileSync(join(ROOT, 'src/phone/worker.js'), 'utf8'), c);
  const ask = (name, ...args) => new Promise((ok, no) => { wait.set(++nth, [ok, no]); g.onmessage({data: {id: nth, name, args: structuredClone(args)}}); });
  await ask('start', {...pack, order});
  return {ask};
}
