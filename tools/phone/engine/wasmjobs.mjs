// node wasmjobs.mjs SHARD OF [LIMIT], in the folder of pob.tar and jobs.json: runs tools/engine/answers.lua in WebAssembly and writes outSHARD.json.
import {createRequire} from 'module';import fs from 'fs';import path from 'path';const require=createRequire(import.meta.url);
const [,,shard,of,limit]=process.argv.map(Number);const R=new URL('../../../',import.meta.url).pathname;
const M=await require('./lean.js')({print:s=>/error|READY/i.test(s)&&console.log(s.slice(0,300)),printErr:s=>console.log('E',s),wasmBinary:fs.readFileSync(new URL('lean.wasm',import.meta.url))});
const b=fs.readFileSync('pob.tar');let o=0,made=new Set;const S=(a,n)=>{let e=a;while(e<a+n&&b[e])e++;return b.toString('latin1',a,e)};
const mk=d=>{if(made.has(d)||!d)return;mk(d.slice(0,d.lastIndexOf('/')));made.add(d);try{M.FS.mkdir('/'+d)}catch{}};
const put=(n,c)=>{mk(n.slice(0,n.lastIndexOf('/')));M.FS.writeFile('/'+n,c)};
while(o<b.length&&b[o]){const pre=S(o+345,155),name=(pre?pre+'/':'')+S(o,100),n=parseInt(S(o+124,12),8);if(b[o+156]==48||!b[o+156])put(name,b.subarray(o+512,o+512+n));o+=512+Math.ceil(n/512)*512}
const walk=d=>{for(const f of fs.readdirSync(R+d,{withFileTypes:true})){const p=d+'/'+f.name;f.isDirectory()?walk(p):put('aob/'+p,fs.readFileSync(R+p))}};for(const z of ['GloriousVanity','LethalPride','BrutalRestraint','MilitantFaith','ElegantHubris','HeroicTragedy','AbyssKurgal','AbyssTecrod','AbyssUlaman','AbyssZorath','AbyssAmanamu'])put('pob/src/Data/TimelessJewelData/'+z+'.zip','dummy');walk('builds');walk('tools/engine');
const jobs=JSON.parse(fs.readFileSync('jobs.json')).filter((_,i)=>i%of==shard).slice(0,limit||1e9);put('jobs.json',JSON.stringify(jobs));M.FS.chdir('/pob/src');const t=performance.now();
const r=M.ccall('run','string',['string'],[`local g=os.getenv os.getenv=function(k) return ({AOB="/aob",JOBS="/jobs.json",OUT="/out.json",POB_ROOT="/none"})[k] end dofile("/pob/shim52.lua") jit={opt={start=function()end,stop=function()end},version="none"} arg={} dofile("/aob/tools/engine/answers.lua")`]);
console.log(shard,r||'',jobs.length,'jobs',(performance.now()-t)/1e3|0,'s, heap MB',M.HEAP8.length>>20);fs.writeFileSync(`out${shard}.json`,M.FS.readFile('/out.json'));
