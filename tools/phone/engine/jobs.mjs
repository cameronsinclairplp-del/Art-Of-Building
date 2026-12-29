// Lists the runs of every lesson and case study. Run it in the folder of pob.tar. It writes jobs.json and wanted.json there.
import fs from 'fs';const R=new URL('../../../',import.meta.url).pathname;
const {runsOf}=await import(R+'shared/lesson.js'),{runsOfCase}=await import(R+'shared/case.js');
const j=p=>JSON.parse(fs.readFileSync(p));const jobs=new Map(),wanted=[];
const files=[...fs.readdirSync(R+'content').filter(f=>/^S?\d+\.\d+\.json$/.test(f)).map(f=>'content/'+f),...fs.readdirSync(R+'content/cases').filter(f=>/^S?C\d+\.json$/.test(f)).map(f=>'content/cases/'+f)];
for(const f of files){const l=j(R+f),raw=[...new Set([...JSON.stringify(l).matchAll(/\braw\.(\w+)/g)].map(m=>m[1]))];
for(const [k,run] of Object.entries(l.boxes?runsOfCase(l):runsOf(l))){const s=JSON.stringify([run,raw]);if(!jobs.has(s))jobs.set(s,{key:String(jobs.size),...run,raw});wanted.push([l.id,k,jobs.get(s).key])}}
fs.writeFileSync('jobs.json',JSON.stringify([...jobs.values()]));fs.writeFileSync('wanted.json',JSON.stringify(wanted));console.log(files.length,wanted.length,jobs.size);
