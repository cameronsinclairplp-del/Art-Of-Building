// PAGE=FOLDER/page node harness.mjs go: starts the worker of the sample with no browser and tries its calls.
import fs from 'fs';import vm from 'vm';import {createRequire} from 'module';
const P=process.env.PAGE+'/';
export function makeWorker(on){const g={console,performance,TextDecoder,TextEncoder,WebAssembly,Uint8Array,setTimeout,clearTimeout,URL,Promise};
g.self=g;g.globalThis=g;g.location={href:'https://x/worker.js'};g.postMessage=m=>on(structuredClone(m));
g.fetch=async u=>{const b=fs.readFileSync(P+u);return new Response(b)};
const c=vm.createContext(g);g.importScripts=u=>vm.runInContext(fs.readFileSync(P+u,'utf8'),c);
vm.runInContext(fs.readFileSync(P+'worker.js','utf8'),c);return m=>g.onmessage({data:structuredClone(m)})}
if(process.argv[2]==='go'){const wait={};let id=0;const send=makeWorker(m=>{if(m.kind==='answer')wait[m.id](m);else if(m.kind!='progress')console.log(m)});
const ask=(name,args=[])=>new Promise(r=>{wait[++id]=r;send({id,name,args})});
const sizes=fs.readdirSync(P).filter(f=>f.startsWith('pob-source')).map((_,i)=>i+1).map(i=>fs.statSync(P+`pob-source-${i}.txt`).size);
let r=await ask('start',{sizes});console.log(r.error||'started');
const show=async(n,a)=>{const r=await ask(n,a);console.log(n,JSON.stringify(a),r.error||JSON.stringify(r.ok.now||r.ok).slice(0,160),r.ms|0,'ms',r.mb|0,'MB');return r};
await show('load',['/level-70.xml','x']);await show('set',['enemyIsBoss','None']);await show('set',['enemyIsBoss','Pinnacle']);await show('set',['conditionShockEffect',50]);await show('set',['conditionShockEffect',12]);await show('set',['conditionStationary',0]);await show('set',['conditionStationary',1]);const c=await show('config',[]);console.log(c.ok.map(s=>s.name+':'+s.list.length).join(' | '));
await show('gem',[3,2,'enabled',false]);await show('gem',[3,2,'enabled',true]);await show('gemText',[3,2]);await show('items',[]);await show('itemText',['Ring 1',10]);await show('wear',['Ring 1',0]);await show('wear',['Ring 1',10]);
await show('load',['/guide-starter.xml','x']);const cc=await show('config',[]);console.log(JSON.stringify(cc.ok.at(-1)));await show('mods',[1,false]);await show('load',['/level-70.xml','x']);}
