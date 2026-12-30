// The item window: PoB's own boxes for the item that is open. Items opens it as a page whose id starts with "craft".
// "craft" is the window. "craft:pop" and "craft:new" are a box that PoB opens over it, such as "Corrupt...". "craft:list:" is a long list of either one.
import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {act, ask, useAsk, useEngine} from '../engine';
import {Area, bare, Choose, Col, Lead, Line, NumberBox, Pane, read, Search, Tick, Wait, type Go, type Page, type Place} from '../parts';

/** One control of PoB. k is its name in PoB, and at is its data-at. A list with "list" is short, and any other one opens a page. */
type Box = {k: string; at: string; label: string; on: boolean; type: 'list' | 'number' | 'word' | 'text' | 'slider' | 'check' | 'button' | 'label'; value?: string | number | boolean; sel?: number; list?: string[]; val?: number; tier?: string; level?: string; n?: number; roll?: Box; other?: boolean};
/** free: the first empty slot, where PoB puts a new item. box: what is open over the window. wrong: why PoB cannot read the text. */
type Craft = {open: boolean; changed: boolean; name: string; rarity: string; text: string[]; save: string; edit: string; cancel: string; free?: string; slots?: {slot: string; label: string; has?: string}[];
  boxes: Box[]; affixes: Box[]; sort?: Box; add?: Box; custom: {k: string; at: string; label: string; kind: string; value: string}[]; lines: Box[]; notables?: string[]; box?: {title: string; boxes: Box[]; wrong?: string[]; reads: boolean}};
type Stop = {val: number; text: string; tier?: string};
type List = {list: {n: number; text: string; sub?: string; sel: boolean}[]; more: boolean; reads: boolean};

const oops = (go: Go) => (e: Error) => go.toast('PoB said: ' + e.message.split('\n')[0].slice(0, 140));
const page = (title: string): Page => ({id: 'craft', title}), POP = 'craft:pop', LIST = 'craft:list:';
const enter = (go: Go, title: string, name: string, ...args: unknown[]) => void act(name, ...args).then(() => go.open(page(title)), oops(go));
/** Opens an item of the build in the item window, as a double click in PoB does. */
export const openItem = (go: Go, id: number, title: string) => enter(go, title, 'openItem', id);
/** Opens an item of PoB's list of uniques, as a click there does. */
export const openUnique = (go: Go, name: string) => enter(go, name, 'openUnique', name);
/** Opens an item from its text, as Ctrl+V does. */
export const openText = (go: Go, text: string, title: string) => enter(go, title, 'openText', text);
/** "Craft item...": chooses a rarity and a base type first. */
export const newItem = (go: Go) => void act('newItem').then(() => go.open({id: 'craft:new', title: 'Craft item'}), oops(go));
export const isCraft = (p: Page) => p.id.startsWith('craft');

/** A slider or a text box waits a moment before it tells PoB. Every other tap sends what still waits first. */
const waits = new Set<() => void>();
function send(go: Go, name: string, ...args: unknown[]) {
  (document.activeElement as HTMLElement | null)?.blur?.(); waits.forEach(f => f());
  return act(name, ...args).then(() => true, e => { oops(go)(e); return false; });
}
const use = (go: Go, k: string, v?: unknown, n?: number) => send(go, 'editItem', k, v ?? null, ...(n ? [n] : []));
/** Runs f after a pause, at the next tap, or when the box goes away. */
function useLater(f: () => void, ms: number) {
  const t = useRef(0), last = useRef(f), on = useRef(false); last.current = f;
  const now = useRef(() => { clearTimeout(t.current); if (on.current) { on.current = false; last.current(); } }).current;
  useEffect(() => { waits.add(now); return () => { waits.delete(now); now(); }; }, [now]);
  return () => { on.current = true; clearTimeout(t.current); t.current = window.setTimeout(now, ms); };
}

