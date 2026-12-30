// The Items tab: a tile for each slot, and below them the item list, the uniques, the items of another build, a new item and a copied one. Craft.tsx has the item window.
import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {act, ask, engine, useAsk, useEngine} from '../engine';
import {loadBuild} from '../../course';
import {panel, usePanel} from '../panel';
import {Area, bare, change, Choose, Col, Lead, Line, Pane, Search, Tile, Tiles, Wait, type Go, type Over, type Page, type Place, type Tab} from '../parts';
import {craftPlaces, CraftPage, isCraft, newItem, openItem, openText, openUnique} from './Craft';

/** An item: its number in the build, its name in one of PoB's lists, or its text. */
type Ref = number | {db: number; name: string} | {text: string};
type Face = {name: string; title: string; base?: string; type: string; kind: string; baseName: string; rarity: string; label: string};
/** what is PoB's name for the slot on the screen, and slot its name inside PoB. of: the item that has this socket. on: the tick of a flask. */
type Slot = Partial<Face> & {slot: string; what: string; id: number; fits: number; group: 'worn' | 'flask' | 'abyss' | 'tree' | 'more'; of?: string; on?: boolean};
type Items = {slots: Slot[]; bag: {id: number; title: string; name: string}[]; sets: string[]; set: number; undo: boolean; second: boolean; trees: string[]; tree: number; words: Record<'set' | 'manage' | 'weapons' | 'one' | 'two' | 'worn' | 'more' | 'tree' | 'craft' | 'from', string> & {lists: string[]}};
type Fit = {slot: string; what: string; first: boolean; id: number; label?: string; on: boolean};
type Row = {id: number; label: string; note?: string};
type Ask = {title?: string; lines?: string[]; button?: string; name?: string};
type Query = {db: number; words: string; sort?: number; slot?: number; type?: number; league?: number; requirement?: number; obtainable?: number; searchMode?: number};

const WIDE = {width: '100%', marginBottom: 12} as CSSProperties, ROW = {gridTemplateColumns: 'minmax(0, 1fr) 48px', paddingLeft: 12, paddingRight: 4} as CSSProperties, ONE = {gridTemplateColumns: 'minmax(0, 1fr)', paddingLeft: 12, paddingRight: 4} as CSSProperties;
const BUTTON = {minHeight: 44, minWidth: 44, padding: '0 12px', border: '1.5px solid #5a5a64', borderRadius: 10, background: 'none', fontWeight: 650, fontSize: 15} as CSSProperties, PRESSED = {...BUTTON, background: '#e9e9ef', border: '1.5px solid #e9e9ef', color: '#17171a'} as CSSProperties;
const oops = (go: Go) => (e: Error) => go.toast('PoB said: ' + String(e.message).split('\n')[0].slice(0, 140));
const Press = ({at, on, off, label, say, onClick}: {at?: string; on?: boolean; off?: boolean; label: string; say?: string; onClick: () => void}) => <button type="button" style={on ? PRESSED : BUTTON} data-at={at} aria-pressed={on} aria-label={say} disabled={off} onClick={onClick}>{label}</button>;

/** The items that he copied, the last one first. They stay when he opens another build. PoB keeps one, but some steps copy two or three. */
let copied: {text: string; label: string; title: string}[] = [];
const keep = (e: Face, text: string) => { copied = [{text, label: e.label, title: e.title}, ...copied.filter(c => c.text !== text)].slice(0, 9); };
/** What he took off, in each item set, so that one tap puts it back. more: the jewels that left with the item. */
let off: {build: string | null; was: Record<string, {id: number; name: string; more?: Record<string, number>}>} = {build: null, was: {}};
const offs = (build: string | null) => { if (off.build !== build) off = {build, was: {}}; return off.was; };

