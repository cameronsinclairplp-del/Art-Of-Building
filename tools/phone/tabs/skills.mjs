// The Skills tab: each gem has a text, and a tick and a level change the numbers and go back.
export default async function ({build, ask, ok, same, marked, side}) {
  const s = await ask('skills'), main = s.groups[s.main - 1]; ok(s.groups.length > 3 && main?.gems.length > 1, `${build}: ${s.groups.length} groups`);
  for (const [i, g] of s.groups.entries()) for (const [k, m] of g.gems.entries()) ok((await ask('gemText', i + 1, k + 1)).length > 2, `${build}: ${m.name} has no text`);
  for (const [i, g] of s.groups.entries()) for (const [k, m] of g.gems.entries()) if (m.on) for (const [change, field, x] of [[[['gemOff', m.name]], 'enabled', false], [[['gemLevel', m.name, 1]], 'level', 1]]) {
    const w = marked(change); if (!w || w.minion || s.groups.flatMap(y => y.gems).filter(y => y.name === m.name).length > 1) continue;
    const t = await ask('gem', i + 1, k + 1, field, x); same(t.strip[0].now, w.hitDps, `${build} ${JSON.stringify(change)}`); await ask('gem', i + 1, k + 1, field, field === 'level' ? m.level : true);
  }
  const at = main.gems.findIndex(m => m.support && m.on) + 1; await ask('gem', s.main, at, 'enabled', false); ok(!(await ask('skills')).groups[s.main - 1].gems[at - 1].on, `${build}: a tick does not go`);
  const b = await ask('gem', s.main, at, 'enabled', true); same(b.strip[0].now, side.strip[0].now, `${build} the gem is back`);
}