const NOTE = {display: 'block', color: 'var(--p-mut)', fontSize: 14, lineHeight: 1.4} as CSSProperties, PAD = {padding: '10px 14px'} as CSSProperties, STEP = {minHeight: 44, border: '1.5px solid #5a5a64', borderRadius: 10, background: 'none', fontSize: 20, fontWeight: 700, padding: 0} as CSSProperties;
const RANGE = {width: '100%', minHeight: 44, padding: 0, border: 0, background: 'none', accentColor: 'var(--p-acc)'} as CSSProperties;
/** Save and Cancel stay in sight at the foot of the page. */
const Foot = ({children}: {children: ReactNode}) => <div style={{position: 'sticky', bottom: -28, zIndex: 2, margin: '0 -12px -28px', padding: '10px 12px 12px', background: '#101013', borderTop: '1px solid #2c2c32'}}>{children}</div>;
const Row = ({children}: {children: ReactNode}) => <div style={{display: 'flex', gap: 8}}>{children}</div>;
const Press = ({at, label, main, off, onClick}: {at: string; label: string; main?: boolean; off?: boolean; onClick: () => void}) => main ? <button type="button" className="p-go" style={{flex: 2}} data-at={at} disabled={off} onClick={onClick}>{label}</button> : <button type="button" style={{flex: 1, minHeight: 46, border: '1.5px solid #5a5a64', borderRadius: 12, background: 'none', fontWeight: 650, fontSize: 15}} data-at={at} disabled={off} onClick={onClick}>{label}</button>;

/** The text of the item. */
const CHANGE = /^(\^x.{6}|\^\d)?(Equipping|Removing|Anointing|Allocating)/;
const split = (lines: string[]) => { const parts: string[][] = [[]]; for (const l of lines) if (l === '-') parts.push([]); else if (!/^\^x80A080Tip:/.test(l)) { if (CHANGE.test(l)) parts.push([]); parts.at(-1)!.push(l); } return parts.filter(b => b.some(l => bare(l).trim())); };
/** What the build gets from it in one slot, in PoB's words. The rest of a long list opens with a tap, so that the boxes stay near. */
function Change({b, at}: {b: string[]; at: string}) {
  const [all, setAll] = useState(false), some = all || b.length < 8 ? b : b.slice(0, 6);
  return <Pane><div data-at={at}><div style={PAD}>{some.map((l, k) => <p key={k} style={k ? undefined : {fontWeight: 700, color: '#fff'}}><Col t={l} /></p>)}</div>
    {some.length < b.length && <button type="button" className="p-line" onClick={() => setAll(true)}><span>Show all {b.length - 1} lines</span></button>}</div></Pane>;
}
const ItemText = ({lines}: {lines: string[]}) => { const parts = split(lines), own = parts.filter(b => !CHANGE.test(b[0])), change = parts.filter(b => CHANGE.test(b[0]));
  return <><Pane><div data-at="craft:item">{own.map((b, j) => <div key={j} style={{...PAD, borderTop: j ? '1px solid var(--p-line)' : undefined}}>{b.map((l, k) => <p key={k}><Col t={l} /></p>)}</div>)}</div></Pane>
    {change.map((b, i) => <Change key={bare(b[0])} b={b} at={`craft:change:${i + 1}`} />)}</>; };

