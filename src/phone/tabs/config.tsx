// The Configuration tab: a tile for each of PoB's sections, then a page of its settings.
import {useState} from 'react';
import {ask, useAsk} from '../engine';
import {Area, change, Choose, Col, NumberBox, Pane, Search, Tick, Tile, Tiles, Wait, type Go, type Page, type Tab} from '../parts';

type Option = {type: 'check' | 'number' | 'list' | 'mods'; label: string; var: string; value?: unknown; hold?: number; tip?: string; list?: {v: unknown; t: string}[]; at: number; text?: string};
type Section = {name: string; list: Option[]};
const page = (s: Section): Page => ({id: s.name, title: s.name}), atOf = (o: Option) => (o.type === 'mods' ? `mods:${o.at}` : `set:${o.var}`);

function Setting({o, go}: {o: Option; go: Go}) {
  if (o.type === 'mods') return <div className="p-opt" data-at={atOf(o)}><div>{o.text ? o.text.split('\n').map((t, i) => <div key={i}><Col t={t} /></div>) : 'Empty'}</div><Tick on={Boolean(o.value)} label={o.label || 'Custom Modifiers'} onClick={() => void change(go, 'mods', o.at, !o.value)} /></div>;
  const set = (v: unknown) => void change(go, 'set', o.var, v);
  return <div className="p-opt" data-at={atOf(o)}>{o.tip ? <button type="button" className="p-help" onClick={() => go.over({lines: o.tip!.split('\n'), title: o.label})}>{o.label}<i aria-hidden="true">?</i></button> : <span>{o.label}</span>}
    {o.type === 'check' ? <Tick on={Boolean(o.value)} label={o.label} onClick={() => set(!o.value)} />
      : o.type === 'list' ? <Choose label={o.label} list={o.list!.map(l => l.t)} keys={o.list!.map(l => String(l.v))} at={o.list!.findIndex(l => l.v === o.value)} onChange={i => set(o.list![i].v)} />
      : <NumberBox label={o.label} value={o.value as number | undefined} hold={o.hold} onChange={set} />}</div>;
}
let words = '';
export const config: Tab = {
  name: 'Config',
  Home: ({go}) => {
    const {data, error} = useAsk<Section[]>('config'), [q, setQ] = useState(words); if (!data) return <Wait error={error} />;
    const all = data.filter(s => s.list.length), ws = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const found = ws.length ? all.map(s => [s, s.list.filter(o => { const t = `${s.name} ${o.label} ${o.text ?? ''}`.toLowerCase(); return ws.every(w => t.includes(w)); })] as const).filter(([, l]) => l.length) : [];
    return <><Search value={q} onChange={t => { words = t; setQ(t); }} hint="Search, such as shock or boss" label="Search the settings" />
      {ws.length ? found.length ? found.map(([s, l]) => <div key={s.name}><Area>{s.name}</Area><Pane>{l.map(o => <Setting key={atOf(o)} o={o} go={go} />)}</Pane></div>) : <p className="p-lead">PoB shows no setting with that name for this build.</p>
        : <Tiles>{all.map(s => {
          const mods = s.list.filter(o => o.type === 'mods'), used = mods.some(o => o.value && o.text), on = s.list.filter(o => o.type === 'check' && o.value).length, n = s.list.length;
          return <Tile key={s.name} name={s.name} at={`cfg:${s.name}`} quiet={mods.length ? !used : !on} value={mods.length ? used ? 'In use' : 'Not in use' : on ? `${on} ticked` : `${n} setting${n === 1 ? '' : 's'}`} onClick={() => go.open(page(s))} />;
        })}</Tiles>}</>;
  },
  Page: ({go, page: p}) => {
    const {data, error} = useAsk<Section[]>('config'), s = data?.find(x => x.name === p.id);
    return !data ? <Wait error={error} /> : <Pane>{s?.list.map(o => <Setting key={atOf(o)} o={o} go={go} />)}</Pane>;
  },
  places: async () => (await ask<Section[]>('config')).filter(s => s.list.length).flatMap(s => [{name: s.name, at: `cfg:${s.name}`}, ...s.list.map(o => ({name: o.type === 'mods' ? s.name : o.label, at: atOf(o), page: page(s)}))]),
};
