// The Import tab: the build that is open, the builds of the question in one tap, and a code that he pastes.
import {useRef, useState, useSyncExternalStore} from 'react';
import {buildName} from '../../../shared/lesson.js';
import {engine, load, loadCode, useAsk, useEngine} from '../engine';
import {panel, usePanel, type Job} from '../panel';
import {Area, Lead, Line, Pane, Tile, Tiles, Wait, type Tab} from '../parts';

type About = {level: number; class: string; ascendancy: string; skill: string};
type Build = {code: string; name: string; note: string};
const big = (t: string) => t[0].toUpperCase() + t.slice(1);
/** The builds that the question names, each one once. The build of the question comes first. */
function builds(job: Job | null): Build[] {
  if (!job) return [];
  const all = [...new Set([job.code, ...(job.opens ?? []).map(b => b.code), ...(job.home ? [job.home] : [])])], label = (c: string) => job.opens?.find(b => b.code === c)?.label ?? buildName(`builds/${c}.xml`);
  return all.map(c => ({code: c, name: big(label(c)), note: c === job.code ? 'The build of this question' : c === job.home ? 'The build of this lesson' : 'Also in this question'}));
}
const at = (code: string) => `build:${code}`, shorter = (e: unknown) => String((e as Error)?.message ?? e).replace(/\^x[0-9A-Fa-f]{6}|\^\d/g, '').trim().slice(0, 200);

/** The page goes away while the engine starts again, so the code, his own builds and the last message live here. */
let own = {code: '', said: '', mine: [] as Build[]};
const heard = new Set<() => void>(), put = (x: Partial<typeof own>) => { own = {...own, ...x}; heard.forEach(f => f()); };
const useOwn = () => useSyncExternalStore(f => { heard.add(f); return () => heard.delete(f); }, () => own);
async function open(name: string) { put({said: ''}); try { await load(name); } catch (e) { put({said: shorter(e)}); } }
async function take() {
  const code = own.code.trim(), t = 'The build that was open is still open.';
  if (!code) return put({said: 'The box is empty. Paste a code first.'});
  if (/:\/\/|^[\w-]+(\.[\w-]+)+(\/|$)/.test(code)) return put({said: `This is a link, and this page cannot open it. Open the link, and copy the code itself. ${t}`});
  put({said: ''});
  try { await loadCode(code); const n = own.mine.length + 1; put({code: '', mine: [...own.mine, {code: engine().build!, name: `Your build ${n}`, note: 'You pasted it'}]}); }
  catch (e) { put({said: `${shorter(e)} Copy the whole code, and paste it again. ${engine().phase === 'dead' ? '' : t}`}); }
}

export const imports: Tab = {
  name: 'Import',
  Home: () => {
    const {job, changed} = usePanel(), {build, busy} = useEngine(), {data, error} = useAsk<About>('about'), {code, said, mine} = useOwn(), box = useRef<HTMLTextAreaElement>(null), [hint, setHint] = useState('');
    const list = builds(job), now = [...list, ...mine].find(b => b.code === build);
    // The phone can refuse this, or the browser does not have it. The box always takes a paste by hand.
    const paste = async () => { try { const t = await navigator.clipboard.readText(); if (!t.trim()) throw new Error('empty'); setHint(''); put({code: t, said: ''}); } catch { setHint('Your phone did not give the text. Hold a finger on the box, and choose Paste.'); box.current?.focus(); } };
    const tiles = (l: Build[]) => <Tiles>{l.map(b => <Tile key={b.code} at={at(b.code)} name={b.note} value={b.name} note={b.code !== build ? 'Tap to open it' : changed ? 'Open now, with your changes. Tap to open it again' : 'Open now'} onClick={() => { if (!busy) void open(b.code); }} />)}</Tiles>;
    return <><Area>The build that is open</Area>
      {!data ? <Wait error={error} /> : <Pane><Line name="Build" value={now?.name ?? 'Another build'} /><Line name="Class" value={data.ascendancy && data.ascendancy !== 'None' ? `${data.class}, ${data.ascendancy}` : data.class} /><Line name="Level" value={String(data.level)} /><Line name="Main skill" value={data.skill} /><Line name="Changed since the import" value={changed ? 'Yes' : 'No'} /></Pane>}
      {list.length > 0 && <><Area>The builds of this question</Area>{tiles(list)}</>}
      {mine.length > 0 && <><Area>Your own builds</Area>{tiles(mine)}</>}
      <Area>Another build</Area><Lead>Paste a build code of PoB here. A link, such as pobb.in, does not work: you need the code itself.</Lead>
      <div data-at="paste"><textarea ref={box} aria-label="Build code" rows={4} value={code} placeholder="The build code" autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} onChange={e => put({code: e.target.value, said: ''})}
        style={{width: '100%', padding: '9px 11px', border: '1.5px solid #6d6d78', borderRadius: 10, background: '#1f1f25', color: '#fff', font: 'inherit', fontSize: 16, resize: 'vertical', overflowWrap: 'anywhere'}} />
        <div style={{display: 'flex', gap: 10, margin: '8px 0 12px'}}><button type="button" className="p-go" style={{flex: 1, background: '#33333b', color: '#fff'}} disabled={busy} onClick={() => void paste()}>Paste</button><button type="button" className="p-go" style={{flex: 1}} disabled={busy} onClick={() => void take()}>Import</button></div>
        <div role="alert">{(said || hint) && <p className="p-lead p-bad">{said || hint}</p>}</div></div></>;
  },
  Page: () => null,
  places: async () => [...builds(panel().job).map(b => ({name: b.name, at: at(b.code)})), {name: 'Build code', at: 'paste'}],
};