/** The slider of a line. It stops at each value that PoB can write, and the two buttons take one step. */
function Roll({go, b}: {go: Go; b: Box}) {
  const {data: stops = [], old} = useAsk<Stop[]>('craftRoll', b.k), [i, setI] = useState<number | null>(null), same = (s: Stop) => s.text === b.value && (!b.tier || s.tier === b.tier);
  const near = () => stops.reduce((m, s, k) => Math.abs(s.val - (b.val ?? 0)) < Math.abs(stops[m].val - (b.val ?? 0)) ? k : m, 0);
  const found = stops.findIndex(same), at = i ?? (found < 0 ? near() : found), now = i === null ? undefined : stops[i], off = !stops.length || old && i === null;
  const later = useLater(() => { if (i !== null && stops[i]) void act('editItem', b.k, stops[i].val).catch(oops(go)).finally(() => setI(null)); }, 450);
  const to = (n: number) => { if (n < 0 || n >= stops.length) return; setI(n); later(); };
  return <div style={PAD} data-at={b.at} data-stops={old ? undefined : stops.map(s => s.text).join('\n')}>
    <div>{b.label === 'Roll' && <span style={{color: 'var(--p-mut)'}}>{b.label}: </span>}<b style={{color: '#fff'}} data-now="">{now?.text ?? b.value}</b></div>
    <div style={{display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr) 44px', gap: 10, alignItems: 'center', marginTop: 4}}>
      <button type="button" style={STEP} aria-label={`${b.label}, one step down`} disabled={off || at <= 0} onClick={() => to(at - 1)}>−</button>
      <input type="range" style={RANGE} aria-label={b.label} aria-valuetext={now?.text ?? String(b.value)} min={0} max={Math.max(0, stops.length - 1)} step={1} value={at} disabled={off} onChange={e => to(Number(e.target.value))} />
      <button type="button" style={STEP} aria-label={`${b.label}, one step up`} disabled={off || at >= stops.length - 1} onClick={() => to(at + 1)}>+</button></div>
    {(now ? now.tier : b.tier) && <small style={NOTE}>{now ? now.tier : b.tier}</small>}
  </div>;
}
/** A box for a text. It keeps what he types, because PoB tidies it. */
function Words({go, b, big}: {go: Go; b: Box; big?: boolean}) {
  const [t, setT] = useState(String(b.value ?? '')), later = useLater(() => void act('editItem', b.k, t).catch(oops(go)), 600);
  const more = {'aria-label': b.label, value: t, autoComplete: 'off', autoCorrect: 'off', autoCapitalize: 'off', spellCheck: false} as const;
  return big ? <textarea {...more} onChange={e => { setT(e.target.value); later(); }} style={{width: '100%', height: 'min(52dvh, 460px)', minHeight: 170, padding: 12, border: '1.5px solid #6d6d78', borderRadius: 12, background: '#1f1f25', color: '#fff', font: '16px/1.5 ui-monospace, Menlo, monospace', overflowWrap: 'anywhere', marginBottom: 12}} />
    : <input type="text" {...more} onChange={e => { setT(e.target.value); later(); }} style={{width: 'min(230px, 56vw)', textAlign: 'left'}} />;
}

const says = (go: Go, k: string, n?: number) => void read(go, 'craftTip', n ? [k, n] : [k]);
/** One box of PoB, as a row. */
function BoxRow({go, b, name}: {go: Go; b: Box; name?: string}) {
  const label = name ?? b.label, open = () => { waits.forEach(f => f()); go.open({id: LIST + b.k, title: label}); };
  if (b.type === 'label') return <p style={PAD}>{b.label}</p>;
  if (b.type === 'slider') return <Roll go={go} b={b} />;
  if (b.type === 'button') return <Line name={label} at={b.at} onClick={() => void press(go, b.k)} />;
  if (b.type === 'list' && !b.list) { const v = String(b.value || 'None'); return <button type="button" className={label.length + v.length > 32 ? 'p-line tall' : 'p-line'} data-at={b.at} disabled={!b.on} onClick={open}><span>{label}</span><b>{v}</b>{b.on && label.length + v.length <= 32 && <i className="p-arrow" aria-hidden="true">›</i>}</button>; }
  return <div className="p-opt" data-at={b.at}><span>{label}</span>
    {b.type === 'list' ? <Choose label={label} list={b.list!} keys={b.list} at={b.sel! - 1} onChange={i => void use(go, b.k, b.list![i], i + 1)} />
      : b.type === 'number' ? <NumberBox label={label} value={b.value as number | undefined} onChange={v => act('editItem', b.k, v).catch(oops(go))} />
        : b.type === 'check' ? <Tick on={Boolean(b.value)} label={label} onClick={() => void use(go, b.k, !b.value)} /> : <Words go={go} b={b} />}</div>;
}
/** A button of the window. When it opens a box of PoB, the box is the next page. */
let opens = false; // true until the page of the box goes away, so that the window below does not close the box
const press = async (go: Go, k: string) => { opens = true; let box = false; try { if (await use(go, k)) { const s = await ask<Craft>('craft'); if (s.box) { box = true; go.open({id: POP, title: s.box.title}); } } } finally { if (!box) opens = false; } };

/** The colours of the sockets in one row, and below it a tick for each link between two of them. */
function Sockets({go, boxes}: {go: Go; boxes: Box[]}) {
  const all = boxes.filter(b => /^craft:socket:\d/.test(b.at)), links = boxes.filter(b => b.at.startsWith('craft:link:')), add = boxes.find(b => b.at === 'craft:socket:add'), COLOUR: Record<string, string> = {R: '#ff8a8a', G: '#7be07b', B: '#9db8ff', W: '#fff'};
  return <Pane><div data-at="craft:sockets" style={{padding: '10px 10px 6px'}}><div style={{padding: '0 4px 8px'}}>Sockets</div>
    <div style={{display: 'grid', gridTemplateColumns: `repeat(6, minmax(0, 1fr))`, gap: 4}}>{all.map((b, i) => <div key={b.k} data-at={b.at} style={{display: 'grid'}}><select aria-label={`Socket ${i + 1}`} value={b.sel} style={{appearance: 'none', padding: 0, textAlign: 'center', textAlignLast: 'center', fontWeight: 750, color: COLOUR[String(b.value)]}} onChange={e => void use(go, b.k, b.list![Number(e.target.value) - 1], Number(e.target.value))}>{b.list!.map((l, n) => <option key={l} value={n + 1} data-key={l}>{l}</option>)}</select></div>)}
      {add && <button type="button" style={STEP} data-at={add.at} aria-label="One more socket" onClick={() => void use(go, add.k)}>{add.label}</button>}</div>
    {links.length > 0 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 4, margin: '2px calc(100% / 12) 0'}}>{links.map((b, i) => <button type="button" key={b.k} data-at={b.at} role="checkbox" aria-checked={Boolean(b.value)} aria-label={`Link of socket ${i + 1} and ${i + 2}`} style={{minHeight: 44, border: 0, background: 'none', fontSize: 13, color: b.value ? '#fff' : 'var(--p-mut)', padding: 0}} onClick={() => void use(go, b.k, !b.value)}><i aria-hidden="true" style={{display: 'block', height: 4, borderRadius: 2, margin: '0 6px 5px', background: b.value ? '#33ff77' : '#3a3a42'}} />{b.value ? 'link' : 'no link'}</button>)}</div>}
  </div></Pane>;
}

