// The Skills tab: a tile for each group of linked gems, then a page of its gems, then PoB's own list of gems for one socket.
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {act, ask, useAsk, useEngine} from '../engine';
import {bare, change, Choose, Col, Lead, Line, NumberBox, Pane, read, Search, Tick, Tile, Tiles, Wait, type Go, type Page, type Place, type Tab} from '../parts';

type Skills = {main: number; set: number; sets: string[]; words: Record<'set' | 'on' | 'full' | 'slot' | 'imbued' | 'level' | 'quality' | 'count' | 'times' | 'out' | 'noimbued', string>; groups: {label: string; slot?: string; own: boolean; on: boolean; full: boolean; gems: {name: string; on: boolean}[]}[]};
/** fixed: a gem of an item or a point. PoB shows no boxes for it. parts: the two halves of a Vaal gem. */
type Gem = {name: string; level: number; quality: number; on: boolean; support: boolean; fixed: boolean; count?: number; err?: string; parts?: {label: string; v: boolean; n: number}[]};
type Group = {label: string; main: boolean; undo: boolean; add: boolean; on: boolean; full: boolean; slot: {at: number; list: string[]; off: boolean}; sockets?: [string, string]; imbued?: {name?: string; off: boolean}; times?: number; note?: string[]; gems: Gem[]};
type Gems = {list: {id: string; name: string; support: boolean; can: boolean; change?: string}[]; more: boolean; fits: boolean; sorted: boolean; by: string};
/** The socket of a page: the number of the group and of the gem, both from 0, or the box of the imbued support. */
const IMBUED = 'imbued', call = (id: string) => { const [i, k] = id.split(','); return [Number(i) + 1, k === IMBUED ? k : Number(k) + 1] as const; };
const where = (g: Skills['groups'][number]) => g.slot || 'Not in an item', page = (g: Skills['groups'][number], i: number): Page => ({id: String(i), title: where(g)});
const swap = (i: number, k: number | string, title: string): Page => ({id: `${i},${k}`, title});
const COLS = {gridTemplateColumns: '44px minmax(0, 1fr) 54px 54px', gap: 6, paddingRight: 8} as CSSProperties, CELL = {display: 'flex'} as CSSProperties;
const WIDE = {width: '100%', marginBottom: 12} as CSSProperties, SIDE = {display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)'} as CSSProperties, HEAD = {...COLS, minHeight: 34, fontSize: 14, color: 'var(--p-mut)'} as CSSProperties;

function GemRow({go, i, k, m, w}: {go: Go; i: number; k: number; m: Gem; w: Skills['words']}) {
  const set = (field: string, v: unknown, n?: number) => void change(go, 'gem', i + 1, k + 1, field, v, ...(n ? [n] : []));
  const text = () => void read(go, 'gemText', [i + 1, k + 1], m.fixed ? {} : {foot: {label: 'Put another gem here', go: () => go.open(swap(i, k, `In place of ${m.name}`))}});
  const name = <button type="button" className={m.support ? 'p-name sup' : 'p-name'} style={{paddingRight: 2}} onClick={text}><span>{m.name}{(m.support || m.fixed) && <small>{m.fixed ? `${w.level} ${m.level}` : 'Support'}</small>}</span><i className="p-arrow" aria-hidden="true">›</i></button>;
  if (m.fixed) return <div className="p-gem" style={{gridTemplateColumns: 'minmax(0, 1fr)', padding: '0 12px'}} data-at={`gem:${i},${k}`}>{name}</div>;
  return <div className={m.on ? 'p-gem' : 'p-gem off'} style={COLS} data-at={`gem:${i},${k}`}>
    <Tick on={m.on} label={`Use ${m.name}`} onClick={() => set('enabled', !m.on)} />{name}
    <span style={CELL}><NumberBox label={`${w.level} of ${m.name}`} value={m.level} onChange={v => set('level', v)} /></span>
    <span style={CELL}><NumberBox label={`${w.quality} of ${m.name}`} value={m.quality} onChange={v => set('quality', v)} /></span>
    {m.err && <p className="p-bad" style={{gridColumn: '2 / -1', paddingBottom: 8}}>{bare(m.err)}</p>}
    {m.parts?.map(p => <div className="p-opt" style={{gridColumn: '2 / -1', padding: 0}} key={p.n}><span>{p.label}</span><Tick on={p.v} label={p.label} onClick={() => set('part', !p.v, p.n)} /></div>)}
    {m.count !== undefined && <div className="p-opt" style={{gridColumn: '2 / -1', padding: '0 0 8px 4px', minHeight: 0}}><span style={{color: 'var(--p-mut)', fontSize: 14}}>{w.count}</span><NumberBox label={`${w.count} of ${m.name}`} value={m.count} onChange={v => set('count', v)} /></div>}
  </div>;
}