async function copy(go: Go, ref: Ref) {
  try { const e = await ask<Face & {text: string}>('itemRaw', ref); keep(e, e.text); void navigator.clipboard?.writeText(e.text).catch(() => {}); go.toast(`${e.title} is copied. It stays here when you open another build.`); } catch (e) { oops(go)(e as Error); }
}
const openAny = (go: Go, ref: Ref, name: string) => {
  if (typeof ref === 'number') openItem(go, ref, name); else if ('text' in ref) openText(go, ref.text, name); else if (ref.db === 1) openUnique(go, ref.name);
  else void ask<{text: string}>('itemRaw', ref).then(e => openText(go, e.text, name), oops(go));
};
/** Puts an item in a slot, and keeps the old one in mind. */
async function wear(go: Go, s: {slot: string; what: string}, ref: Ref, name: string, more?: Record<string, number>) {
  try {
    const d = await ask<Items>('items'), was = offs(engine().build), key = `${d.set} ${s.slot}`, now = d.slots.find(x => x.slot === s.slot), inside = Object.fromEntries(d.slots.filter(x => x.of === s.slot && x.id).map(x => [x.slot, x.id]));
    await act('wear', s.slot, ref, ...(more && Object.keys(more).length ? [more] : []));
    if (ref === 0 && now?.id) was[key] = {id: now.id, name: now.title!, more: inside}; else delete was[key];
    go.toast(ref === 0 ? `${s.what} is empty. Tap its tile to put the item back.` : `${name} is in ${s.what}.`); return true;
  } catch (e) { oops(go)(e as Error); return false; }
}
const slotPage = (s: {slot: string; what: string}): Page => ({id: `items:change:${s.slot}`, title: s.what, where: [s.slot]});
const uniques = (words = '', slot = ''): Page => ({id: `items:unique:${words}${slot && ':' + slot}`, title: 'Unique items', where: [words, slot]}), ALL: Page = {id: 'items:all', title: 'Item list'}, OTHER: Page = {id: 'items:other', title: 'Another build'}, PASTE: Page = {id: 'items:paste', title: 'Paste an item'}, SETS: Page = {id: 'items:sets', title: 'Item sets'};

/** The text of an item that is not in a slot, with a button for each place that can take it. */
async function look(go: Go, ref: Ref, name: string, foot: Over['foot'] = [], then?: () => void) {
  try {
    const [lines, fits] = await Promise.all([ask<string[]>('itemText', false, ref), ask<Fit[]>('fits', ref)]), free = fits.filter(f => !f.on);
    const put = (f: Fit, label: string) => ({label, at: `put:${f.slot}`, go: () => void wear(go, f, ref, name).then(ok => ok && then?.())});
    go.over({lines, foot: [...(free.length === 1 ? [put(free[0], fits.length === 1 ? 'Put it on' : `Put it in ${free[0].what}`)] : free.length === 2 ? free.map(f => put(f, `Put it in ${f.what}`)) : free.length ? [{label: 'Put it in a slot', at: 'items:put', go: () => go.open({id: 'items:put', title: name, where: [ref]})}] : []),
      ...(free.length ? [{label: 'Side by side', at: 'items:beside', go: () => go.open({id: 'items:beside', title: name, where: [ref]})}] : []), {label: typeof ref === 'number' ? 'Edit' : 'Open it', at: 'items:open', go: () => openAny(go, ref, name)}, {label: 'Copy', at: 'items:copy', go: () => void copy(go, ref)}, ...[foot].flat()]});
  } catch (e) { oops(go)(e as Error); }
}

const Chips = ({label, list, at, onChange}: {label: string; list: string[]; at: number; onChange: (i: number) => void}) => <div className="p-kinds" role="group" aria-label={label}>{list.map((n, i) => <button type="button" key={i} aria-pressed={i === at} onClick={() => onChange(i)}>{n}</button>)}</div>;
/** One item of a list. PoB's colours say how rare it is. */
const ItemRow = ({at, label, note, off: no, help, onClick}: {at: string; label: string; note?: string; off?: boolean; help?: () => void; onClick: () => void}) => <div className="p-gem" style={help ? ROW : ONE} data-at={at}>
  <button type="button" className="p-name" style={help ? {gridTemplateColumns: 'minmax(0, 1fr)'} : undefined} disabled={no} onClick={onClick}><span><Col t={label} />{note && <small>{note}</small>}</span>{!help && <i className="p-arrow" aria-hidden="true">›</i>}</button>
  {help && <button type="button" className="p-help" style={{justifySelf: 'center', minWidth: 44, textAlign: 'center'}} aria-label={`Read ${bare(label)}`} disabled={no} onClick={help}><i aria-hidden="true" style={{marginLeft: 0}}>?</i></button>}</div>;

