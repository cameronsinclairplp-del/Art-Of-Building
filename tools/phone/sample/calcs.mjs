// PAGE=FOLDER/page node calcs.mjs: opens the breakdown of every Calcs box and side bar number on two builds.
import fs from 'fs';import {makeWorker} from './harness.mjs';const P=process.env.PAGE+'/';
const wait={};let id=0;const send=makeWorker(m=>{if(m.kind==='answer')wait[m.id](m);else if(m.kind!='progress')console.log(m)});
const ask=(name,args=[])=>new Promise(r=>{wait[++id]=r;send({id,name,args})});
await ask('start',{sizes:[1,2,3,4,5,6]});const clean=s=>String(s).replace(/\^x.{6}|\^\d/g,'');
for(const b of ['/level-70.xml','/guide-starter.xml']){let r=await ask('load',[b,'x']);const side=r.ok.rows;r=await ask('calcs');if(r.error){console.log(r.error);break}
console.log(b,r.ms|0,'ms',JSON.stringify(r).length,'bytes');console.log(r.ok.pick.map(p=>p.label+':'+p.list[p.at-1]+' /'+p.list.length).join(' | '));
let n=0,bad=0,empty=0,src=0,sb=0,t=performance.now();const ex=[];
for(const s of r.ok.sections){if(b.includes('70'))console.log(s.group,s.id,'::',s.subs.map(x=>x.label+' ['+clean(x.extra||'')+'] '+x.rows.length).join(' ; '));
 for(const u of s.subs)for(const w of u.rows)for(const c of w.cells)if(c.why){n++;const a=await ask('why',c.why);if(a.error){bad++;ex.push([u.label,w.label,a.error.slice(0,200)]);continue}if(!a.ok.length)empty++;
  if(/Crit. Chance|Block Chance|Avoid Shock|Mana Reserv/i.test(w.label)&&b.includes('70')&&a.ok.length)console.log('  *',w.label,clean(c.t),JSON.stringify(a.ok).slice(0,500));
  for(const o of a.ok)if(o.rows)for(const q of o.rows)for(const z of q)if(z[1]&&src<400){src++;const y=await ask('source',z[1]);if(y.error){sb++;ex.push(['src',w.label,y.error.slice(0,200)])}}}}
let sn=0,sbad=0,se=0;for(const q of side)if(q[2]){sn++;const a=await ask('whySide',[q[2]]);if(a.error){sbad++;ex.push(['side',q[0],a.error.slice(0,200)])}else if(!a.ok.length)se++}
console.log({boxes:n,bad,empty,src,sb,sn,sbad,se,ms:(performance.now()-t)|0});console.log(ex.slice(0,6))}
process.exit()
