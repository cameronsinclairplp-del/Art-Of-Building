// The Items tab: a tile for each slot. The item opens over the page, with "Take off" at its foot.
import {useState} from 'react';
import {ask, useAsk, useEngine} from '../engine';
import {Area, change, Lead, read, Tile, Tiles, Wait, type Tab} from '../parts';

type Slot = {slot: string; id: number; list: {id: number; name: string; rarity?: string}[]};
let off: {build: string | null; was: Record<string, number>} = {build: null, was: {}}; // what he took off, so that one tap puts it back
export const items: Tab = {
  name: 'Items',
  Home: ({go}) => {
    const {data, error} = useAsk<Slot[]>('items'), {build} = useEngine(), [, again] = useState(0); if (!data) return <Wait error={error} />;
    if (off.build !== build) off = {build, was: {}};
    const wear = (slot: string, id: number, was: number) => { off.was[slot] = was; again(n => n + 1); void change(go, 'wear', slot, id).then(() => go.toast(id ? `${slot}: the item is back on.` : `${slot} is empty. Tap its tile to put the item back.`)); };
    const tile = (s: Slot) => {
      const it = s.list.find(x => x.id === s.id), was = off.was[s.slot], old = s.list.find(x => x.id === was);
      if (!s.id || !it) return old ? <Tile key={s.slot} name={s.slot} at={`slot:${s.slot}`} value="Empty" quiet dashed note={`Tap to put ${old.name.split(', ')[0]} back`} onClick={() => wear(s.slot, old.id, 0)} /> : <Tile key={s.slot} name={s.slot} at={`slot:${s.slot}`} value="Empty" quiet />;
      const [n, ...base] = it.name.split(', ');
      return <Tile key={s.slot} name={s.slot} at={`slot:${s.slot}`} tone={`item ${it.rarity ?? ''}`} value={n} note={base.join(', ')} onClick={() => void read(go, 'itemText', [s.slot, s.id], {foot: {label: 'Take off', out: true, go: () => wear(s.slot, 0, s.id)}})} />;
    };
    const flask = (s: Slot) => s.slot.startsWith('Flask');
    return <><Lead>Tap an item to read it, and to see what you lose without it.</Lead><Tiles>{data.filter(s => !flask(s)).map(tile)}</Tiles><Area>Flasks</Area><Tiles>{data.filter(flask).map(tile)}</Tiles></>;
  },
  Page: () => null,
  places: async () => (await ask<Slot[]>('items')).flatMap(s => { const it = s.list.find(x => x.id === s.id && s.id); return [{name: s.slot, at: `slot:${s.slot}`}, ...(it ? [{name: it.name.split(', ')[0], at: `slot:${s.slot}`}] : [])]; }),
};
