// PAGE=FOLDER/page node ui.mjs: does the sample as a learner would, in every tab, and opens every number of Calcs. It needs the package jsdom.
import {JSDOM,VirtualConsole} from 'jsdom';import fs from 'fs';import {makeWorker} from './harness.mjs';
const vc=new VirtualConsole();vc.on('jsdomError',e=>console.log('JSERR',e.message.slice(0,300)));
const html=fs.readFileSync(process.env.PAGE+'/index.html','utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://example.org/',virtualConsole:vc,beforeParse(w){w.matchMedia=()=>({matches:false});w.structuredClone=structuredClone;
 w.Worker=class{constructor(){this.s=makeWorker(m=>setTimeout(()=>this.onmessage({data:m}),0))}postMessage(m){this.s(JSON.parse(JSON.stringify(m)))}}}});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),sleep=t=>new Promise(r=>setTimeout(r,t));
const click=e=>{if(!e)throw new Error('missing');e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
const until=async(f,n)=>{for(let i=0;i<240;i++){if(f())return;await sleep(50)}throw new Error('timeout '+n)};
const stat=()=>['sDps','dDps','sEhp','dEhp','sLife'].map(i=>d.getElementById(i).textContent).join(' ');
click($('[data-start]'));await until(()=>/30 s|Ready after/.test($('#rep').textContent)&&d.querySelectorAll('#view .line').length,'start');
console.log('started',stat(),'|',$('#rep p').textContent);
const steps=()=>[...d.querySelectorAll('[data-s]')];
for(let i=0;i<4;i++){click(steps()[i]);await sleep(500);console.log('Q1 step',i+1,'ring:',$('.ring')?.textContent.slice(0,60).trim(), $('.ring input')?.value||'','<'+($('#sheet').hidden?'home':$('#sheet h2').textContent)+'>')}
$('#ans').value='12';click($('[data-check]'));console.log('Q1',$('.say')?.textContent);
click($('nav [data-q="1"]'));click($('[data-p=Higher]'));
const grp={conditionShockEffect:'For Effective DPS',enemyIsBoss:'Enemy Stats',conditionStationary:'General'};const cfgOpen=async n=>{if(!$('#sheet').hidden&&$('#sheet h2').textContent===n)return;click($('#t-config'));await sleep(500);click([...d.querySelectorAll('[data-cfg]')].find(x=>x.dataset.cfg===n))};
const sel=async(v,x)=>{await cfgOpen(grp[v]);const e=d.getElementById('o-'+v);if(e.tagName==='SELECT')e.selectedIndex=x;else e.value=x;const b=stat();e.dispatchEvent(new w.Event('change',{bubbles:true}));await until(()=>stat()!==b,'change '+v);await sleep(300);console.log(v,x,stat())};
await sel('enemyIsBoss',0);$('#ans').value='660,730';click($('[data-check]'));console.log('Q2',$('.say')?.textContent);
await cfgOpen('Enemy Stats');const o=d.getElementById('o-enemyIsBoss');await sel('enemyIsBoss',[...o.options].findIndex(x=>/Pinnacle/.test(x.textContent)&&!/Uber/.test(x.textContent)));
await sel('conditionShockEffect','50');await sel('conditionShockEffect','12');await sel('conditionStationary','0');await sel('conditionStationary','1');

const M=()=>d.body.dataset.mode,T=()=>$('#sheet').hidden?'(home)':$('#sheet h2').textContent+' <'+$('.back').textContent+'>',tl=()=>$('#tile').hidden?'(no tile)':$('#tile').textContent.slice(0,260);
const eq=(a,b,n)=>console.log(a===b?'ok  ':'BAD ',n,a===b?'':JSON.stringify(a)+' wanted '+JSON.stringify(b));
click($('nav [data-q="3"]'));click(steps()[3]);await sleep(600);click($('[data-gem="Arctic Armour"] .name'));await sleep(500);console.log('gem tile:',tl());click($('#tile [data-shut]'));eq($('#tile').hidden,true,'tile closes');
const gm=()=>[...d.querySelectorAll('[data-gem]')].find(x=>x.dataset.gem==='Arctic Armour');let b=stat();click(gm().querySelector('.tick'));await until(()=>stat()!==b,'gem off');await sleep(300);eq(T(),'Gloves <Skills>','the gem page stays after a tick');eq(gm().className.includes('off'),true,'the gem reads as off');b=stat();click(gm().querySelector('.tick'));await until(()=>stat()!==b,'gem on');await sleep(300);click($('[data-back]'));console.log([...d.querySelectorAll('[data-grp]')].map(x=>x.textContent).join(' | '));
click($('#t-items'));await sleep(400);const it=()=>[...d.querySelectorAll('.t')].find(x=>x.textContent.startsWith('Helmet'));click(it());await sleep(500);console.log('item tile:',tl());$('#tile').click();eq($('#tile').hidden,true,'tile closes on the ground');
click(it());await sleep(400);b=stat();click($('#tile footer button'));await until(()=>stat()!==b,'take off');await sleep(300);eq($('#tile').hidden,true,'tile closes on Take off');console.log(it().textContent,'|',$('#toast').textContent);b=stat();click(it());await until(()=>stat()!==b,'put back');await sleep(300);console.log('on',stat(),it().textContent);
click($('nav [data-q="4"]'));await sleep(200);click(steps()[0]);await until(()=>/5,254/.test(stat()),'import');await sleep(900);click(steps()[2]);await sleep(900);console.log('mods page',T(),$('#body').textContent.trim());b=stat();click($('[data-mods]'));await until(()=>stat()!==b);await sleep(400);console.log('mods off',stat());
click($('nav [data-q="0"]'));click($('#bar [data-mode=lesson]'));click($('[data-imp]'));await until(()=>/330,365/.test(stat()),'imp');await sleep(700);
click($('nav [data-q="5"]'));const st=async i=>{click(steps()[i]);await sleep(700);console.log('Q6 step',i+1,M(),T(),'ring:',$('.ring')?.textContent)};
await st(0);await st(1);await st(2);await st(3);console.log([...d.querySelectorAll('.from')].map(x=>x.textContent).join(' | '));
click($('#body .src[data-n="Arcane Guarding"]'));await sleep(300);console.log('point tile:',tl());const esc=()=>$('#sheet').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));esc();eq($('#tile').hidden,true,'Escape closes the tile first');eq(T().slice(0,18),'Spell Block Chance','still on the number');
click($('[data-back]'));eq(T(),'Block <Calcs>','back to the section');click($('[data-back]'));eq(T(),'(home)','back to the tiles');
click($('#now [data-answer]')||$('#bar [data-mode=half]'));$('#ans').value='25';click($('[data-check]'));eq($('.say').textContent,'Right.','question 6');
click($('#bar [data-mode=pob]'));const cq=()=>$('#cq'),find=x=>{cq().value=x;cq().dispatchEvent(new w.Event('input',{bubbles:true}));return[...d.querySelectorAll('#clist .area,#clist .line')].map(y=>(y.className==='area'?'# ':'')+y.textContent).join(' | ')};
for(const x of ['mana reservation efficiency','block chance','avoid ailments','crit chance','max hit','zzz'])console.log(x,'=>',find(x).slice(0,240)||$('#clist').textContent);
find('crit');click([...d.querySelectorAll('#clist .line')].find(x=>/^Crit Chance/.test(x.textContent)));await sleep(600);console.log(T());eq(cq().value,'crit','the search stays');
click($('[data-use]'));eq($('#ans').value,'66.37%','use in answer');click($('[data-back]'));eq($('#clist .line')!==null,true,'back to the search');find('');
const open=async x=>{click([...d.querySelectorAll('[data-sec]')].find(y=>y.querySelector('span').textContent===x));await sleep(100)};
await open('Skill Hit Damage');console.log([...d.querySelectorAll('.slim [data-kind]')].map(x=>x.textContent+x.getAttribute('aria-pressed')).join(' '));click([...d.querySelectorAll('.slim [data-kind]')].find(x=>x.textContent==='Lightning'));console.log([...d.querySelectorAll('.slim .line')].map(x=>x.textContent).join(' | '));
click([...d.querySelectorAll('.slim .line')].find(x=>/^Skill Hit Damage/.test(x.textContent)));await sleep(400);console.log(T(),$('#body').textContent.slice(0,500));click($('[data-back]'));eq(!!$('.slim [aria-pressed=true]')&&$('.slim [aria-pressed=true]').textContent,'Lightning','the type stays after back');click($('[data-back]'));
await open('Mana');click([...d.querySelectorAll('#body .line')].find(x=>/^Reservation Eff/.test(x.textContent)));await sleep(500);click($('[data-back]'));click($('[data-back]'));
click($('#t-side'));await sleep(300);click([...d.querySelectorAll('#view .line')].find(x=>/^Crit Chance/.test(x.textContent)));await sleep(500);eq($('.back').textContent,'Side bar','back says Side bar');click($('[data-back]'));
;click($('#t-config'));await sleep(500);const fq=$('#fq'),ff=x=>{fq.value=x;fq.dispatchEvent(new w.Event('input',{bubbles:true}));return $('#flist').textContent.slice(0,200)};console.log('shock =>',ff('shock'));console.log('zzz =>',ff('zzz'));ff('');console.log([...d.querySelectorAll('[data-cfg]')].map(x=>x.textContent).join(' | '));click([...d.querySelectorAll('[data-cfg]')].find(x=>x.dataset.cfg==='For Effective DPS'));eq(T(),'For Effective DPS <Config>','config page');click($('[data-back]'));click([...d.querySelectorAll('[data-cfg]')][0]);const hp=$('.help');click(hp);console.log('help:',tl());click($('#tile [data-shut]'));
// every section and every number on both pages, looking for an error or an empty page
click($('#t-calcs'));await sleep(500);let n=0,bad=[],odd=new Set;for(const k of [...d.querySelectorAll('[data-sec]')].map(x=>x.dataset.sec)){click([...d.querySelectorAll('#clist [data-sec]')].find(x=>x.dataset.sec===k));const c=$('#body').querySelectorAll('[data-why]').length;if(!$('#body .line'))bad.push(k+' is empty');for(let i=0;i<c;i++){const y=$('#body').querySelectorAll('[data-why]')[i],name=y.dataset.l;click(y);for(let z=0;z<60&&P0()===k;z++)await sleep(2);n++;const tx=$('#body').textContent;if(/undefined|NaN|\[object/.test(tx))bad.push(name+': '+tx.slice(0,200));$('#body').querySelectorAll('.say3').forEach(x=>odd.add(x.textContent));click($('[data-back]'))}click($('[data-back]'))}
function P0(){return $('#body .hero .go')?'':k0()}function k0(){return [...d.querySelectorAll('#clist [data-sec]')].find(x=>x.querySelector('span').textContent===$('#sheet h2').textContent)?.dataset.sec}
console.log('numbers opened',n,'bad',bad.slice(0,5));console.log('plain lines:',[...odd].slice(0,14));console.log('errors on the page:',d.querySelectorAll('#view .down').length);
click($('#t-calcs'));await until(()=>$('#p-mode'),'calcs');const pk=$('#p-mode');pk.selectedIndex=0;pk.dispatchEvent(new w.Event('change',{bubbles:true}));await until(()=>/6.4.s/.test($('#clist')?.textContent),'mode');console.log('mode ok');$('#p-mode').selectedIndex=3;$('#p-mode').dispatchEvent(new w.Event('change',{bubbles:true}));await until(()=>/8.15.s/.test($('#clist')?.textContent),'mode2');
process.exit(0)