/** PoB's own box of one slot: "None", and every item of the build that fits. */
function ChangePage({go, slot}: {go: Go; slot: string}) {
  const {data, error} = useAsk<{what: string; id: number; list: Row[]}>('choices', slot), {data: all} = useAsk<Items>('items'), {busy} = useEngine(); if (!data || !all) return <Wait error={error} />;
  const s = {slot, what: data.what}, put = (x: Row) => { if (x.id === data.id) return go.back(); void wear(go, s, x.id, bare(x.label)).then(ok => ok && go.back()); };
  return <><Lead>Tap an item to put it in this slot. Tap ? to read it first.</Lead>
    <Pane>{data.list.map(x => <ItemRow key={x.id} at={`item:${x.id}`} label={x.label} note={x.id === data.id ? 'In this slot now' : x.note} off={busy} help={x.id ? () => x.id === data.id ? void ask<string[]>('itemText', slot, x.id).then(lines => go.over({lines}), oops(go)) : void look(go, x.id, bare(x.label), [], go.back) : undefined} onClick={() => put(x)} />)}</Pane>
    <Pane><Line name={all.words.lists[0]} value="for this slot" onClick={() => go.open(uniques('', slot))} /><Line name={OTHER.title} onClick={() => go.open(OTHER)} /><Line name={bare(all.words.craft)} onClick={() => newItem(go)} /></Pane></>;
}
/** The places for one item, when there are more than two. */
function PutPage({go, refer, name}: {go: Go; refer: Ref; name: string}) {
  const {data, error} = useAsk<Fit[]>('fits', refer), {busy} = useEngine(); if (!data) return <Wait error={error} />;
  return <><Lead>Tap the slot for this item. You see what it holds now.</Lead><Pane>{data.map(f => <Line key={f.slot} at={`put:${f.slot}`} name={f.what} value={f.label ?? 'Empty'} onClick={busy ? undefined : () => void wear(go, f, refer, name).then(ok => ok && go.back())} />)}</Pane></>;
}

const CHANGE = /^(\^x.{6}|\^\d)?(Equipping|Removing|Activating|Deactivating|Effective)/;
/** PoB's lines, in the blocks that PoB makes. A hint for a mouse and a keyboard says nothing here. */
const Lines = ({lines, small}: {lines: string[]; small?: boolean}) => <div style={{padding: small ? '8px 10px' : '10px 14px', fontSize: small ? 14 : 16, lineHeight: 1.4, overflowWrap: 'anywhere', minWidth: 0}}>{lines.filter(l => !/^\^x80A080Tip:/.test(l)).map((l, i) => l === '-' ? <hr key={i} style={{border: 0, borderTop: '1px solid var(--p-line)', margin: '7px 0'}} /> : <p key={i} style={CHANGE.test(l) ? {fontWeight: 700, color: '#fff'} : undefined}><Col t={l} /></p>)}</div>;
function BesidePage({go, refer, name}: {go: Go; refer: Ref; name: string}) {
  const {data: fits, error} = useAsk<Fit[]>('fits', refer), {busy} = useEngine(), [at, setAt] = useState(0), list = fits?.filter(f => !f.on) ?? [], f = list[at] ?? list[0];
  if (!fits) return <Wait error={error} />; if (!f) return <Lead>This item is in its slot now.</Lead>;
  return <>{list.length > 1 && <Chips label="Which slot" list={list.map(x => x.what)} at={list.indexOf(f)} onChange={setAt} />}<Beside refer={refer} slot={f.slot} /><button type="button" className="p-go" style={WIDE} data-at={`put:${f.slot}`} disabled={busy} onClick={() => void wear(go, f, refer, name).then(ok => ok && go.back())}>Put it in {f.what}</button></>;
}
function Beside({refer, slot}: {refer: Ref; slot: string}) {
  const {data: v, error} = useAsk<{what: string; own: string[]; new: string[]; change: string[]}>('versus', slot, refer); if (!v) return <Wait error={error} />;
  const col = (title: string, l: string[], at: string, line?: boolean) => <div data-at={at} style={{minWidth: 0, borderLeft: line ? '1px solid var(--p-line)' : undefined}}><div className="p-from">{title}</div>{l.length ? <Lines small lines={l} /> : <Lines small lines={['Empty']} />}</div>;
  return <><Pane><div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)'}}>{col(`Now in ${v.what}`, v.own, 'beside:own')}{col('This item', v.new, 'beside:new', true)}</div></Pane>{v.change.some(l => bare(l).trim()) && <Pane><div data-at="beside:change"><Lines lines={v.change} /></div></Pane>}</>;
}

