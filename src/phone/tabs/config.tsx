// The Configuration tab: a tile for each of PoB's sections, then a page of its settings. A list whose choices have their own help also has a page of its choices.
import {useEffect, useRef, useState, useSyncExternalStore, type CSSProperties} from 'react';
import {ask, engine, useAsk} from '../engine';
import {Area, bare, change, Choose, Col, Lead, NumberBox, Pane, read, Search, Tick, Tile, Tiles, Wait, type Go, type Page, type Place, type Tab} from '../parts';

/** head: a line of PoB that names the settings below it. tip: PoB has a help text. each: it has one for each choice. off: PoB lets nobody change it now. edge: PoB's colour for a setting that is not at its start value. bad: why PoB does not use it. For Custom Modifiers, bad has the lines that PoB cannot read. */
type Row = {label: string; edge?: string};
type Option = Row & {type: 'check' | 'number' | 'list' | 'text'; var: string; value?: unknown; hold?: number | string; tip?: boolean; each?: boolean; off?: boolean; bad?: string; list?: {v: unknown; t: string}[]};
type Mods = Row & {type: 'mods'; at: number; value: boolean; text: string; bad: string[]; any: boolean};
type Head = Row & {type: 'head'};
type Item = Option | Mods | Head;
type Section = {name: string; list: Item[]};
const page = (s: Section): Page => ({id: s.name, title: s.name}), atOf = (o: Item) => o.type === 'mods' ? `mods:${o.at}` : o.type === 'head' ? `head:${o.label}` : `set:${o.var}`;
const CHOICES = 'choices:', whole: CSSProperties = {gridColumn: '1 / -1'}, edge = (o: Item): CSSProperties | undefined => o.edge ? {boxShadow: `inset 3px 0 ${o.edge}`} : undefined;

/** What he chose, until PoB has worked it out. Without it a list shows the old choice for some seconds. */
let wanted = new Map<string, unknown>(); const heard = new Set<() => void>();
const want = (f: (m: Map<string, unknown>) => void) => { wanted = new Map(wanted); f(wanted); heard.forEach(h => h()); };
const useWanted = () => useSyncExternalStore(f => { heard.add(f); return () => heard.delete(f); }, () => wanted);
function put(go: Go, at: string, value: unknown, name: string, ...args: unknown[]) {
  want(m => m.set(at, value)); void change(go, name, ...args).then(() => ask('config')).catch(() => {}).then(() => want(m => m.get(at) === value && m.delete(at)));
}

