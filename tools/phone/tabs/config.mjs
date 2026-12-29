// The Configuration tab: PoB's settings, and three changes with their numbers in marking/.
export default async function ({build, ask, ok, same, marked, side, rows, again}) {
  const c = await ask('config'), all = c.flatMap(s => s.list), at = v => all.find(o => o.var === v);
  ok(c.length > 5 && all.length > 60, `${build}: ${c.length} sections and ${all.length} settings`);
  ok(all.every(o => o.type === 'mods' || o.label && !/\^|undefined/.test(o.label)), `${build}: a setting has no clean label`);
  ok(all.filter(o => o.type === 'list').every(o => o.list.length > 1 && o.list.some(l => l.v === o.value)), `${build}: a list does not know its choice: ${all.filter(o => o.type === 'list' && !o.list.some(l => l.v === o.value)).map(o => o.label)}`);
  for (const [v, x] of [['enemyIsBoss', 'None'], ['conditionShockEffect', 50], ['conditionStationary', 0], ['conditionEnemyShocked', false], ['usePowerCharges', false]]) {
    const o = at(v), m = marked([['config', v, x]]); if (!o) continue;
    const s = await ask('set', v, x); if (m && !m.minion) { same(s.strip[0].now, m.hitDps, `${build} ${o.label} ${x}`); same(s.strip[1].now, m.effectiveHitPool, `${build} ${o.label} ${x}, the pool`); rows(s, m, `${build} ${o.label} ${x}`); }
    const b = await ask('set', v, o.value ?? null); same(b.strip[0].now, side.strip[0].now, `${build} ${o.label} set back`);
  }
  const mods = all.find(o => o.type === 'mods'); ok(mods, `${build}: no block of Custom Modifiers`);
  if (mods) { const m = marked([['custom', 'off']]), s = await ask('mods', mods.at, false); if (m) { same(s.strip[1].now, m.effectiveHitPool, `${build} with no Custom Modifiers`); rows(s, m, `${build} with no Custom Modifiers`); } await ask('mods', mods.at, mods.value); same((await ask('side')).strip[1].now, side.strip[1].now, `${build} Custom Modifiers set back`); }
  // PoB reads some drop-downs itself. The same choice a second time must change nothing.
  if (at('presetBossSkills')) for (const l of at('presetBossSkills').list.slice(1, 4)) { await again(); await ask('set', 'presetBossSkills', l.v); const a = await ask('set', 'enemyIsBoss', 'Uber'), b = await ask('set', 'enemyIsBoss', 'Uber'); same(a.strip[1].now, b.strip[1].now, `${build} ${l.t}, then the boss, and the boss again`); }
  // The boxes of the lesson that the run names: PoB has the same number in them.
  const m = marked(); for (const [v, x] of Object.entries(m?.config ?? {})) { const o = at(v); if (o?.type === 'number') same(o.value ?? o.hold, x, `${build} the box ${o.label}`); }
}