/** PoB's questions before it deletes something, in the tile over the page. */
const drop = (go: Go, what: number | string, said: string) => void ask<Ask>('askDelete', what).then(q => { const yes = () => void act('deleteItem', what).then(() => go.toast(said), oops(go)); if (q.title) go.over({title: q.title, lines: q.lines ?? [], foot: {label: q.button!, out: true, at: 'items:yes', go: yes}}); else yes(); }, oops(go));
function AllPage({go}: {go: Go}) {
  const [only, setOnly] = useState(1), {data: l, error} = useAsk<{list: Row[]; only: string[]; at: number; sort: string; unused: string; all: string; delete: string}>('itemList', only), {busy} = useEngine(); if (!l) return <Wait error={error} />;
  return <><Pane><div className="p-opt"><Choose label="Which items" list={l.only} at={l.at - 1} onChange={n => setOnly(n + 1)} /><Press label={l.sort} off={busy} onClick={() => void change(go, 'sortItems')} /></div></Pane>
    {!l.list.length ? <Lead>PoB has no item here.</Lead> : <Pane>{l.list.map(x => <ItemRow key={x.id} at={`item:${x.id}`} label={x.label} note={x.note} off={busy} onClick={() => void look(go, x.id, bare(x.label), [{label: l.delete, out: true, at: 'items:delete', go: () => drop(go, x.id, `${bare(x.label)} is gone.`)}])} />)}</Pane>}
    <div style={{display: 'flex', gap: 8}}><Press label={l.unused} at="items:unused" off={busy} onClick={() => drop(go, 'unused', 'The unused items are gone.')} /><Press label={l.all} off={busy || !l.list.length} onClick={() => drop(go, 'all', 'The item list is empty.')} /></div></>;
}

/** The search of each list page, so that it is still there when he comes back from an item. "Show me" takes it away. */
const searches = new Map<string, Query>();
let nth = 0; // a new number for each part of a long job, or the page would get the old answer again
const BOX = ['slot', 'type', 'league', 'requirement', 'obtainable', 'searchMode'] as const;
function ListPage({go, page}: {go: Go; page: Page}) {
  const [words, slot] = (page.where ?? ['', '']) as string[], [q, setQ] = useState<Query>(() => searches.get(page.id) ?? {db: 1, words}), [typed, setTyped] = useState(q.words), [more, setMore] = useState(1), [part, setPart] = useState<number | null>(null), [seen, setSeen] = useState(0);
  const {data: all, error} = useAsk<Items>('items'), {data: boxes} = useAsk<{boxes: {name: typeof BOX[number]; list: string[]}[]; sort?: string[]}>('dbBoxes', q.db), {turn, busy} = useEngine();
  const got = useAsk<{list: {name: string; title: string; base?: string; label: string}[]; wait: boolean; more: boolean; all: number}>('db', q, more, seen), last = useRef(got.data); if (got.data) last.current = got.data; const l = got.data ?? last.current;
  const here = useRef(true), now = useRef({q, turn}); now.current = {q, turn}; useEffect(() => { here.current = true; return () => { here.current = false; }; }, []);
  const set = (x: Partial<Query>) => setQ(o => { const n = {...o, ...x}; searches.set(page.id, n); setMore(1); return n; });
  useEffect(() => { if (typed === q.words) return; const t = setTimeout(() => set({words: typed}), 250); return () => clearTimeout(t); }, [typed]);
  // From the page of a slot, PoB's box of the slot starts there.
  const first = useRef(Boolean(slot) && !searches.has(page.id)), kinds = boxes?.boxes.find(b => b.name === 'slot')?.list;
  useEffect(() => { if (!first.current || !kinds) return; first.current = false; const at = kinds.findIndex(k => k === slot || k === slot.replace(/ (\d|Swap).*$/, '') || k !== kinds[0] && slot.includes(k)); if (at > 0) set({slot: at + 1}); }, [kinds]);
  if (!all || !l || !boxes) return <Wait error={error ?? got.error} />;
  // PoB puts each item in its slot. That takes a phone some time, so he starts it, and it stops when he leaves the page or changes a box.
  const sort = async () => {
    const from = now.current; setPart(0);
    try { for (let p = 0; p < 100 && here.current && now.current.q === from.q && now.current.turn === from.turn;) { p = await ask<number>('sortDb', from.q, ++nth); if (here.current) setPart(p); } } catch (e) { oops(go)(e as Error); }
    if (here.current) { setPart(null); setSeen(++nth); }
  };
  const used = boxes.boxes.filter(b => (q[b.name] ?? 1) > 1).map(b => b.list[q[b.name]! - 1]);
  return <><Search value={typed} onChange={setTyped} hint="Type a name or a line" label={`Search the ${all.words.lists[q.db - 1].toLowerCase()}`} />
    <div data-at="items:from"><Chips label={all.words.from} list={all.words.lists} at={q.db - 1} onChange={i => { const n = {db: i + 1, words: typed}; searches.set(page.id, n); setQ(n); setMore(1); }} /></div>
    <details className="p-picks"><summary>Filters<span>{used.join(', ') || 'None'}</span></summary><div style={{gridTemplateColumns: '1fr 1fr'}}>{boxes.boxes.map(b => <Choose key={b.name} label={b.list[0]} list={b.list} at={(q[b.name] ?? 1) - 1} onChange={n => set({[b.name]: n + 1})} />)}</div></details>
    {boxes.sort && <div data-at="items:sort" style={{display: 'grid', marginBottom: 12}}><Choose label="Sort" list={boxes.sort} at={(q.sort ?? 1) - 1} onChange={n => set({sort: n + 1})} /></div>}
    {l.wait && <button type="button" className="p-go" style={WIDE} disabled={busy || part !== null} onClick={() => void sort()}>{part === null ? `Try ${l.all} items in this build` : `PoB tries each item: ${part}%`}</button>}
    {!l.list.length ? <Lead>PoB has no item for these words.</Lead> : <Pane>{l.list.map(x => <ItemRow key={x.name} at={`uniq:${x.title}`} label={x.label} note={x.base} off={busy} onClick={() => void look(go, {db: q.db, name: x.name}, x.title)} />)}</Pane>}
    {l.more && <button type="button" className="p-go" style={WIDE} onClick={() => setMore(n => n + 1)}>Show more items</button>}</>;
}

