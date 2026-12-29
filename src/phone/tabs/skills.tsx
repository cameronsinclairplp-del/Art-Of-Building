// The Skills tab: a tile for each group of linked gems, then a page of its gems.
import {ask, useAsk} from '../engine';
import {change, Lead, Pane, read, Tick, Tile, Tiles, Wait, type Page, type Tab} from '../parts';

type Gem = {name: string; level: number; quality: number; on: boolean; support: boolean};
type Skills = {main: number; groups: {label: string; slot?: string; on: boolean; gems: Gem[]}[]};
const name = (g: Skills['groups'][number]) => g.slot || 'Not in an item', page = (g: Skills['groups'][number], i: number): Page => ({id: String(i), title: name(g)});
export const skills: Tab = {
  name: 'Skills',
  Home: ({go}) => {
    const {data, error} = useAsk<Skills>('skills'); if (!data) return <Wait error={error} />;
    return <><Lead>A tile is one group of linked gems. Tap it to see its gems.</Lead><Tiles>{data.groups.map((g, i) => <Tile key={i} name={name(g)} at={`grp:${i}`} value={g.label || 'Empty'} note={`${g.gems.length} gem${g.gems.length === 1 ? '' : 's'}${i + 1 === data.main ? ', main skill' : ''}`} onClick={() => go.open(page(g, i))} />)}</Tiles></>;
  },
  Page: ({go, page: p}) => {
    const {data, error} = useAsk<Skills>('skills'), i = Number(p.id), g = data?.groups[i]; if (!g) return <Wait error={error} />;
    return <><Lead>Tap a gem to read it. Its tick switches it on or off.</Lead><Pane>{g.gems.map((m, k) => <div className={m.on ? 'p-gem' : 'p-gem off'} key={k} data-at={`gem:${i},${k}`}>
      <Tick on={m.on} label={`Use ${m.name}`} onClick={() => void change(go, 'gem', i + 1, k + 1, 'enabled', !m.on)} />
      <button type="button" className={m.support ? 'p-name sup' : 'p-name'} onClick={() => void read(go, 'gemText', [i + 1, k + 1])}><span>{m.name}<small>{m.support ? 'Support, level' : 'Level'} {m.level}, quality {m.quality}</small></span><i className="p-arrow" aria-hidden="true">›</i></button></div>)}</Pane></>;
  },
  places: async () => (await ask<Skills>('skills')).groups.flatMap((g, i) => [...g.gems.map((m, k) => ({name: m.name, at: `gem:${i},${k}`, page: page(g, i)})), {name: g.label, at: `grp:${i}`}, {name: name(g), at: `grp:${i}`}]),
};