const many = (l: Box[], b: Box) => (l.filter(x => x.label === b.label).length > 1 ? `${b.label} ${b.n}` : b.label);
/** The slot under “Put it in”. A box or a list over the window is a page of its own, so the choice stays here until the item closes. */
let chosen = {of: '', slot: ''};
function Window({go}: {go: Go}) {
  const {data: s, error} = useAsk<Craft>('craft'), {busy} = useEngine(), [, again] = useState(0), own = s?.name?.split(',')[0] ?? '', slot = chosen.of === own ? (s?.slots ?? []).findIndex(x => x.slot === chosen.slot) + 1 : 0, setSlot = (i: number) => { chosen = {of: own, slot: s?.slots?.[i - 1]?.slot ?? ''}; again(n => n + 1); }, stale = Boolean(s?.box);
  // He left a box of PoB with the back button, so it closes, as with its Cancel.
  useEffect(() => { if (stale && !opens) void act('editItem', 'shut').catch(() => {}); }, [stale]);
  if (!s) return <Wait error={error} />;
  if (!s.open) return <Lead>No item is open here. Go back, and tap an item.</Lead>;
  const is = (...n: string[]) => s.boxes.filter(b => n.some(x => b.at === `craft:${x}` || b.at.startsWith(`craft:${x}:`))), rows = (l: Box[]) => l.length > 0 && <Pane>{l.map(b => <BoxRow key={b.at} go={go} b={b} />)}</Pane>, sockets = is('socket', 'link');
  const save = async () => { const to = s.slots?.[slot - 1]; if (await send(go, 'saveItem', ...(to ? [to.slot] : []))) { chosen = {of: '', slot: ''}; go.back(); go.toast(to ? `${s.name} is in ${to.label}.` : !s.slots ? `${s.name} is saved.` : s.free ? `${s.name} is in ${s.free}.` : `${s.name} is in the build. Choose it in its slot now.`); } };
  return <><ItemText lines={s.text} />
    {rows(is('version', 'variant'))}
    {sockets.length > 0 && <Sockets go={go} boxes={sockets} />}
    {rows(is('cluster', 'passives'))}
    {s.affixes.map(b => <Pane key={b.k}><BoxRow go={go} b={b} name={many(s.affixes, b)} />
      {b.level && <button type="button" className="p-help" style={{width: '100%', padding: '6px 14px', ...NOTE}} data-at={b.at.replace('craft:', 'craft:tip:')} onClick={() => says(go, b.k)}>{b.level}<i aria-hidden="true">?</i></button>}{b.roll && <Roll go={go} b={b.roll} />}</Pane>)}
    {(s.add || s.custom.length > 0) && <Pane>{s.custom.map(c => <div className="p-opt" key={c.k}><span><small style={NOTE}>{c.kind}</small><Col t={c.value} /></span><button type="button" style={{...STEP, fontSize: 15, padding: '0 14px'}} data-at={c.at} data-mod={bare(c.value)} onClick={() => void use(go, c.k)}>{c.label}</button></div>)}{s.add && <BoxRow go={go} b={s.add} />}</Pane>}
    {s.notables && <Pane><div style={PAD}>{s.notables.map((l, i) => <p key={i}><Col t={l} /></p>)}</div></Pane>}
    {s.lines.length > 0 && <><Area>Lines with a range</Area><Pane>{s.lines.map(b => <div key={b.k}>{b.type === 'label' ? <p style={PAD} data-at={b.at}>{b.value}</p> : <Roll go={go} b={b} />}{b.other !== undefined && <div className="p-opt" data-at={b.at.replace('line', 'foulborn')}><span>Foulborn</span><Tick on={b.other} label={`Foulborn: ${b.label}`} onClick={() => void use(go, b.k.replace('line', 'foulborn'), !b.other)} /></div>}</div>)}</Pane></>}
    {rows(is('quality', 'catalyst'))}{rows(is('influence'))}{rows(is('enchant', 'anoint', 'corrupt', 'implicit'))}{s.sort && rows([s.sort])}
    <Foot>{s.slots && s.slots.length > 0 && <div className="p-opt" data-at="craft:slot" style={{padding: '0 0 8px 2px'}}><span>Put it in</span><select aria-label="Put it in" value={slot} onChange={e => setSlot(Number(e.target.value))} style={{width: 'min(250px, 62vw)'}}>
      <option value={0} data-key="">{s.free ? `${s.free}, which is empty` : 'No slot yet'}</option>{s.slots.map((x, i) => <option key={x.slot} value={i + 1} data-key={x.slot}>{x.label}{x.has ? `, in place of ${x.has}` : ''}</option>)}</select></div>}
      <Row><Press main at="craft:save" label={s.save} off={busy} onClick={() => void save()} /><Press at="craft:edit" label={s.edit} off={busy} onClick={() => void press(go, 'editDisplayItem')} /><Press at="craft:cancel" label={s.cancel} off={busy} onClick={() => void send(go, 'shutItem').then(ok => { if (ok) { chosen = {of: '', slot: ''}; go.back(); } })} /></Row></Foot>
  </>;
}