function GroupPage({go, i}: {go: Go; i: number}) {
  const {data: all} = useAsk<Skills>('skills'), {data: g, error} = useAsk<Group>('group', i + 1), w = all?.words; if (!g || !w) return <Wait error={error} />;
  const set = (field: string, v?: unknown) => void change(go, 'setGroup', i + 1, field, v ?? null);
  return <>
    {g.note && <Pane><div style={{padding: '10px 14px'}}>{g.note.map((l, k) => l === '-' ? <br key={k} /> : <p key={k}><Col t={l} /></p>)}</div></Pane>}
    <Pane><div style={SIDE}><div className="p-opt" data-at={`on:${i}`}><span>{w.on}</span><Tick on={g.on} label={w.on} onClick={() => set('enabled', !g.on)} /></div><div className="p-opt" data-at={`full:${i}`}><span>{w.full}</span><Tick on={g.full} label={w.full} onClick={() => set('full', !g.full)} /></div></div></Pane>
    <Pane>{g.add && <div className="p-gem" style={HEAD}><span /><span style={{paddingLeft: 4}}>Tap a gem to read it</span><span style={{textAlign: 'center'}}>{w.level}</span><span style={{textAlign: 'center'}}>{w.quality}</span></div>}
      {g.gems.map((m, k) => <GemRow key={k} go={go} i={i} k={k} m={m} w={w} />)}
      {g.add && <Line name="Add a gem" at={`gem:${i},${g.gems.length}`} value="Empty socket" onClick={() => go.open(swap(i, g.gems.length, 'Add a gem'))} />}</Pane>
    <Pane>
      {g.slot.off ? <Line name={w.slot} value={g.slot.list[g.slot.at - 1]} /> : <div className="p-opt" data-at={`socketed:${i}`}><span>{w.slot}</span><Choose label={w.slot} list={g.slot.list} at={g.slot.at - 1} onChange={n => set('slot', n + 1)} /></div>}
      {g.sockets && <Line name={g.sockets[0]} value={g.sockets[1]} />}
      {g.imbued && (g.imbued.off ? <Line name={w.imbued} at={`imbued:${i}`} value={g.slot.at === 1 ? `Choose “${w.slot}” first` : 'Another group in this item has it'} />
        : <div data-at={`imbued:${i}`} style={{display: 'grid', gridTemplateColumns: g.imbued.name ? 'minmax(0, 1fr) 48px' : 'minmax(0, 1fr)'}}><Line name={w.imbued} value={g.imbued.name ?? 'None'} onClick={() => go.open(swap(i, IMBUED, w.imbued))} />
          {g.imbued.name && <button type="button" className="p-help" style={{textAlign: 'center'}} aria-label={w.noimbued} onClick={() => set('noimbued')}>✕</button>}</div>)}
      {g.times !== undefined && <div className="p-opt"><span>{w.times}</span><NumberBox label={w.times} value={g.times} onChange={v => set('times', v)} /></div>}
      {g.main ? <Line name="This is the main skill" value="✓" /> : <Line name="Make it the main skill" at={`make:${i}`} onClick={() => set('main')} />}
      {g.undo && <Line name="Undo the last change in Skills" onClick={() => void change(go, 'undoSkills')} />}
    </Pane>
  </>;
}

