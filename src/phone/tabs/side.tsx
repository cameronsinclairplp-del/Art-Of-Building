// The side bar: one card for each block of PoB's rows. A number with an arrow opens where it comes from.
import {ask, useEngine, type Side} from '../engine';
import {bare, Col, Lead, Line, NumberPage, Pane, type Tab} from '../parts';

const clean = (s?: string) => bare(s).replace(/:$/, '').trim();
type Row = Side['rows'][number];
/** The rows move when PoB shows more of them, so a page knows its row by the name. nth is for a name that stands twice. */
const same = (rows: Row[], name?: string) => rows.filter(r => r[2] && clean(r[0]) === name);
const page = (rows: Row[], r: Row) => ({id: `side ${clean(r[0])} ${same(rows, clean(r[0])).indexOf(r)}`, title: clean(r[0])});
export const side: Tab = {
  name: 'Side bar',
  Home: ({go}) => {
    const s = useEngine().side; if (!s) return null;
    const blocks: Side['rows'][] = [[]]; for (const r of s.rows) if (r.length) blocks.at(-1)!.push(r); else blocks.push([]);
    return <><Lead>{s.class}, level {s.level}. Main skill: {s.skill}. Tap a number to see where it comes from.</Lead>
      {blocks.filter(b => b.length).map((b, i) => <Pane key={i}>{b.map((r, j) => <Line key={j} name={<Col t={r[0]?.replace(/:$/, '')} />} value={r[1]} at={`side:${clean(r[0])}`} onClick={r[2] ? () => go.open(page(s.rows, r)) : undefined} />)}</Pane>)}</>;
  },
  Page: ({go, page: p}) => {
    const rows = useEngine().side?.rows ?? [], r = same(rows, p.title)[Number(p.id.split(' ').at(-1))];
    return r ? <NumberPage go={go} page={{...p, value: bare(r[1]), where: ['side', r[2]]}} /> : <Lead>PoB does not show this number for the build as it is now.</Lead>;
  },
  places: async () => (await ask<Side>('side')).rows.filter(r => r[1]).map(r => ({name: clean(r[0]), at: `side:${clean(r[0])}`})),
};
