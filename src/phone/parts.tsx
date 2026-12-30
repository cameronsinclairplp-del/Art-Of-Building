// The parts that every tab of the panel uses. Only the lead changes this file.
// Texts and numbers come from PoB with its colour codes (^1, ^xRRGGBB). Nothing here works out a number.
import {Fragment, useEffect, useRef, useState, type FC, type ReactNode} from 'react';
import {act, ask, useAsk, useEngine} from './engine';

/** A page of a tab. id names it inside its tab. A page of one number has where, the place of the number in PoB. */
export type Page = {id: string; title: string; value?: string; where?: unknown[]};
/** The tile over the page: an item, a gem, a point or the help of a setting. lines are PoB's lines, and "-" is a division. */
type Foot = {label: string; out?: boolean; at?: string; go: () => void};
/** foot: one button at the foot of the tile, or a few. Each one closes the tile first. */
export type Over = {lines: string[]; title?: string; foot?: Foot | Foot[]};
export type Go = {open: (p: Page) => void; back: () => void; use: (label: string, value: string) => void; over: (o: Over) => void; toast: (t: string) => void};
/** A name that a step can use, and where it stands. at is the data-at of its element. A place on a page has that page. */
export type Place = {name: string; at: string; page?: Page};
export type Tab = {name: string; Home: FC<{go: Go}>; Page: FC<{go: Go; page: Page}>; places: () => Promise<Place[]>; /** Takes an old search away, because it can hide the place of "Show me". */ clear?: () => boolean};

