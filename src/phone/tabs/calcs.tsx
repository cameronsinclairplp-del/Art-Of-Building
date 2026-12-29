// The Calcs tab, with three levels: tiles for PoB's sections, one section as lines, and one number. Sections at zero stand last.
import {useState} from 'react';
import {ask, useAsk} from '../engine';
import {Area, bare, change, Choose, Col, Line, NumberPage, Pane, Search, Tile, Tiles, Val, Wait, type Go, type Page, type Tab} from '../parts';

type Cell = {t: string; why?: unknown[]};
type Row = {label: string; cells: Cell[]};
type Sub = {label: string; extra?: string; rows: Row[]};
type Section = {id: string; group: number; colour: string; subs: Sub[]};
type Calcs = {sections: Section[]; pick: {name: string; label: string; at: number; list: string[]}[]};

const key = (s: Section, u: Sub) => `${s.id}/${u.label}`, filled = (u: Sub) => u.rows.filter(r => r.label && r.cells.some(c => c.t)), head = (t: string) => bare(t).replace(/:$/, '');
const secPage = (s: Section, u: Sub): Page => ({id: key(s, u), title: u.label});
/* PoB groups its sections by place and colour. These four names stand for those groups. */
const AREAS = ['Damage', 'Defence', 'Attributes, life and mana', 'Active now'];
const area = (s: Section) => s.id === 'SkillSelect' ? AREAS[3] : /E07030/i.test(s.colour) ? AREAS[0] : s.group === 2 ? AREAS[2] : AREAS[1];
const atZero = (u: Sub) => { const x = bare(u.extra); return Boolean(x) && !/[1-9]/.test(x); };
const why = (go: Go, title: string, c: Cell) => () => go.open({id: `why ${JSON.stringify(c.why)}`, title, value: bare(c.t), where: c.why});
const Lines = ({rows, go}: {rows: Row[]; go: Go}) => <Pane>{rows.map((r, i) => { const c = r.cells.find(x => x.t) ?? r.cells[0]; return <Line key={i} name={r.label} value={c.t} at={`row:${r.label}`} onClick={c.why ? why(go, r.label, c) : undefined} />; })}</Pane>;

const kinds = new Map<string, number>(); // the damage type that he chose in each section
/** A block with one column for each damage type: chips on a phone, a table where 620 pixels are free. */
function Kinds({id, heads, rows, go}: {id: string; heads: string[]; rows: Row[]; go: Go}) {
  const has = (i: number) => rows.some(r => r.cells[i]?.t), [chosen, choose] = useState(kinds.get(id) ?? -1), i = chosen >= 0 && has(chosen) ? chosen : heads.findIndex((_, j) => has(j));
  const many = rows.filter(r => r.cells.length > 1), one = rows.filter(r => r.cells.length === 1);
  return <><div className="p-slim"><div className="p-kinds" role="group" aria-label="Type">{heads.map((h, j) => has(j) && <button type="button" key={j} aria-pressed={j === i} onClick={() => { kinds.set(id, j); choose(j); }}><Col t={h.replace(/:$/, '')} /></button>)}</div>
      <Pane>{many.filter(r => r.cells[i]?.t).map((r, j) => <Line key={j} name={r.label} value={r.cells[i].t} at={`row:${r.label}`} onClick={r.cells[i].why ? why(go, `${r.label}, ${head(heads[i])}`, r.cells[i]) : undefined} />)}</Pane></div>
    <div className="p-full"><Pane wide><table><thead><tr><th />{heads.map((h, j) => <th scope="col" key={j}><Col t={h.replace(/:$/, '')} /></th>)}</tr></thead>
      <tbody>{many.map((r, k) => <tr key={k} data-at={`row:${r.label}`}><th scope="row">{r.label}</th>{heads.map((h, j) => { const c = r.cells[j]; return <td key={j}>{c?.t && (c.why ? <button type="button" className="p-box" onClick={why(go, `${r.label}, ${head(h)}`, c)}><Col t={c.t} /></button> : <Col t={c.t} />)}</td>; })}</tr>)}</tbody></table></Pane></div>
    {one.length > 0 && <Lines rows={one} go={go} />}</>;
}
function blocks(u: Sub) {
  const out: {heads?: string[]; rows: Row[]}[] = [];
  for (const r of u.rows) {
    if (!r.label && r.cells.length > 1) out.push({heads: r.cells.map(c => c.t), rows: []});
    else if (r.cells.some(c => c.t)) { const b = out.at(-1); if (!b || (b.heads && r.cells.length < 2 && !b.rows.length)) out.push({rows: [r]}); else b.rows.push(r); }
  }
  return out.filter(b => b.rows.length);
}
function SectionPage({go, page}: {go: Go; page: Page}) {
  const {data, error} = useAsk<Calcs>('calcs'); if (!data) return <Wait error={error} />;
  const u = data.sections.flatMap(s => s.subs.map(x => [key(s, x), x] as const)).find(([k]) => k === page.id)?.[1];
  if (!u) return <p className="p-lead">PoB does not show this section for this skill.</p>;
  return <>{bare(u.extra) && <div className="p-hero sec"><b><Val t={u.extra} /></b></div>}{blocks(u).map((b, n) => b.heads ? <Kinds key={n} id={`${page.id}#${n}`} heads={b.heads} rows={b.rows} go={go} /> : <Lines key={n} rows={b.rows} go={go} />)}</>;
}

