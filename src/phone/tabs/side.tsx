// The side bar: the top bar of PoB, the boxes of the main skill, one card for each block of PoB's rows, and its warnings. A number with an arrow opens where it comes from.
import {ask, useEngine, type Box, type Side} from '../engine';
import {Area, bare, change, Choose, Col, Lead, Line, NumberBox, NumberPage, Pane, Tick, type Go, type Tab} from '../parts';

/** PoB's boxes for the skill. The side bar and Calcs both have them. call is the function of the bridge that changes a box. */
export const Boxes = ({go, boxes, call, at}: {go: Go; boxes: Box[]; call: string; at: (b: Box) => string}) => <>{boxes.map(b => {
  const set = (v: unknown) => change(go, call, b.name, v);
  return <label key={b.name} data-at={at(b)}>{b.label}{b.type === 'list' ? b.on ? <Choose label={b.label} list={b.list} keys={b.keys} at={b.at - 1} onChange={i => set(i + 1)} /> : <strong>{b.list[b.at - 1]}</strong> : b.type === 'number' ? <NumberBox label={b.label} value={b.value} onChange={set} /> : <Tick label={b.label} on={b.value} onClick={() => set(!b.value)} />}</label>;
})}</>;

const useBar = () => useEngine().side, clean = (s?: string) => bare(s).replace(/:$/, '').trim();
/** name says whose number it is, because her rows and the rows of her minion can have the same label. */
type Row = {label: string; name: string; text?: string; opens: number | false; mine: boolean};
type Block = {head?: string; rows: Row[]};
function blocksOf(bar: Side) {
  const out: Block[] = [{rows: []}]; let head = '';
  for (const [label, text, opens, of] of bar.rows) {
    if (!label) out.push({rows: []});
    else if (!text && /:$/.test(bare(label))) out.push({head: head = clean(label), rows: []}); // "Minion:", "Player:"
    else out.at(-1)!.rows.push({label: label.replace(/:$/, ''), name: of === 'minion' ? `${head}: ${clean(label)}` : clean(label), text, opens: opens || false, mine: of !== 'minion'});
  }
  return out.filter(b => b.head || b.rows.length);
}
const rowsOf = (bar: Side) => blocksOf(bar).flatMap(b => b.rows);
/** The rows move when PoB shows more of them, so a page knows its row by the name. nth is for a name that stands twice. */
const same = (rows: Row[], name: string) => rows.filter(r => r.opens && r.name === name);
const page = (rows: Row[], r: Row) => ({id: `side ${r.name} ${same(rows, r.name).indexOf(r)}`, title: r.name});
/** The words of a step for a box of the top bar, where PoB writes no name. */
const TOP: [string, string][] = [['level box', 'level'], ['character level', 'level'], ['as the level', 'level'], ['the class', 'class'], ['ascendancy class', 'ascendancy'], ['points at the top of PoB', 'points']];

export const side: Tab = {
  name: 'Side bar',
  Home: ({go}) => {
    const s = useBar(); if (!s) return null;
    const rows = rowsOf(s);
    return <><Pane><div className="p-opt" data-at="level"><span>Level</span><NumberBox label="Level" value={s.level} onChange={n => n === null ? undefined : change(go, 'level', n)} /></div>
        <Line name="Class" value={s.class} at="class" /><Line name={s.second ? 'Ascendancy' : 'Ascendancy class'} value={[s.ascendancy, s.second].filter(Boolean).join(', ')} at="ascendancy" /><Line name="Points used" value={s.points.replace(/(\d)\s+(\d)/, '$1, $2')} at="points" /></Pane>
      <div className="p-picks"><div style={{paddingTop: 12}}><Boxes go={go} boxes={s.main} call="main" at={b => `main:${b.name}`} /></div></div>
      {blocksOf(s).map((b, i) => <div key={i}>{b.head && <div data-at={`side:${b.head}`}><Area>{b.head}</Area></div>}{b.rows.length > 0 && <Pane>{b.rows.map((r, j) => <Line key={j} name={<Col t={r.label} />} value={r.text} at={`side:${r.name}`} onClick={r.opens ? () => go.open(page(rows, r)) : undefined} />)}</Pane>}</div>)}
      {s.warnings.length > 0 && <div data-at="warnings"><Area>{s.warnings.length} Warnings</Area><Pane>{s.warnings.map(w => <Line key={w} name={<Col t={w} />} />)}</Pane></div>}</>;
  },
  Page: ({go, page: p}) => {
    const s = useBar(), r = s && same(rowsOf(s), p.title)[Number(p.id.split(' ').at(-1))];
    return r ? <NumberPage go={go} page={{...p, value: bare(r.text), where: ['side', r.opens]}} /> : <Lead>PoB does not show this number for the build as it is now.</Lead>;
  },
  places: async () => {
    const s = await ask<Side>('side'), rows = rowsOf(s).filter(r => r.text), at = (r: Row, name: string) => ({name, at: `side:${r.name}`});
    // Her own row comes before the row of the minion with the same label. "Hit DPS under Minion" is how a step names the other one.
    const heads = [...new Set(rows.filter(r => !r.mine).map(r => r.name.split(':')[0]))];
    return [...heads.map(h => ({name: h, at: `side:${h}`})), ...s.main.map(b => ({name: b.label, at: `main:${b.name}`})), ...rows.filter(r => r.mine).map(r => at(r, r.name)), ...rows.filter(r => !r.mine).flatMap(r => { const l = clean(r.label); return [at(r, `${l} under ${r.name.split(':')[0]}`), at(r, l)]; }),
      ...TOP.map(([name, a]) => ({name, at: a})), ...(s.warnings.length ? ['Warnings', 'Warning'].map(name => ({name, at: 'warnings'})) : [])];
  },
};