const COLOURS: Record<string, string> = {0: '#a9a9b3', 1: '#ff6b6b', 2: '#33ff33', 3: '#8f8fff', 4: '#ffff00', 5: '#dd66ff', 6: '#00ffff', 7: '#e6e6e6', 8: '#a9a9b3', 9: '#a9a9b3'};
/** Some of PoB's colours are too dark to read at this size, so they get white until their contrast on a card is 5.4. */
const light = new Map<string, string>();
function readable(hex: string) {
  if (light.has(hex)) return light.get(hex)!;
  let c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const lum = () => c.map(v => { const x = v / 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
  while ((lum() + .05) / .0594 < 5.4) c = c.map(v => Math.min(255, Math.ceil(v + (255 - v) * .08)));
  const out = `rgb(${c.join(' ')})`; light.set(hex, out); return out;
}
const CODE = /(\^x[0-9A-Fa-f]{6}|\^\d)/;
export const bare = (s?: string | null) => String(s ?? '').replace(/\^x[0-9A-Fa-f]{6}|\^\d/g, '');
/** A text of PoB in its colours. */
export function Col({t}: {t?: string | null}) {
  let c = ''; const out: ReactNode[] = [];
  String(t ?? '').split(CODE).forEach((p, i) => { if (/^\^x.{6}$/.test(p)) c = readable('#' + p.slice(2)); else if (/^\^\d$/.test(p)) c = COLOURS[p[1]]; else if (p) out.push(c ? <span key={i} style={{color: c}}>{p}</span> : <Fragment key={i}>{p}</Fragment>); });
  return <>{out}</>;
}
/** The number stands out, and what PoB writes behind it (the part over the cap, a unit) stands back. */
export const Val = ({t}: {t?: string}) => { const m = /^(.*?\d%?) (\([^)]*\)|DPS)$/.exec(bare(t)); return m ? <>{m[1]} <em>{m[2]}</em></> : <Col t={t} />; };

export const Area = ({children}: {children: ReactNode}) => <h3 className="p-area">{children}</h3>;
export const Tiles = ({children}: {children: ReactNode}) => <div className="p-tiles">{children}</div>;
export const Lead = ({children}: {children: ReactNode}) => <p className="p-lead">{children}</p>;
export const Pane = ({children, wide}: {children: ReactNode; wide?: boolean}) => <div className={wide ? 'p-pane p-wide' : 'p-pane'}>{children}</div>;
/** A tile opens a page. value is large, quiet makes it small and grey, and note stands under it. */
export function Tile({name, value, note, at, quiet, dashed, tone, onClick}: {name: string; value?: ReactNode; note?: string; at?: string; quiet?: boolean; dashed?: boolean; tone?: string; onClick?: () => void}) {
  const long = typeof value === 'string' && value.length > 13, inner = <><span>{name}</span><b className={[quiet && 'none', long && 'long', tone].filter(Boolean).join(' ')}>{value}</b>{note && <small>{note}</small>}</>;
  return onClick ? <button type="button" className={dashed ? 'p-tile dashed' : 'p-tile'} data-at={at} onClick={onClick}>{inner}</button> : <div className="p-tile" data-at={at}>{inner}</div>;
}
const Arrow = () => <i className="p-arrow" aria-hidden="true">›</i>;
/** One line: a name and its value. With onClick it opens something, and shows an arrow. */
export function Line({name, value, at, onClick}: {name: ReactNode; value?: string; at?: string; onClick?: () => void}) {
  const tall = bare(value).length > 34, inner = <><span>{name}</span><b><Val t={value} /></b></>, cls = tall ? 'p-line tall' : 'p-line';
  return onClick ? <button type="button" className={cls} data-at={at} onClick={onClick}>{inner}{!tall && <Arrow />}</button> : <div className={cls} data-at={at}>{inner}</div>;
}
export const Search = ({value, onChange, hint, label}: {value: string; onChange: (t: string) => void; hint: string; label: string}) => <div className="p-find"><input type="search" placeholder={hint} aria-label={label} value={value} autoComplete="off" onChange={e => onChange(e.target.value)} /></div>;
export const Tick = ({on, label, onClick}: {on: boolean; label: string; onClick: () => void}) => <button type="button" className="p-tick" role="checkbox" aria-checked={on} aria-label={label} onClick={onClick} />;
/** keys: PoB's own names for the choices, for the tests. */
export const Choose = ({label, at, list, keys, onChange}: {label: string; at: number; list: string[]; keys?: string[]; onChange: (i: number) => void}) => <select aria-label={label} value={at} onChange={e => onChange(Number(e.target.value))}>{list.map((l, i) => <option key={i} value={i} data-key={keys?.[i]}>{l}</option>)}</select>;
/** A number that he types. It goes to PoB when he leaves the box, presses Enter, or stops typing. */
export function NumberBox({label, value, hold, onChange}: {label: string; value?: number; hold?: number; onChange: (n: number | null) => unknown}) {
  const [typed, setTyped] = useState<string | null>(null), t = useRef(0), sent = useRef<string | null>(null), now = value === undefined || value === null ? '' : String(value), live = useRef(now), el = useRef<HTMLInputElement>(null); live.current = now;
  // PoB can cut or refuse a number, and then the box must show the one that PoB uses.
  const settle = (s: string) => setTimeout(() => { if (sent.current === s && (el.current !== document.activeElement || Number(s) !== Number(live.current))) { sent.current = null; setTyped(null); } }, 500);
  const done = (s: string | null) => { clearTimeout(t.current); if (s === null || s === sent.current) return; sent.current = s; if (s !== now && (s.trim() === '' || !Number.isNaN(Number(s)))) void Promise.resolve(onChange(s.trim() === '' ? null : Number(s))).finally(() => settle(s)); };
  // A button takes no focus on an iPhone, so the box can go away while a number still waits.
  const last = useRef(() => {}); last.current = () => done(typed); useEffect(() => () => last.current(), []);
  useEffect(() => { setTyped(null); sent.current = null; }, [now]);
  // An empty box waits until he leaves it: he can still be typing.
  return <input ref={el} type="number" step="any" aria-label={label} value={typed ?? now} placeholder={String(hold ?? '')} onChange={e => { const s = e.target.value; setTyped(s); sent.current = null; clearTimeout(t.current); if (s.trim() && !e.target.validity.badInput) t.current = window.setTimeout(() => done(s), 900); }} onBlur={() => done(typed)} onKeyDown={e => { if (e.key === 'Enter') { done(typed); e.currentTarget.blur(); } }} />;
}
/** What stands on the page while PoB answers, or when it cannot. */
export const Wait = ({error}: {error?: string}) => error ? <p className="p-bad">PoB said: {error.slice(0, 300)}</p> : <p className="p-lead" role="status">Path of Building works…</p>;
/** Makes a change. PoB's own words come up when it refuses. */
export const change = (go: Go, name: string, ...args: unknown[]) => act(name, ...args).catch(e => go.toast('PoB said: ' + String(e.message).slice(0, 140)));
export const read = (go: Go, name: string, args: unknown[], more: Omit<Over, 'lines'> = {}) => ask<string[]>(name, ...args).then(lines => lines.length ? go.over({lines, ...more}) : go.toast('PoB has no text for this.'), e => go.toast('PoB said: ' + String(e.message).slice(0, 140)));

/* Where a number comes from: PoB's sum, line by line, then one card for each source with PoB's own total. */
type Cell = [string, [number, number, string]?];
type Part = {type: 'text'; lines: string[]} | {type: 'table'; label?: string; footer?: string; cols: [string, string][]; rows: Cell[][]; totals: Record<string, string>};
const SUM = /^([+*/=]|x(?= ))?\s*(.*\S)\s+\(((?:[^()]|\([^()]*\))+)\)$/, SIGN: Record<string, string> = {x: '×', '*': '×', '/': '÷'};
const Sum = ({op, n, say}: {op?: string; n: string; say?: string}) => <div className={op === '=' ? 'end' : ''}><i>{op ? SIGN[op] ?? op : ''}</i><b>{n.replace(/ x /g, ' × ')}</b><span>{say}</span></div>;
function SumLine({l}: {l: string}) {
  const t = bare(l).trim(); let m: RegExpExecArray | null;
  if (!t) return null;
  if (/^[A-Za-z].*:$/.test(t)) return <div className="cap">{t.slice(0, -1)}</div>;
  if (/^[A-Za-wyz]/.test(t) && (m = /^([^:]+): (.+)$/.exec(t))) return m[2].length < 22 ? <div className="kv"><span>{m[1]}</span><b>{m[2]}</b></div> : <div className="text">{t}</div>;
  if ((m = SUM.exec(t)) && /\d/.test(m[2])) return <Sum op={m[1]} n={m[2]} say={m[3]} />;
  if ((m = /^([+*/=]|x(?= ))\s*(.+)$/.exec(t))) { const w = /^([^a-z]*\d[\d.,%]*(?: to [\d.,]+)?m?s?)\s*(.*)$/.exec(m[2]) ?? ['', m[2], '']; return <Sum op={m[1]} n={w[1]} say={w[2]} />; }
  return /^[\d(]/.test(t) ? <Sum n={t} /> : <div className="text">{t}</div>;
}
function Sources({p, first, open}: {p: Extract<Part, {type: 'table'}>; first: boolean; open: (at: [number, number, string], name: string) => void}) {
  const at = (k: string) => p.cols.findIndex(c => c[1] === k), get = (r: Cell[], k: string) => (at(k) < 0 ? undefined : r[at(k)]), label = bare(p.label);
  const foot = p.footer && <p className="p-foot">{p.footer.split('\n').map((l, i) => <Fragment key={i}>{i > 0 && <br />}<Col t={l} /></Fragment>)}</p>;
  const cell = (z: Cell) => z[1] ? <button type="button" className="p-box link" onClick={() => open(z[1]!, bare(z[0]))}><Col t={z[0]} /></button> : <Col t={z[0]} />;
  if (at('displayValue') < 0) return <><Area>{label || (first ? 'How it adds up' : 'More detail')}</Area>
    {p.rows.length === 1 && p.cols.length > 3 ? <Pane><div className="p-sum">{p.cols.map((c, j) => <div className="kv" key={j}><span>{c[0]}</span><b>{cell(p.rows[0][j])}</b></div>)}</div></Pane>
      : <Pane wide><table><thead><tr>{p.cols.map((c, j) => <th scope="col" key={j}>{c[0]}</th>)}</tr></thead><tbody>{p.rows.map((r, i) => <tr key={i}>{r.map((z, j) => <td key={j}>{cell(z)}</td>)}</tr>)}</tbody></table></Pane>}{foot}</>;
  const names = new Set(p.rows.map(r => bare(get(r, 'name')?.[0]))), by = new Map<string, Cell[][]>();
  for (const r of p.rows) { const k = bare(get(r, 'source')?.[0]) || 'Other'; by.set(k, [...(by.get(k) ?? []), r]); }
  return <><Area>{label && label !== 'Player modifiers' ? label : 'Where it comes from'}</Area>{[...by].map(([k, rows]) => <Pane key={k}>
    <div className="p-from">{k}{p.totals[k] && <span>{p.totals[k]}</span>}</div>
    {rows.map((r, i) => {
      const v = bare(get(r, 'displayValue')?.[0]), m = /^((?:Override: )?[+−-]?[\d.,]+%?)\s*(.*)$/.exec(v) ?? ['', v, ''], who = get(r, 'sourceName'), stat = bare(get(r, 'name')?.[0]), only = bare(get(r, 'flags')?.[0]), tags = bare(get(r, 'tags')?.[0]);
      const sub = [names.size > 1 && bare(who?.[0]) ? stat : '', only ? 'Only for ' + only : '', tags].filter(Boolean);
      const inner = <><span><b>{m[1]}</b>{m[2] && <small>{m[2]}</small>}</span><span><strong>{bare(who?.[0]) ? <Col t={who![0]} /> : stat || k}</strong>{sub.map((x, j) => <small key={j}>{x}</small>)}</span></>;
      return who?.[1] ? <button type="button" className="p-src" data-at={`src:${bare(who[0])}`} key={i} onClick={() => open(who[1]!, bare(who[0]))}>{inner}<Arrow /></button> : <div className="p-src" key={i}>{inner}</div>;
    })}</Pane>)}{foot}</>;
}
/** The page of one number. Side bar and Calcs both use it. The tab looks up the value again after each change, because the page can stay open. */
export function NumberPage({go, page, old}: {go: Go; page: Page; old?: boolean}) {
  const {data, error} = useAsk<Part[]>('why', page.where), {busy} = useEngine(), v = bare(page.value);
  return <><div className="p-hero"><b className={v.length > 11 ? 'long' : ''}><Val t={v} /></b><button type="button" className="p-go" disabled={busy || old} onClick={() => go.use(page.title, v)}>Use in answer</button></div>
    {!data ? <Wait error={error} /> : !data.length ? <Lead>Nothing in this build changes this number yet, so PoB has no list for it.</Lead>
      : data.map((p, i) => p.type === 'text' ? <Fragment key={i}>{i === 0 && <Area>How it adds up</Area>}<Pane><div className="p-sum">{p.lines.map((l, j) => <SumLine key={j} l={l} />)}</div></Pane></Fragment>
        : <Sources key={i} p={p} first={i === 0} open={at => void read(go, 'source', [page.where, ...at])} />)}</>;
}

/** The tile over the page. A tap beside it, the cross or Escape closes it. */
export function OverTile({o, shut}: {o: Over; shut: () => void}) {
  const x = useRef<HTMLButtonElement>(null), from = useRef(document.activeElement as HTMLElement | null);
  useEffect(() => { x.current?.focus({preventScroll: true}); const f = from.current; return () => { if (f?.isConnected) f.focus({preventScroll: true}); }; }, []);
  // PoB's hints for a mouse and a keyboard say nothing on a phone.
  const parts: string[][] = [[]], CHANGE = /^(\^\d)?(Equipping|Removing|Deactivating|Activating|Effective|Toggling|Selecting)/;
  for (const l of o.lines) if (l === '-') parts.push([]); else if (!/^\^x80A080Tip:/.test(l)) { if (CHANGE.test(l) && parts.at(-1)!.length) parts.push([]); parts.at(-1)!.push(l); }
  let head: string[]; if (o.title) head = [o.title]; else head = parts[0].length <= 2 ? parts.shift()! : [parts[0].shift()!];
  const c = /^\^x([0-9A-Fa-f]{6})/.exec(head[0] ?? '');
  return <div className="p-over" role="dialog" aria-modal="true" aria-label={bare(head[0])} onClick={e => { if (e.target === e.currentTarget) shut(); }}><div style={c ? {'--c': readable('#' + c[1])} as React.CSSProperties : undefined}>
    <header><div>{bare(head[0])}{head[1] && <small>{bare(head[1])}</small>}</div><button type="button" ref={x} aria-label="Close" onClick={shut}>✕</button></header>
    <section>{parts.filter(b => b.some(l => bare(l).trim())).map((b, i) => <div key={i}>{b.map((l, j) => !j && b.length > 1 && CHANGE.test(l) ? <h4 key={j}>{bare(l)}</h4> : <p key={j}><Col t={l} /></p>)}</div>)}</section>
    {o.foot && <footer>{[o.foot].flat().map(f => <button type="button" key={f.label} data-at={f.at} className={f.out ? 'out' : undefined} onClick={() => { shut(); f.go(); }}>{f.label}</button>)}</footer>}
  </div></div>;
}