function CellPage({go, page}: {go: Go; page: Page}) {
  const {data, old} = useAsk<Calcs>('calcs'), id = JSON.stringify(page.where), c = data?.sections.flatMap(s => s.subs.flatMap(u => u.rows.flatMap(r => r.cells))).find(x => x.why && JSON.stringify(x.why) === id);
  return data && !c ? <p className="p-lead">PoB does not show this number for the build as it is now.</p> : <NumberPage go={go} page={c ? {...page, value: bare(c.t)} : page} old={old} />;
}

/* PoB shortens some words, so that the search must know both forms. */
const full = (t: string) => t.toLowerCase().replace(/\beff\./g, 'eff. efficiency').replace(/\bch\./g, 'ch. chance').replace(/\binc\./g, 'inc. increased').replace(/\bavoid\b/g, 'avoid avoidance ailment ailments').replace(/\bdmg\./g, 'dmg. damage');
let words = ''; // the search stays when he comes back from a page
export const calcs: Tab = {
  name: 'Calcs',
  Home: ({go}) => {
    const {data, error} = useAsk<Calcs>('calcs'), [q, setQ] = useState(words); if (!data) return <Wait error={error} />;
    const all = data.sections.flatMap(s => s.subs.filter(u => filled(u).length).map(u => [s, u] as const)), ws = q.trim().toLowerCase().split(/\s+/).filter(Boolean), hit = (t: string) => { const x = full(t); return ws.every(w => x.includes(w)); };
    const tile = ([s, u]: readonly [Section, Sub]) => { const x = bare(u.extra), n = filled(u).reduce((a, r) => a + r.cells.filter(c => c.t).length, 0); return <Tile key={key(s, u)} name={u.label} at={`sec:${key(s, u)}`} quiet={!x} value={x ? x.length > 13 ? x.replace(/\//g, '/\u200b') : <Col t={u.extra} /> : n === 1 ? '1 entry' : `${n} entries`} onClick={() => go.open(secPage(s, u))} />; };
    const now = (n: string) => { const p = data.pick.find(x => x.name === n); return p?.list[p.at - 1]; }, off = all.filter(([, u]) => atZero(u));
    const found = ws.length ? all.map(([s, u]) => { const whole = hit(u.label), rows = filled(u).filter(r => whole || hit(`${u.label} ${r.label}`)); return rows.length ? <div key={key(s, u)}><Area>{u.label}</Area><Pane>{rows.map((r, i) => r.cells.length === 1 ? <Line key={i} name={r.label} value={r.cells[0].t} onClick={r.cells[0].why ? why(go, r.label, r.cells[0]) : undefined} /> : <Line key={i} name={r.label} value="By type" onClick={() => go.open(secPage(s, u))} />)}</Pane></div> : null; }).filter(Boolean) : [];
    return <><Search value={q} onChange={t => { words = t; setQ(t); }} hint="Search, such as crit or reservation" label="Search the calculations" />
      <details className="p-picks" data-at="picks"><summary>Skill<span>{[now('mainSkill'), now('mode')].filter(Boolean).join(', ')}</span></summary><div>{data.pick.map(p => <label key={p.name} data-at={`pick:${p.label}`}>{p.label}<Choose label={p.label} list={p.list} at={p.at - 1} onChange={i => void change(go, 'pick', p.name, i + 1)} /></label>)}</div></details>
      {ws.length ? found.length ? found : <p className="p-lead">Nothing in Calcs has that name for this skill.</p>
        : <>{AREAS.map(a => { const l = all.filter(([s, u]) => !atZero(u) && area(s) === a); return l.length > 0 && <div key={a}><Area>{a}</Area><Tiles>{l.map(tile)}</Tiles></div>; })}{off.length > 0 && <><Area>At zero in this build</Area><Tiles>{off.map(tile)}</Tiles></>}</>}</>;
  },
  Page: p => p.page.where ? <CellPage {...p} /> : <SectionPage {...p} />,
  places: async () => {
    const d = await ask<Calcs>('calcs'), all = d.sections.flatMap(s => s.subs.map(u => [s, u] as const));
    return [...all.map(([s, u]) => ({name: u.label, at: `sec:${key(s, u)}`})), ...d.pick.map(p => ({name: p.label, at: `pick:${p.label}`})), ...all.flatMap(([s, u]) => filled(u).map(r => ({name: r.label, at: `row:${r.label}`, page: secPage(s, u)})))];
  },
};
