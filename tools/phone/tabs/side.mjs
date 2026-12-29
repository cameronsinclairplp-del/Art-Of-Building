// The side bar: PoB's rows, the numbers of the strip against marking/, and the breakdown of every row that opens.
export default async function ({build, ask, ok, same, marked, side, plain, rows}) {
  const m = marked(), [dps, ehp, life] = side.strip;
  if (m) { if (!m.minion) same(dps.now, m.hitDps, `${build} ${dps.label}`); same(ehp.now, m.effectiveHitPool, `${build} ${ehp.label}`); same(life.now, m.life, `${build} ${life.label}`); same(side.level, m.level, `${build} level`); rows(side, m, build); } else console.log(`  marking/ has no plain run of ${build}`);
  ok(side.rows.filter(r => r[1]).length > 30, `${build}: the side bar has few rows`);
  let opened = 0; for (const r of side.rows) if (r[2]) {
    const parts = await ask('why', ['side', r[2]]); ok(parts.length > 0, `${build}: ${plain(r[0])} opens an empty box`); opened++;
    const t = parts.findIndex(p => p.type === 'table'), cell = t >= 0 && parts[t].rows.flat().find(c => c[1]); if (cell) ok((await ask('source', ['side', r[2]], ...cell[1])).length > 0, `${build}: a source of ${plain(r[0])} is empty`);
  }
  ok(opened > 10, `${build}: only ${opened} rows open`);
  ok((await ask('side')).rows.length === side.rows.length, `${build}: the side bar changes when a number opens`);
}
