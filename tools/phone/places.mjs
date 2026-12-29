// node tools/phone/places.mjs 1.5 4.9: where "Show me" goes at each step of these lessons, with no browser. A few seconds for each lesson. It uses the page's own code: src/phone/find.ts and the tabs.
// A line with "??" goes to no place of its own. Repair a wrong place in src/phone/controls/. It proves nothing about the look: the phone walk does that.
import {join} from 'node:path';
import {createServer} from 'vite';
import {ROOT, json} from '../site/files.mjs';
import {engine as start} from './engine.mjs';

// What a browser has and Node has not.
const store = {getItem: () => null, setItem() {}, removeItem() {}}, media = {matches: true, addEventListener() {}, removeEventListener() {}};
Object.assign(globalThis, {localStorage: store, matchMedia: () => media, addEventListener() {}, removeEventListener() {}});
globalThis.document ??= {visibilityState: 'visible', addEventListener() {}, documentElement: {dataset: {}}};
let pob;
globalThis.Worker = class { terminate() {} postMessage({id, name, args}) { const done = x => this.onmessage({data: {kind: 'answer', id, ...x}}); (async () => { if (name === 'start') { pob ??= await start(); return true; } return pob.ask(name, ...args); })().then(ok => done({ok}), e => done({error: e.message})); } };

const vite = await createServer({root: ROOT, configFile: false, base: '/', logLevel: 'error', server: {middlewareMode: true, hmr: false, watch: null}, appType: 'custom', optimizeDeps: {noDiscovery: true}});
let none = 0, all = 0;
try {
  const {target} = await vite.ssrLoadModule('/src/phone/find.ts'), {load, watch, engine} = await vite.ssrLoadModule('/src/phone/engine.ts'), {startOf} = await vite.ssrLoadModule('/src/phone/panel.ts');
  for (const id of process.argv.slice(2)) {
    const l = json(join(ROOT, `src/made/lessons/${id}.json`));
    // The warm-up of a later lesson uses version 2 of questions 1 and 2.
    for (const [i, v, warm] of l.questions.flatMap((q, i) => q.versions.slice(0, i < 2 ? 2 : 1).map((v, k) => [i, v, k]))) {
      const job = {steps: v.steps, code: v.code ?? l.build.code, home: l.build.code, opens: v.opens}; await watch([...v.steps, `${v.ask} ${v.label ?? ''}`]); await load(startOf(job)); console.log(`${id} question ${i + 1}${warm ? ', warm-up' : ''}: ${v.ask}`);
      for (let k = 0; k < v.steps.length; k++) {
        if (v.steps[k].includes('](http')) continue; // a step on another site has no "Show me"
        let t = await target(job, k), said = ''; all++;
        if ('import' in t) { said = `import ${t.import}, then `; await load(t.import); t = t.rest ? await target({...job, steps: [t.rest]}, 0) : {at: 'nothing'}; }
        const lost = t.at === 'strip' && !/numbers?|Pool/i.test(v.steps[k]) && !engine().side.strip.some(s => v.steps[k].includes(s.name)); if (lost) none++;
        console.log(`  ${lost ? '??' : '  '} ${said}${t.tab ? t.tab + ' ' : ''}${t.page ? `(${t.page.title}) ` : ''}${t.at}   <- ${v.steps[k]}`);
      }
    }
  }
} finally { await vite.close(); }
console.log(`${all} steps, ${none} with no place of their own`); process.exit(0);
