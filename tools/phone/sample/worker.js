// Path of Building's own code, running on this phone. No number here is worked out by this page.
importScripts('lean.js');
let M, queue = Promise.resolve();
const say = (kind, data) => postMessage({kind, ...data});
async function text(url, seen) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' did not load (' + r.status + ')');
  const rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; parts.push(value); n += value.length; seen(value.length); }
  const all = new Uint8Array(n); let at = 0; for (const p of parts) { all.set(p, at); at += p.length; } return all;
}
async function start({sizes}) {
  const total = sizes.reduce((a, b) => a + b, 0); let got = 0; const t0 = performance.now();
  const seen = n => { got += n; say('progress', {part: Math.min(1, got / total), words: 'Fetching Path of Building'}); };
  const wasm = await text('lean.wasm', () => {});
  M = await Lua({wasmBinary: wasm.buffer, print: s => /rror/.test(s) && say("note", {s}), printErr() {}});
  const FS = M.FS, made = new Set(), dir = d => { if (!d || made.has(d)) return; dir(d.slice(0, d.lastIndexOf('/'))); made.add(d); try { FS.mkdir('/' + d); } catch {} };
  const put = (p, c) => { dir(p.slice(0, p.lastIndexOf('/'))); FS.writeFile('/' + p, c); };
  for (let i = 0; i < sizes.length; i++) {
    let b = await text(`pob-source-${i + 1}.txt`, seen), at = 0;
    while (at < b.length) { const e = b.indexOf(10, at); const [, p, n] = new TextDecoder().decode(b.subarray(at, e)).split(' '); put(p, b.slice(e + 1, e + 1 + +n)); at = e + 2 + +n; }
    b = null;
  }
  for (const z of ['GloriousVanity', 'LethalPride', 'BrutalRestraint', 'MilitantFaith', 'ElegantHubris', 'HeroicTragedy']) put('pob/src/Data/TimelessJewelData/' + z + '.zip', '-');
  put('bridge.lua', await text('bridge.lua', () => {}));
  for (const f of ['level-70', 'guide-starter']) put(f + '.xml', await text(f + '.xml.txt', () => {}));
  const t1 = performance.now(); say('progress', {part: 1, words: 'Starting Path of Building'});
  FS.chdir('/pob/src');
  const err = run(`collectgarbage("setpause",110) collectgarbage("setstepmul",800)
    dofile("/pob/shim52.lua") jit={opt={start=function()end,stop=function()end},version="none"} arg={}
    package.path="../runtime/lua/?.lua;../runtime/lua/?/init.lua;./?.lua;"..package.path
    local L,n=loadfile,0 loadfile=function(f,...) n=n+1 if n%6==0 then collectgarbage() end return L(f,...) end
    dofile("HeadlessWrapper.lua") collectgarbage() dofile("/bridge.lua") return "fine"`);
  if (err !== 'fine') throw new Error(err);
  say('ready', {fetch: t1 - t0, start: performance.now() - t1, mb: M.HEAP8.length / 1048576});
}
const run = s => M.ccall('run', 'string', ['string'], [s]);
onmessage = e => { const {id, name, args} = e.data; queue = queue.then(async () => {
  try {
    if (name === 'start') { await start(args); return say('answer', {id, ok: true}); }
    const t = performance.now();
    // The arguments go in as a Lua string.
    const lua = '"' + JSON.stringify(args).replace(/[\\"\n\r\u0080-\uffff]/g, c => c === '\n' ? '\\n' : c === '\r' ? '\\r' : c.charCodeAt(0) > 127 ? '\\\\u' + c.charCodeAt(0).toString(16).padStart(4, '0') : '\\' + c) + '"';
    const r = JSON.parse(run(`return CALL("${name}",${lua})`));
    if (r.error) throw new Error(r.error);
    say("answer", {id, ok: r.ok, change: name !== "load" && !!r.ok.now, ms: performance.now() - t, mb: M.HEAP8.length / 1048576});
    // Tidy the memory after a change, so that it stays small on a phone.
    if (r.ok.now) setTimeout(() => { queue = queue.then(() => run('collectgarbage()')); }, 60);
  } catch (x) { say('answer', {id, error: String(x.message || x).slice(0, 600)}); }
}); };