let from: string | null = null; // the other build that he chose
function OtherPage({go}: {go: Go}) {
  const {job} = usePanel(), {build, busy} = useEngine(), list = [...(job?.opens ?? []), ...[job?.home, job?.code].filter(c => c !== undefined).map(code => ({label: 'the build of this lesson', code}))].filter((b, i, l) => b.code !== build && l.findIndex(x => x.code === b.code) === i);
  const [code, setCode] = useState(from), name = list.find(b => b.code === code)?.code ?? list[0]?.code, [text, setText] = useState<{name: string; code: string}>();
  useEffect(() => { if (!name) return; let on = true; loadBuild(name).then(code => on && setText({name, code}), () => on && go.toast('The page did not load this build. Try again.')); return () => { on = false; }; }, [name]);
  if (!name) return <Lead>This question names no other build. To take an item from any build, open that build, tap the item and tap “Copy”. Then open this build again, and paste the item.</Lead>;
  return <>{list.length > 1 ? <Chips label="Which build" list={list.map(b => b.label.replace(/^the /, ''))} at={list.findIndex(b => b.code === name)} onChange={i => { from = list[i].code; setCode(from); }} /> : <Lead>You see the items of {list[0].label}. Your own build stays open.</Lead>}
    {text?.name === name ? <OtherItems key={name} go={go} code={text.code} busy={busy} /> : <Wait />}</>;
}
function OtherItems({go, code, busy}: {go: Go; code: string; busy: boolean}) {
  const {data, error} = useAsk<Record<'worn' | 'rest', (Face & {id: number; text: string; slot?: string; what?: string})[]>>('other', code); if (!data) return <Wait error={error} />;
  const row = (x: (typeof data.worn)[number]) => <ItemRow key={x.id + (x.slot ?? '')} at={`other:${x.slot ?? x.id}`} label={x.label} note={[x.what, x.base].filter(Boolean).join(', ')} off={busy} onClick={() => void look(go, {text: x.text}, x.title)} />;
  return <><Pane>{data.worn.map(row)}</Pane>{data.rest.length > 0 && <><Area>Not worn</Area><Pane>{data.rest.map(row)}</Pane></>}</>;
}