/** A box that PoB opens over the window: its own controls in its own order. */
function Pop({go, fresh}: {go: Go; fresh: boolean}) {
  const {data, error} = useAsk<Craft>('craft'), {busy} = useEngine(), last = useRef<Craft['box']>(undefined), done = useRef(false); useEffect(() => () => { opens = false; }, []); if (data?.box && !done.current) last.current = data.box;
  const b = last.current; if (!data && !b) return <Wait error={error} />;
  if (!b) return <Lead>This box is closed. Go back to the item.</Lead>;
  const feet = b.boxes.filter(x => /^(save|remove|close|cancel)$/.test(x.k)), kinds = b.boxes.filter(x => x.type === 'button' && !feet.includes(x)), text = b.boxes.find(x => x.type === 'text'), rest = b.boxes.filter(x => x !== text && !feet.includes(x) && !kinds.includes(x));
  // After its button the box is gone. "Create" opens the window, and for a unique item PoB asks for its text first.
  const press = async (k: string) => { done.current = true; if (!await use(go, k)) { done.current = false; return; } const s = await ask<Craft>('craft'); go.back(); if (s.box) go.open({id: fresh ? 'craft:new' : POP, title: s.box.title}); else if (fresh && s.open) go.open(page(s.name)); };
  const all = <>
    {kinds.length > 0 && <div className="p-kinds">{kinds.map(x => <button type="button" key={x.k} data-at={x.at} onClick={() => void use(go, x.k)}>{x.label}</button>)}</div>}
    {rest.length > 0 && <Pane>{rest.map(x => <BoxRow key={x.k} go={go} b={x} />)}</Pane>}
    {b.wrong && <Pane><div style={PAD} data-at="craft:wrong">{b.wrong.map((l, i) => <p key={i} className={i ? undefined : 'p-bad'}>{bare(l)}</p>)}</div></Pane>}
    {text && <Words go={go} b={text} big />}
    {b.reads && <Pane><Line name="Read the item with this change" at="craft:reads" onClick={() => { waits.forEach(f => f()); void read(go, 'craftTip', ['save']); }} /></Pane>}
    <Foot><Row>{feet.map(x => <Press key={x.k} at={x.at} label={x.label} main={x.k === 'save'} off={busy || !x.on} onClick={() => void press(x.k)} />)}</Row></Foot>
  </>;
  return text ? <div data-at={text.at}>{all}</div> : all;
}

