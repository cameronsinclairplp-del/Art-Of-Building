// The Calcs tab: every box opens with no error, and its lists change the numbers.
export default async function ({build, ask, ok, same, marked, plain}) {
  const c = await ask('calcs'), rows = c.sections.flatMap(s => s.subs.flatMap(u => u.rows.map(r => [u.label, r]))); let boxes = 0, tables = 0;
  ok(c.sections.length > 8, `${build}: only ${c.sections.length} sections`); ok(c.pick.length >= 3, `${build}: only ${c.pick.length} lists at the top`);
  for (const [name, r] of rows) for (const x of r.cells) if (x.why) { const p = await ask('why', x.why); boxes++; if (p.some(y => y.type === 'table')) tables++; ok(!/undefined|nil\b|nan/i.test(JSON.stringify(p.map(y => y.lines ?? y.rows.map(z => z.map(q => q[0]))))), `${build}: ${name}, ${r.label} shows a broken text`); }
  ok(boxes > 60 && tables > 20, `${build}: ${boxes} boxes and ${tables} tables open`);
  const m = marked(), at = (sec, label) => rows.find(([s, r]) => s === sec && r.label === label)?.[1].cells.find(x => x.t)?.t, n = t => parseFloat(plain(t).replace(/,/g, ''));
  if (m && !m.minion) ok(Math.abs(n(at('Life', 'Total')) - m.life) < 1, `${build}: Life, Total is ${at('Life', 'Total')}, and marking/ has ${m.life}`);
  const mode = c.pick.find(p => p.name === 'mode') ?? c.pick.at(-1), other = mode.at === 1 ? 2 : 1;
  await ask('pick', mode.name, other); ok((await ask('calcs')).pick.find(p => p.name === mode.name).at === other, `${build}: ${mode.label} does not change`);
  await ask('pick', mode.name, mode.at); const back = await ask('calcs'); ok(JSON.stringify(back.sections) === JSON.stringify(c.sections), `${build}: ${mode.label} does not go back`);
}