function PastePage({go}: {go: Go}) {
  const [text, setText] = useState(''), [, again] = useState(0), {busy} = useEngine();
  const read = () => void ask<Face & {text: string}>('itemRaw', {text}).then(e => { keep(e, text); setText(''); again(n => n + 1); return look(go, {text}, e.title); }, oops(go));
  return <div data-at="items:paste">{copied.length ? <><Lead>You copied this. Tap an item to put it on.</Lead><Pane>{copied.map(c => <ItemRow key={c.text} at={`copied:${c.title}`} label={c.label} off={busy} onClick={() => void look(go, {text: c.text}, c.title)} />)}</Pane></> : <Lead>Tap an item, and tap “Copy”. Then you find it here, also in another build.</Lead>}
    <Area>From the game or a trade site</Area><textarea aria-label="The text of an item" placeholder="Paste the text of an item here" rows={6} value={text} onChange={e => setText(e.target.value)} style={{width: '100%', background: '#1f1f25', border: '1.5px solid #6d6d78', color: '#fff', borderRadius: 10, padding: 10, font: 'inherit', fontSize: 16, marginBottom: 8}} />
    <button type="button" className="p-go" style={WIDE} disabled={busy || !text.trim()} onClick={read}>Read this item</button></div>;
}

function SetsPage({go}: {go: Go}) {
  const {data: l, error} = useAsk<{list: {name: string; at: boolean; items: number}[]} & Record<'new' | 'copy' | 'rename' | 'delete', string>>('itemSets'), {busy} = useEngine(), [form, setForm] = useState<{what: string; i: number; q: Ask} | null>(null), [name, setName] = useState('');
  if (!l) return <Wait error={error} />;
  const at = l.list.findIndex(s => s.at) + 1, run = (what: string, i: number, n = '') => void act('itemSet', what, i, n).then(() => { setForm(null); go.toast(what === 'delete' ? 'The set is gone.' : `${n} is in use.`); }, oops(go));
  const start = (what: string, i: number) => void ask<Ask>('askItemSet', what, i).then(q => { if (q.name !== undefined) { setName(q.name); setForm({what, i, q}); } else if (q.title) go.over({title: q.title, lines: q.lines ?? [], foot: {label: q.button!, out: true, at: 'itemset:yes', go: () => run(what, i)}}); else run(what, i); }, oops(go));
  return <><Lead>Tap a set to use it. The buttons work on the set in use.</Lead>
    <Pane>{l.list.map((s, i) => <ItemRow key={i} at={`itemset:pick:${s.name}`} label={s.name} note={[`${s.items} item${s.items === 1 ? '' : 's'}`, s.at && 'in use'].filter(Boolean).join(', ')} off={busy} onClick={() => { if (!s.at) void act('itemSet', 'use', i + 1).then(() => go.toast(`${s.name} is in use.`), oops(go)); }} help={() => void ask<string[]>('itemSetText', i + 1).then(lines => go.over({title: s.name, lines}), oops(go))} />)}</Pane>
    {form ? <Pane><form style={{display: 'grid', gap: 8, padding: '10px 14px 14px'}} onSubmit={e => { e.preventDefault(); run(form.what, form.i, name); }}><b style={{color: '#fff'}}>{form.q.title}</b><label style={{display: 'grid', gap: 6}}><span><Col t={form.q.lines?.[0]} /></span><input autoFocus data-at="itemset:name" value={name} autoComplete="off" onChange={e => setName(e.target.value)} /></label><div style={{display: 'flex', gap: 8}}><button type="submit" className="p-go" data-at="itemset:save" disabled={busy || !name.trim()}>{form.q.button}</button><Press label="Cancel" onClick={() => setForm(null)} /></div></form></Pane>
      : <div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>{(['new', 'copy', 'rename', 'delete'] as const).map(w => <Press key={w} at={`itemset:${w}`} label={l[w]} off={busy || w === 'delete' && l.list.length < 2} onClick={() => start(w, at)} />)}</div>}</>;
}