const KINDS = [['', 'All'], ['grants_active_skill', 'Active'], ['support', 'Support']];
let nth = 0; // a new number for each part of a long job, or the page would get the old answer again
function SwapPage({go, id}: {go: Go; id: string}) {
  const [i, k] = call(id), imbued = k === IMBUED, {data: g, error} = useAsk<Group>('group', i), {data: all} = useAsk<Skills>('skills'), {busy, turn} = useEngine();
  const [typed, setTyped] = useState(''), [words, setWords] = useState(''), [only, setOnly] = useState(''), [more, setMore] = useState(1), [part, setPart] = useState<number | null>(null), [seen, setSeen] = useState(0);
  const got = useAsk<Gems>('gems', i, k, words, only || null, more, seen), last = useRef<Gems>(undefined); if (got.data) last.current = got.data;
  const l = got.data ?? last.current, here = useRef(true), stop = useRef(false), now = useRef(turn); now.current = turn;
  useEffect(() => { here.current = true; return () => { here.current = false; }; }, []);
  useEffect(() => { const t = setTimeout(() => { setWords(typed); setMore(1); }, 250); return () => clearTimeout(t); }, [typed]);
  if (!g || !l || !all) return <Wait error={error ?? got.error} />;
  const old = imbued ? g.imbued?.name : g.gems[k - 1]?.name;
  const put = (said: string, name: string, ...args: unknown[]) => { stop.current = true; void act(name, ...args).then(() => { if (here.current) go.back(); go.toast(said); }, e => { stop.current = false; go.toast('PoB said: ' + String(e.message).slice(0, 140)); }); };
  const choose = (x: Gems['list'][number]) => put(`${x.name} is in.`, 'putGem', i, k, x.id);
  // PoB tries each support gem. That takes a phone some time, so he starts it, and it stops when he leaves the page.
  const sort = async () => {
    const from = turn; setPart(0); if (!imbued) setOnly('support');
    try { for (let p = 0; p < 100 && here.current && !stop.current && now.current === from;) { p = await ask<number>('sortGems', i, k, ++nth); if (here.current) setPart(p); } } catch (e) { go.toast('PoB said: ' + String((e as Error).message).slice(0, 140)); }
    if (here.current) { setPart(null); setSeen(++nth); }
  };
  return <><Search value={typed} onChange={setTyped} hint="Type a name, or :fire for a tag" label="Search the gems" />
    {old && <Pane><Line name={old} value={(imbued ? all.words.noimbued : all.words.out).replace(/\.$/, '')} at={`out:${id}`} onClick={() => imbued ? put(`${old} is out.`, 'setGroup', i, 'noimbued') : put(`${old} is out.`, 'gem', i, k, 'delete')} /></Pane>}
    {!imbued && <div className="p-kinds" role="group" aria-label="Which gems">{KINDS.map(([v, n]) => <button type="button" key={v} aria-pressed={only === v} disabled={part !== null} onClick={() => { setOnly(v); setMore(1); }}>{n}</button>)}</div>}
    {l.fits && !(l.sorted && (imbued || only === 'support')) && <button type="button" className="p-go" style={WIDE} disabled={busy || part !== null} onClick={() => void sort()}>{part === null ? `Sort the support gems by ${l.by}` : `PoB tries each gem: ${part}%`}</button>}
    {!l.list.length ? <Lead>PoB has no gem for these words.</Lead> : <Pane>{l.list.map(x => <div className="p-gem" key={x.id} style={{gridTemplateColumns: 'minmax(0, 1fr) 48px', paddingLeft: 12, paddingRight: 4}}>
      <button type="button" className={x.support ? 'p-name sup' : 'p-name'} style={{gridTemplateColumns: 'minmax(0, 1fr)'}} data-gem={x.name} disabled={busy} onClick={() => choose(x)}><span>{x.name}{x.change ? <small><Col t={x.change} /> {l.by}</small> : x.support && l.fits && !x.can && <small>Cannot support a skill of this group</small>}</span></button>
      <button type="button" className="p-help" style={{justifySelf: 'center', minWidth: 44}} aria-label={`Read ${x.name}`} disabled={busy} onClick={() => void read(go, 'gemChoice', [i, k, x.id], {foot: {label: `Put ${x.name} here`, go: () => choose(x)}})}><i aria-hidden="true" style={{marginLeft: 0}}>?</i></button></div>)}</Pane>}
    {l.more && <button type="button" className="p-go" style={WIDE} onClick={() => setMore(n => n + 1)}>Show more gems</button>}
  </>;
}

/** The main skill first, because a step means that group when a gem stands in more than one. */
async function places(): Promise<Place[]> {
  const s = await ask<Skills>('skills'), w = s.words, order = s.groups.map((g, i) => ({g, i})).sort((a, b) => Number(b.i + 1 === s.main) - Number(a.i + 1 === s.main));
  return order.flatMap(({g: all, i}) => {
    const g = {...all, gems: all.gems.map((m, k) => ({...m, k})).filter(m => m.name)};
    const p = page(g, i), at = `grp:${i}`, group = (n: string) => [`group with ${n}`, `group of ${n}`, `group ${n}`, `${n} in the list on the left`, `list on the left, click ${n}`, `list on the left, choose ${n}`].map(name => ({name, at}));
    return [...g.gems.flatMap(m => { const gem = {at: `gem:${i},${m.k}`, page: p}; return [{name: m.name, ...gem}, ...g.gems.flatMap(x => x === m ? [] : ['with', 'of'].map(y => ({name: `${m.name} in the group ${y} ${x.name}`, ...gem})))]; }),
      ...g.gems.flatMap(m => group(m.name)), ...(g.label.includes(',') ? group(g.label) : []), {name: g.label, at}, {name: where(g), at},
      {name: w.on, at: `on:${i}`, page: p}, {name: w.full, at: `full:${i}`, page: p}, ...(g.own ? [{name: w.slot, at: `socketed:${i}`, page: p}, {name: w.imbued, at: `imbued:${i}`, page: p}] : [])];
  });
}

export const skills: Tab = {
  name: 'Skills',
  Home: ({go}) => {
    const {data, error} = useAsk<Skills>('skills'); if (!data) return <Wait error={error} />;
    return <>{data.sets.length > 1 && <Pane><div className="p-opt"><span>{data.words.set}</span><Choose label={data.words.set} list={data.sets} at={data.set - 1} onChange={n => void change(go, 'skillSet', n + 1)} /></div></Pane>}
      <Lead>A tile is one group of linked gems. Tap it to see its gems.</Lead><Tiles>{data.groups.map((g, i) => <Tile key={i} name={where(g)} at={`grp:${i}`} value={g.label || 'Empty'} note={[`${g.gems.length} gem${g.gems.length === 1 ? '' : 's'}`, i + 1 === data.main && 'main skill', g.full && 'in Full DPS', !g.on && 'off'].filter(Boolean).join(', ')} onClick={() => go.open(page(g, i))} />)}</Tiles></>;
  },
  Page: ({go, page: p}) => p.id.includes(',') ? <SwapPage go={go} id={p.id} /> : <GroupPage go={go} i={Number(p.id)} />,
  places,
};
