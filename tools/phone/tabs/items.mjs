// The Items tab: each worn item has a text, and "Take off" gives the numbers of marking/.
export default async function ({build, ask, ok, same, marked, side}) {
  const s = await ask('items'), worn = s.filter(x => x.id); ok(s.length === 15 && worn.length > 8, `${build}: ${worn.length} of ${s.length} slots hold an item`);
  for (const x of worn) {
    ok((await ask('itemText', x.slot, x.id)).length > 4, `${build}: the item in ${x.slot} has no text`);
    const m = marked([['takeOff', x.slot]]); if (!m || m.minion) continue;
    const t = await ask('wear', x.slot, 0); same(t.strip[0].now, m.hitDps, `${build} without ${x.slot}`); same(t.strip[2].now, m.life, `${build} life without ${x.slot}`); await ask('wear', x.slot, x.id);
  }
  const x = worn[0]; await ask('wear', x.slot, 0); ok((await ask('items')).find(y => y.slot === x.slot).id === 0, `${build}: ${x.slot} does not empty`);
  const b = await ask('wear', x.slot, x.id); same(b.strip[0].now, side.strip[0].now, `${build} the item is back`);
}