/** A long list of PoB with a search: the modifiers of an affix, the base types, the bench. */
function ListPage({go, k}: {go: Go; k: string}) {
  const [typed, setTyped] = useState(''), [words, setWords] = useState(''), [more, setMore] = useState(1), {busy} = useEngine();
  useEffect(() => { const t = setTimeout(() => { setWords(typed); setMore(1); }, 250); return () => clearTimeout(t); }, [typed]);
  const got = useAsk<List>('craftList', k, words, more), last = useRef<List>(undefined); if (got.data) last.current = got.data;
  const l = got.data ?? last.current; if (!l) return <Wait error={got.error} />;
  const choose = (x: List['list'][number]) => void use(go, k, x.text, x.n).then(ok => ok && go.back());
  return <><Search value={typed} onChange={setTyped} hint="Type a word of it" label="Search the list" />
    {!l.list.length ? <Lead>PoB has nothing for these words.</Lead> : <Pane>{l.list.map(x => <div className="p-gem" key={x.n} style={{gridTemplateColumns: l.reads ? 'minmax(0, 1fr) 48px' : 'minmax(0, 1fr)', paddingLeft: 12, paddingRight: 4}}>
      <button type="button" className="p-name" style={{gridTemplateColumns: 'minmax(0, 1fr) 20px', color: '#fff', fontWeight: x.sel ? 750 : 550}} data-mod={x.text} aria-pressed={x.sel} disabled={busy} onClick={() => choose(x)}><span>{x.text}{x.sub && <small>{x.sub}</small>}</span>{x.sel ? <span aria-hidden="true">✓</span> : null}</button>
      {l.reads && <button type="button" className="p-help" style={{justifySelf: 'center', minWidth: 44}} aria-label={`Read ${x.text}`} disabled={busy} onClick={() => void read(go, 'craftTip', [k, x.n], {foot: {label: 'Choose it', go: () => choose(x)}})}><i aria-hidden="true" style={{marginLeft: 0}}>?</i></button>}</div>)}</Pane>}
    {l.more && <button type="button" className="p-go" style={{width: '100%', marginBottom: 12}} onClick={() => setMore(n => n + 1)}>Show more</button>}
  </>;
}
export const CraftPage = ({go, page: p}: {go: Go; page: Page}) => p.id.startsWith(LIST) ? <ListPage go={go} k={p.id.slice(LIST.length)} /> : p.id === POP || p.id === 'craft:new' ? <Pop go={go} fresh={p.id !== POP} /> : <Window go={go} />;