/** The tick of a flask stands on its tile, but it is a button of its own. */
const Ticked = ({s, go, children}: {s: Slot; go: Go; children: ReactNode}) => <div style={{position: 'relative', display: 'grid'}}>{children}<button type="button" className="p-tick" role="checkbox" aria-checked={Boolean(s.on)} aria-label={`Use ${s.title ?? s.what}`} data-at={`flask:${s.slot}`} style={{position: 'absolute', top: 0, right: 2}} onClick={() => void change(go, 'flask', s.slot, !s.on)} /></div>;

function Home({go}: {go: Go}) {
  const {data, error} = useAsk<Items>('items'), {build, busy} = useEngine(); if (!data) return <Wait error={error} />;
  const w = data.words, was = offs(build);
  // For a moment after a change the tiles are still those of the build before it, so a tap asks what the slot holds now.
  const text = (t: Slot) => void ask<Items>('items').then(d => { const s = d.slots.find(x => x.slot === t.slot); if (s?.id) show(s); else go.open(slotPage(s ?? t)); }, oops(go));
  const show = (s: Slot) => void ask<string[]>('itemText', s.slot, s.id).then(lines => go.over({lines, foot: [{label: 'Take off', out: true, go: () => void wear(go, s, 0, '')}, {label: 'Change', at: 'items:change', go: () => go.open(slotPage(s))}, {label: 'Edit', at: 'items:open', go: () => openItem(go, s.id, s.title!)}, {label: 'Copy', at: 'items:copy', go: () => void copy(go, s.id)}]}), oops(go));
  const tile = (s: Slot) => {
    const at = `slot:${s.slot}`, name = s.group === 'abyss' ? s.slot : s.what, old = was[`${data.set} ${s.slot}`], back = !s.id && old && data.bag.some(b => b.id === old.id) ? old : null;
    const t = s.id ? <Tile key={s.slot} name={name} at={at} tone={s.rarity === 'RELIC' ? 'UNIQUE' : s.rarity} value={s.title} note={s.base} onClick={() => text(s)} />
      : back ? <Tile key={s.slot} name={name} at={at} value="Empty" quiet dashed note={`Tap to put ${back.name} back`} onClick={() => void wear(go, s, back.id, back.name, back.more)} /> : <Tile key={s.slot} name={name} at={at} value="Empty" quiet onClick={() => go.open(slotPage(s))} />;
    return s.on === undefined ? t : <Ticked key={s.slot} s={s} go={go}>{t}</Ticked>;
  };
  const part = (g: Slot['group'], title: string) => { const l = data.slots.filter(s => s.group === g); return l.length > 0 && <>{title && <Area>{title}</Area>}<Tiles>{l.map(tile)}</Tiles></>; };
  const row = {gridTemplateColumns: 'minmax(0, auto) minmax(0, 1fr) auto', gap: 8} as CSSProperties;
  return <>
    <Pane><div className="p-opt" style={row}><span>{w.set}</span><span data-at="itemset" style={{display: 'grid'}}><Choose label={w.set} list={data.sets} at={data.set - 1} onChange={n => void change(go, 'itemSet', 'use', n + 1)} /></span><Press at="itemset:manage" label={w.manage} onClick={() => go.open(SETS)} /></div>
      <div className="p-opt" style={row}><span>{w.weapons}</span><span data-at="weaponset" role="group" aria-label={w.weapons} style={{display: 'flex', gap: 6}}><Press label={w.one} on={!data.second} off={busy} onClick={() => void change(go, 'weaponSet', false)} /><Press label={w.two} on={data.second} off={busy} onClick={() => void change(go, 'weaponSet', true)} /></span><Press at="items:undo" label="Undo" say="Undo the last change in Items" off={busy || !data.undo} onClick={() => void change(go, 'undoItems')} /></div>
      {data.trees.length > 1 && <div className="p-opt"><span>{w.tree}</span><Choose label={w.tree} list={data.trees.map(bare)} at={data.tree - 1} onChange={n => void change(go, 'itemTree', n + 1)} /></div>}</Pane>
    {copied.length > 0 && <Pane><Line name="Paste" at="items:paste" value={copied[0].title + (copied.length > 1 ? ` and ${copied.length - 1} more` : '')} onClick={() => go.open(PASTE)} /></Pane>}
    <Lead>Tap an item to read it, and to see what you lose without it.</Lead>
    {part('worn', '')}{part('flask', 'Flasks')}{part('abyss', 'Abyssal Sockets')}{part('tree', 'Jewels in the tree')}{part('more', w.more)}
    <Area>More items</Area><Tiles>
      <Tile name={ALL.title} at="items:all" value={`${new Set([...data.slots.filter(s => s.id).map(s => s.id), ...data.bag.map(b => b.id)]).size} items`} onClick={() => go.open(ALL)} />
      <Tile name="Unique items" at="items:unique" value="Search PoB’s list" quiet onClick={() => go.open(uniques())} />
      <Tile name={OTHER.title} at="items:other" value="Read its items" quiet onClick={() => go.open(OTHER)} />
      <Tile name={bare(w.craft)} at="items:new" value="Make a new item" quiet onClick={() => newItem(go)} />
      {!copied.length && <Tile name={PASTE.title} at="items:paste" value="From its text" quiet onClick={() => go.open(PASTE)} />}
    </Tiles></>;
}

