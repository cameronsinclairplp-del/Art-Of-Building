// node compare.mjs '^out[0-9]+[.]json$', in the same folder: compares those results with marking/.
import fs from 'fs';const R=new URL('../../../',import.meta.url).pathname;const C={},j=p=>C[p]??=JSON.parse(fs.readFileSync(p));const W=j('wanted.json');const got={};
for(const f of fs.readdirSync('.').filter(f=>new RegExp(process.argv[2]).test(f)))Object.assign(got,j(f));
let runs=0,same=0,err=0,vals=0,bv=0,hit=0,hitbad=0;const ex=[],keys={},bl=new Set(),el={};
const diff=(a,b,p,o)=>{if(a&&typeof a=='object'){for(const k in a)diff(a[k],b?.[k],p+'.'+k,o);return}vals++;if(typeof a=='number'?!(typeof b=='number'&&Math.abs(a-b)<=2e-4*Math.max(1,Math.abs(a))):a!==b)o.push([p,a,b])};
for(const[id,k,job]of W){const g=got[job];if(!g)continue;runs++;const m=j(R+'marking/'+id+'.json').runs[k];if(g.error){err++;el[g.error.slice(-100)]=(el[g.error.slice(-100)]||0)+1;bl.add(id);continue}const o=[];diff(m,g,'',o);if(m.hitDps){hit++;if(Math.abs(m.hitDps-g.hitDps)>2e-4*m.hitDps)hitbad++}if(o.length){bv+=o.length;bl.add(id);for(const x of o){const q=x[0];keys[q]=(keys[q]||0)+1}if(ex.length<14)ex.push([id,k,...o[0]])}else same++}
console.log({runs,same,err,vals,bv,hit,hitbad,lessons:bl.size});console.log(JSON.stringify(el).slice(0,1200));console.log(Object.entries(keys).sort((a,b)=>b[1]-a[1]).slice(0,14));console.log(ex);