/** The places of the item window, by PoB's labels and by the words of the steps. Empty when no item is open in it. */
export async function craftPlaces(): Promise<Place[]> {
  const s = await ask<Craft>('craft'), box = s.box, out: Place[] = [], put = (p: Page, at: string, ...names: (string | false)[]) => { for (const name of names) if (name) out.push({name, at, page: p}); };
  const over = box && {id: s.open ? POP : 'craft:new', title: box.title}, at = (k: string) => box?.boxes.find(b => b.k === k)?.at;
  if (box && over) for (const b of box.boxes) if (!/^(Type|Name)$/.test(b.label)) put(over, b.at, b.label); // a step says "Type" for the keyboard
  if (!s.open) return out;
  const p = page(s.name), first = new Set<string>(), once = (n: string) => !first.has(n) && Boolean(first.add(n)), next = (k: string, own: string) => (at(k) ? [over!, at(k)!] as const : [p, s.changed ? 'craft:save' : own] as const);
  put(p, 'craft:save', s.save, 'Save'); put(p, 'craft:edit', s.edit); put(p, 'craft:cancel', s.cancel);
  // A step that writes a line, or that takes one of the bench: the place moves on from the button to the box, and then to "Save".
  const title = s.name.split(',')[0]; put(...next('edit', 'craft:edit'), 'lines as text', title, title.replace(/'/g, '’')); if (s.add) put(...next('modSelect', s.add.at), 'line of the bench');
  for (const b of s.affixes) {
    put(p, b.at, once(b.label) && b.label, `${b.label} with ${b.value}`, `${b.label} ${b.n}`);
    if (b.roll) put(p, b.roll.at, once('Roll') && b.roll.label, once(`Roll ${b.label}`) && `${b.roll.label} below ${b.label}`, `${b.roll.label} of ${b.value}`);
  }
  for (const b of s.boxes) if (!/^craft:(link|socket):/.test(b.at)) put(p, b.at, b.label, b.at === 'craft:variant' && 'version');
  if (s.boxes.some(b => b.at === 'craft:socket:1')) put(p, 'craft:sockets', 'colour boxes', 'colour of the socket');
  if (s.add) put(p, s.add.at, s.add.label, 'Crafting Bench');
  for (const c of s.custom) put(p, c.at, c.label);
  for (const b of s.lines) put(p, b.at, b.label, String(b.value));
  if (s.sort) put(p, s.sort.at, s.sort.label);
  put(p, 'craft:item', 'lines of the item', 'Item Level');
  return out;
}