/** Steps call an item by its slot, its name, its base type or its kind, and a page by its name in PoB. */
async function places(): Promise<Place[]> {
  const craft = await craftPlaces(), d = await ask<Items>('items'), names = await ask<string[]>('uniqueNames'), out: Place[] = [...craft];
  const add = (at: string, page: Page | undefined, ...l: (string | undefined)[]) => l.forEach(n => { if (n) for (const name of new Set([n, n.replace(/'/g, '’')])) out.push({name, at, ...(page && {page})}); });
  for (const s of d.slots) {
    if (s.group === 'more') continue; // "Body" and "Arm" are words of other steps too
    const own = [s.what, s.slot, s.title, s.name, s.baseName], at = `slot:${s.slot}`;
    if (s.on !== undefined) add(`flask:${s.slot}`, undefined, ...own.filter(Boolean).flatMap(n => [`tick of the ${n}`, `tick of ${n}`, `tick the ${n}`, `untick the ${n}`, `untick ${n}`, `${n} and remove its tick`]));
    add(at, undefined, ...own, ...(s.group === 'worn' && s.kind && s.kind !== 'Ring' ? [s.kind] : []), ...(/^Weapon 1/.test(s.slot) ? ['the weapon', 'her weapon'] : []), s.group === 'tree' && s.title ? `socket with ${s.title}` : undefined);
  }
  for (const b of d.bag) add(`item:${b.id}`, ALL, b.title, b.name);
  add('itemset:manage', undefined, d.words.manage); add('itemset', undefined, d.words.set, ...(d.sets.includes('Default') ? ['Default set', 'Default'] : [])); add('weaponset', undefined, d.words.weapons);
  add('items:undo', undefined, 'Undo it', 'Ctrl + Z', 'Ctrl+Z'); add('items:paste', PASTE, 'Paste it', 'Paste both', 'Paste the ring', 'Paste the belt', 'Paste the item', 'Paste the three items', 'Paste with Ctrl + V', 'Ctrl + V', 'Ctrl+V'); add('items:new', undefined, bare(d.words.craft).replace(/\.+$/, '')); add('items:all', undefined, 'item list'); add('items:other', undefined, 'other build');
  add('items:from', uniques(), 'list of unique items', 'unique list', 'unique items', 'Uniques', 'list on the right');
  // Only the uniques that the steps name, because there are more than a thousand.
  const said = panel().job?.steps.join(' ').replace(/’/g, "'").toLowerCase(); for (const n of names) if (!said || said.includes(n.toLowerCase())) add(`uniq:${n}`, uniques(n), n);
  return out;
}

export const items: Tab = {
  name: 'Items', Home, places,
  Page: ({go, page}) => {
    if (isCraft(page)) return <CraftPage go={go} page={page} />;
    const w = page.where ?? [], id = page.id;
    return id.startsWith('items:change:') ? <ChangePage go={go} slot={w[0] as string} /> : id.startsWith('items:unique:') ? <ListPage go={go} page={page} /> : id === ALL.id ? <AllPage go={go} /> : id === OTHER.id ? <OtherPage go={go} /> : id === PASTE.id ? <PastePage go={go} /> : id === SETS.id ? <SetsPage go={go} />
      : id === 'items:put' ? <PutPage go={go} refer={w[0] as Ref} name={page.title} /> : <BesidePage go={go} refer={w[0] as Ref} name={page.title} />;
  },
  clear: () => { const had = searches.size > 0; searches.clear(); return had; },
};