/** A text that he types. It goes to PoB when he leaves the box or stops typing. A phone writes some signs in its own way, and PoB knows only the plain ones. */
function TextBox({label, value, hold, onChange}: {label: string; value: string; hold?: string; onChange: (t: string) => void}) {
  const [typed, setTyped] = useState<string | null>(null), t = useRef(0), sent = useRef(value), text = typed ?? value;
  const done = () => { clearTimeout(t.current); if (typed === null || typed === sent.current) return; sent.current = typed; onChange(typed); };
  const last = useRef(done); last.current = done; useEffect(() => () => last.current(), []);
  useEffect(() => { sent.current = value; setTyped(x => x === value ? null : x); }, [value]); // what he typed while PoB worked stays
  const rows = Math.min(14, Math.max(2, text.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 36)), 0)));
  return <textarea aria-label={label} rows={rows} value={text} placeholder={hold} autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} onBlur={done}
    onChange={e => { setTyped(e.target.value.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–−]/g, '-')); clearTimeout(t.current); t.current = window.setTimeout(() => last.current(), 1500); }}
    style={{...whole, width: '100%', margin: '0 0 6px', padding: '9px 11px', border: '1.5px solid #6d6d78', borderRadius: 10, background: '#1f1f25', color: '#fff', font: 'inherit', resize: 'vertical'}} />;
}
function Setting({o, go}: {o: Option | Mods; go: Go}) {
  const place = atOf(o), chosen = useWanted(), now = chosen.has(place) ? chosen.get(place) : o.value;
  if (o.type === 'mods') { const name = o.label || 'Custom Modifiers';
    return <div className="p-opt" data-at={place}><span>{name}</span><Tick on={Boolean(now)} label={name} onClick={() => put(go, place, !now, 'mods', o.at, !now)} />
      <TextBox label={`Lines of ${name}`} value={o.text} onChange={t => void change(go, 'type', o.at, t)} />
      {o.any && <p className={o.bad.length ? 'p-bad' : 'p-foot'} style={{...whole, margin: '0 0 8px'}}>{o.bad.length ? <>PoB cannot read {o.bad.length === 1 ? 'this line' : 'these lines'}: {o.bad.map((l, i) => <span key={i} style={{display: 'block'}}><Col t={l} /></span>)}</> : 'PoB can read every line.'}</p>}</div>; }
  const set = (v: unknown) => change(go, 'set', o.var, v), pick = (v: unknown) => put(go, place, v, 'set', o.var, v), at = o.list?.findIndex(l => l.v === now) ?? -1;
  const help = () => o.each ? go.open({id: CHOICES + o.var, title: o.label}) : void read(go, 'help', [o.var], {title: o.label});
  return <div className="p-opt" data-at={place} style={edge(o)}>{o.tip ? <button type="button" className="p-help" onClick={help}>{o.label}<i aria-hidden="true">?</i></button> : <span>{o.label}</span>}
    {o.off ? <b>{o.list ? o.list[at]?.t : String(o.value ?? o.hold ?? '')}</b>
      : o.type === 'check' ? <Tick on={Boolean(now)} label={o.label} onClick={() => pick(!now)} />
      : o.type === 'list' ? <Choose label={o.label} list={o.list!.map(l => l.t)} keys={o.list!.map(l => String(l.v))} at={at} onChange={i => pick(o.list![i].v)} />
      : o.type === 'text' ? <TextBox label={o.label} value={String(o.value ?? '')} hold={o.hold as string} onChange={set} />
      : <NumberBox label={o.label} value={o.value as number | undefined} hold={o.hold as number | undefined} onChange={set} />}
    {o.bad && <p className="p-bad" style={{...whole, marginBottom: 6}}>{o.bad}</p>}</div>;
}
const Rows = ({list, go}: {list: Item[]; go: Go}) => <><Pane>{list.map(o => o.type === 'head' ? <div className="p-from" key={atOf(o)} data-at={atOf(o)}>{o.label}</div> : <Setting key={atOf(o)} o={o} go={go} />)}</Pane>
  {list.some(o => o.edge) && <p className="p-foot">A coloured edge is PoB's sign for a setting that is not at its start value.</p>}</>;
/** The settings that have all the words, each with the line that stands above it in PoB. */
function search(s: Section, words: string[]) {
  let head: Head | undefined; const out: Item[] = [];
  for (const o of s.list) {
    if (o.type === 'head') { head = o; continue; }
    const t = `${s.name} ${head?.label ?? ''} ${o.label} ${o.type === 'mods' ? o.text : ''}`.toLowerCase();
    if (words.every(w => t.includes(w))) { if (head && !out.includes(head)) out.push(head); out.push(o); }
  }
  return out;
}

type Choice = {t: string; v: unknown; lines: string[]};
/** Every choice of a list with PoB's own text, so that he can read it before he takes one. The name opens what PoB says about its numbers. */
function Choices({name, go}: {name: string; go: Go}) {
  const {data, error} = useAsk<Choice[]>('choices', name), {data: all} = useAsk<Section[]>('config'), o = all?.flatMap(s => s.list).find(x => 'var' in x && x.var === name) as Option | undefined;
  if (!data || !o) return <Wait error={error} />;
  // What PoB says for every choice stands once, at the top.
  let same = 0; const has = data.filter(c => c.lines.length); if (has.length > 1) while (has[0].lines[same] !== undefined && has.every(c => c.lines[same] === has[0].lines[same])) same++;
  const clean = (l: string[]) => l.filter(x => x !== '-' && bare(x).trim());
  const card = (c: Choice, i: number) => { const on = c.v === o.value, own = clean(c.lines.slice(same)).filter((l, j) => j || bare(l) !== c.t);
    return <Pane key={i}><div className="p-opt" data-at={`choice:${name}:${c.v}`}><button type="button" className="p-help" onClick={() => void read(go, 'help', [name, i + 1], {title: c.t})}>{c.t}<i aria-hidden="true">?</i></button><Tick on={on} label={c.t} onClick={() => { go.back(); if (!on) put(go, `set:${name}`, c.v, 'set', name, c.v); }} /></div>
      {own.length > 0 && <div className="p-sum">{own.map((l, j) => <div className="text" key={j}><Col t={l} /></div>)}</div>}</Pane>; };
  const now = data.findIndex(c => c.v === o.value);
  return <>{same > 0 && <Lead>{clean(has[0].lines.slice(0, same)).map((l, i) => <span key={i} style={{display: 'block', marginBottom: 6}}><Col t={l} /></span>)}</Lead>}
    {now >= 0 && <><Area>Chosen now</Area>{card(data[now], now)}</>}<Area>Other choices</Area>{data.map((c, i) => i === now ? null : card(c, i))}</>;
}

let words = '';
export const config: Tab = {
  clear: () => { const had = Boolean(words); words = ''; return had; },
  name: 'Config',
  Home: ({go}) => {
    const {data, error} = useAsk<Section[]>('config'), [q, setQ] = useState(words); if (!data) return <Wait error={error} />;
    const all = data.filter(s => s.list.length), ws = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found = ws.length ? all.map(s => [s, search(s, ws)] as const).filter(([, l]) => l.length) : [];
    return <><Search value={q} onChange={t => { words = t; setQ(t); }} hint="Search, such as shock or boss" label="Search the settings" />
      {ws.length ? found.length ? found.map(([s, l]) => <div key={s.name}><Area>{s.name}</Area><Rows list={l} go={go} /></div>) : <p className="p-lead">PoB shows no setting with that name for this build.</p>
        : <Tiles>{all.map(s => {
          const list = s.list.filter(o => o.type !== 'head'), mods = list.filter(o => o.type === 'mods'), used = mods.some(o => o.value && o.any), on = list.filter(o => o.type === 'check' && o.value).length, n = list.length;
          return <Tile key={s.name} name={s.name} at={`cfg:${s.name}`} quiet={mods.length ? !used : !on} value={mods.length ? used ? 'In use' : 'Not in use' : on ? `${on} ticked` : `${n} setting${n === 1 ? '' : 's'}`} onClick={() => go.open(page(s))} />;
        })}</Tiles>}</>;
  },
  Page: ({go, page: p}) => {
    const {data, error} = useAsk<Section[]>('config'), s = data?.find(x => x.name === p.id);
    return p.id.startsWith(CHOICES) ? <Choices name={p.id.slice(CHOICES.length)} go={go} /> : !data ? <Wait error={error} /> : <Rows list={s?.list ?? []} go={go} />;
  },
  places: async () => {
    const all = (await ask<Section[]>('config')).filter(s => s.list.length), side = new Set(engine().side?.rows.map(r => bare(r[0]).replace(/:\s*$/, ''))), out: Place[] = [], more: Place[] = [];
    for (const s of all) {
      const on = page(s), n = (l: string) => s.list.filter(o => o.label === l).length, mods = s.list.filter(o => o.type === 'mods');
      // The box of Custom Modifiers says more than its tile, so it stands first.
      out.push(...mods.map(o => ({name: s.name, at: atOf(o), page: on})), {name: s.name, at: `cfg:${s.name}`});
      for (const o of s.list) {
        if (o.type === 'mods') continue;
        // Two settings can have one label, such as the four prefixes of a map. Then PoB's own name of the box tells them apart.
        const at = atOf(o), also = (name: string) => more.push({name, at, page: on}); out.push({name: 'var' in o && n(o.label) > 1 ? o.var : o.label, at, page: on});
        if (o.type === 'head') continue;
        also(o.var); // for src/phone/controls/config.json
        // The steps also say a choice ("the preset Shaper Slam"), a short name ("Cold Pen" for "Enemy Skill Cold Pen"), and the other apostrophe.
        for (const l of o.list ?? []) if (/\S\s+\S/.test(l.t)) also(l.t);
        const short = /^Enemy ([A-Z].* .+)$/.exec(o.label)?.[1]; if (short) { also(short); if (/^Skill .+ .*(?<!Damage)$/.test(short)) also(short.slice(6)); }
        if (o.label.includes("'")) also(o.label.replaceAll("'", '’'));
      }
    }
    const had = new Set(out.map(p => p.name)); // PoB's label counts before a short name, and a row of the side bar keeps its own
    return [...out, ...more.filter(p => !had.has(p.name) && !side.has(p.name) && had.add(p.name))];
  },
};
