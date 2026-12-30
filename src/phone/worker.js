// Path of Building's own code, running on this phone. No number here is worked out by this page.
// The page sends {id, name, args}. "start" loads the engine, "load" opens a build code, "ping" says that the worker lives, and every other name is a function of B in bridge/.
let M, queue = Promise.resolve(), tidy;
const say = (kind, data) => postMessage({kind, ...data});
const run = s => M.ccall('run', 'string', ['string'], [s]);
const bytes = async (stream, seen = () => {}) => {
  const rd = stream.getReader(), parts = []; let n = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; parts.push(value); n += value.length; seen(value.length); }
  const all = new Uint8Array(n); let at = 0; for (const p of parts) { all.set(p, at); at += p.length; } return all;
};
async function get(url, seen) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' did not load (' + r.status + ')');
  return bytes(r.body, seen);
}
const unpack = (b, how) => bytes(new Blob([b]).stream().pipeThrough(new DecompressionStream(how)));

async function start(pack) {
  const total = pack.parts.reduce((a, p) => a + p.size, pack.wasm.size); let got = 0; const t0 = performance.now();
  const seen = n => { got += n; say('progress', {part: Math.min(1, got / total)}); };
  importScripts(pack.lean.file);
  M = await Lua({wasmBinary: (await get(pack.wasm.file, seen)).buffer, print: s => /rror/.test(s) && say('note', {s}), printErr() {}});
  const FS = M.FS, made = new Set(), dir = d => { if (!d || made.has(d)) return; dir(d.slice(0, d.lastIndexOf('/'))); made.add(d); try { FS.mkdir('/' + d); } catch { /* it exists */ } };
  // A pack holds "@@ path length" and then the file, again and again.
  const open = async (p, seen) => {
    const b = await unpack(await get(p.file, seen), 'gzip'), words = new TextDecoder(); let at = 0;
    while (at < b.length) { const e = b.indexOf(10, at), [, name, n] = words.decode(b.subarray(at, e)).split(' '); dir(name.slice(0, name.lastIndexOf('/'))); FS.writeFile('/' + name, b.slice(e + 1, e + 1 + +n)); at = e + 2 + +n; }
  };
  for (const p of pack.parts) await open(p, seen); // one after the other, so that the memory stays small
  await open(pack.bridge);
  const t1 = performance.now(); say('progress', {part: 1});
  FS.chdir('/pob/src');
  // The heap never shrinks, so the peak counts. Collect after every sixth file.
  const err = run(`collectgarbage("setpause",110) collectgarbage("setstepmul",800)
    dofile("/pob/shim52.lua") arg={}
    package.path="../runtime/lua/?.lua;../runtime/lua/?/init.lua;./?.lua;"..package.path
    local L,n=loadfile,0 loadfile=function(f,...) n=n+1 if n%6==0 then collectgarbage() end return L(f,...) end
    dofile("HeadlessWrapper.lua") collectgarbage()
    ${pack.order.map(t => `dofile("/bridge/${t}.lua")`).join(' ')} return "fine"`);
  if (err !== 'fine') throw new Error(err);
  return {fetch: t1 - t0, start: performance.now() - t1};
}
/** A PoB build code: base64 in the letters of a web address, of a zlib stream. Another text must stop here, because PoB would damage the open build with it. */
async function xml(code) {
  try { const b = await unpack(Uint8Array.from(atob(code.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), 'deflate'); if (/^\s*(<\?xml[^>]*>\s*)?<PathOfBuilding[\s>]/.test(new TextDecoder().decode(b.subarray(0, 300)))) return b; } catch { /* no base64, or no zlib stream */ }
  throw new Error('This is not a build code of PoB.');
}
// The arguments go in as JSON, inside a Lua string.
const lua = a => '"' + JSON.stringify(a).replace(/[\\"\n\r\u0080-\uffff]/g, c => c === '\n' ? '\\n' : c === '\r' ? '\\r' : c.charCodeAt(0) > 127 ? '\\\\u' + c.charCodeAt(0).toString(16).padStart(4, '0') : '\\' + c) + '"';

onmessage = e => { const {id, name, args} = e.data; queue = queue.then(async () => {
  const t = performance.now(), mb = () => M ? M.HEAP8.length / 1048576 : 0;
  try {
    if (name === 'ping') return say('answer', {id, ok: true});
    if (name === 'start') return say('answer', {id, ok: await start(args[0]), mb: mb()});
    // "load" opens a build. "other" only reads the items of another build, and the open one stays.
    const file = {load: '/build.xml', other: '/other.xml'}[name]; if (file) M.FS.writeFile(file, await xml(args[0]));
    const r = JSON.parse(run(`return CALL("${name}",${lua(file ? [file, ...args.slice(1)] : args)})`));
    if (r.error) throw new Error(r.error);
    say('answer', {id, ok: r.ok, ms: performance.now() - t, mb: mb()});
    // Tidy the memory after a change, so that it stays small on a phone.
    if (r.ok?.rows) { clearTimeout(tidy); tidy = setTimeout(() => { queue = queue.then(() => run('collectgarbage()')); }, 60); } // one time after fast changes
  } catch (x) { say('answer', {id, error: String(x?.message || x).slice(0, 600), broken: x instanceof WebAssembly.RuntimeError || x instanceof RangeError || /not enough memory/.test(x?.message)}); }
}); };
