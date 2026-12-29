// The Calcs tab: every box opens with no error, its lists change the numbers, and "Show Minion Stats" gives the numbers of the minion.
import {join} from 'node:path';
import {MARKING, buildCode, json} from '../../site/files.mjs';

export default async function ({build, ask, ok, same, marked, plain}) {
  const rowsIn = c => c.sections.flatMap(s => s.subs.flatMap(u => u.rows.map(r => [u.label, r]))), cell = (c, sec, label) => rowsIn(c).find(([s, r]) => s === sec && r.label === label)?.[1].cells.find(x => x.t)?.t, n = t => parseFloat(plain(t).replace(/^x /, '').replace(/,/g, '')), pick = (c, name) => c.pick.find(p => p.name === name);
  /** Opens every number of the tab. */
  const openAll = async (c, what) => {
    let boxes = 0, tables = 0; ok(c.sections.length > 8, `${what}: only ${c.sections.length} sections`); ok(c.pick.length >= 3, `${what}: only ${c.pick.length} boxes at the top`);
    for (const [name, r] of rowsIn(c)) for (const x of r.cells) if (x.why) { const p = await ask('why', x.why); boxes++; if (p.some(y => y.type === 'table')) tables++; ok(!/undefined|nil\b|nan/i.test(JSON.stringify(p.map(y => y.lines ?? y.rows.map(z => z.map(q => q[0]))))), `${what}: ${name}, ${r.label} shows a broken text`); }
    ok(boxes > 60 && tables > 20, `${what}: ${boxes} boxes and ${tables} tables open`);
    // A row with one number for each damage type needs the names of the types, from its own block or from one above it. Without them the page would show only one number.
    for (const s of c.sections) { const heads = new Set(); for (const u of s.subs) for (const r of u.rows) if (r.cells.length > 1) { if (!r.label) heads.add(r.cells.length); else ok(heads.has(r.cells.length), `${what}: ${u.label}, ${r.label} has ${r.cells.length} numbers and no names for them`); } }
    ok(rowsIn(c).every(([, r]) => r.label || r.cells.length > 1), `${what}: a number has no name`);
  };
  const c = await ask('calcs'), m = marked(); await openAll(c, build);
  if (m && !m.minion) ok(Math.abs(n(cell(c, 'Life', 'Total')) - m.life) < 1, `${build}: Life, Total is ${cell(c, 'Life', 'Total')}, and marking/ has ${m.life}`);
  // Each list takes another choice, and goes back.
  for (const p of c.pick.filter(p => p.type === 'list' && p.on)) {
    ok(p.list.length === p.keys.length && p.list[p.at - 1], `${build}: ${p.label} has no choice`); const other = p.at === 1 ? 2 : 1;
    const side = await ask('pick', p.name, other); ok(side.rows, `${build}: ${p.label} gives no side bar`); ok(pick(await ask('calcs'), p.name)?.at === other, `${build}: ${p.label} does not change`);
    await ask('pick', p.name, p.at); ok(JSON.stringify((await ask('calcs')).sections) === JSON.stringify(c.sections), `${build}: ${p.label} does not go back`);
  }
  // The part of a skill: the average hit of each kind of pulse.
  const group = pick(c, 'mainSocketGroup').keys.findIndex(k => k.includes('|Lightning Tendrils|')) + 1;
  if (group) {
    await ask('pick', 'mainSocketGroup', group); let d = await ask('calcs'); const skill = pick(d, 'mainSkill').keys.indexOf('Lightning Tendrils') + 1; if (pick(d, 'mainSkill').at !== skill) await ask('pick', 'mainSkill', skill);
    for (const part of [1, 2, 3]) { const want = marked([['part', part]]); await ask('pick', 'mainSkillPart', part); d = await ask('calcs'); ok(pick(d, 'mainSkillPart').at === part, `${build}: Skill Part does not change`); const x = cell(d, 'Skill Hit Damage', 'Skill Average Hit'); if (want) ok(Math.abs(n(x) - want.averageHit) <= Math.max(.1, want.averageHit * 2e-4), `${build}: Skill Average Hit of part ${part} is ${x}, and marking/ has ${want.averageHit}`); }
  }
  if (!build.includes('ssf')) return;

  // The minion switch, against the numbers of one Animated Weapon in marking/.
  const base = json(join(MARKING, 'S1.2.json')).runs['lesson/base'].minion; await ask('load', buildCode('builds/ssf/ssf-95.xml'));
  let d = await ask('calcs'); await ask('pick', 'mainSocketGroup', pick(d, 'mainSocketGroup').keys.findIndex(k => k.includes('|Animate Weapon of Ranged Arms|')) + 1); const hers = await ask('calcs');
  const tick = pick(hers, 'showMinion'); ok(tick?.type === 'check' && tick.value === false && tick.label === 'Show Minion Stats' && !hers.minion, `the minion switch is ${JSON.stringify(tick)}`);
  await ask('pick', 'showMinion', true); d = await ask('calcs'); ok(d.minion && pick(d, 'showMinion')?.value === true, 'the minion switch does not go on');
  for (const [sec, label, x] of [['Life', 'Total', base.life], ['Energy Shield', 'Total', base.energyShield], ['Poison', 'Chance to Poison', base.poisonChance], ['Poison', 'Poison Stacks', base.poisonStacks], ['Resists', 'Cold Resist', base.resist.cold], ['Resists', 'Chaos Resist', base.resist.chaos], ['Skill Hit Damage', 'Skill DPS', base.hitDps]]) { const t = cell(d, sec, label); ok(Math.abs(n(t) - x) <= Math.max(.01, x * 2e-3), `ssf-95, the minion: ${sec}, ${label} is ${t}, and marking/ has ${x}`); }
  await openAll(d, 'ssf-95, the minion');
  await ask('pick', 'showMinion', false); ok(JSON.stringify((await ask('calcs')).sections) === JSON.stringify(hers.sections), 'the minion switch does not go off');
  // The stages and the mines. PoB shows a box only for a skill that has them, so a build with one must be found.
  let numbers = 0; for (const b of ['builds/cases/05-righteous-fire.xml', 'builds/practice/penance-brand.xml', 'builds/practice/arc.xml', 'builds/practice/ethereal-knives.xml']) {
    await ask('load', buildCode(b)); d = await ask('calcs'); const groups = pick(d, 'mainSocketGroup');
    for (let g = 1; g <= groups.list.length; g++) { await ask('pick', 'mainSocketGroup', g); d = await ask('calcs'); const skills = pick(d, 'mainSkill'); for (let k = 1; k <= (skills?.list.length ?? 0); k++) {
      if (k !== skills.at) { await ask('pick', 'mainSkill', k); d = await ask('calcs'); }
      const box = d.pick.find(p => p.type === 'number'); if (!box) continue;
      await ask('pick', box.name, 2); const two = pick(await ask('calcs'), box.name)?.value; await ask('pick', box.name, null); const back = pick(await ask('calcs'), box.name)?.value; numbers++; if (two !== 2) console.log(`  ${b}: ${box.label} of ${skills.list[k - 1]} is ${two}`); ok(two === 2, `${b}: ${box.label} does not change`); if (back === 2) console.log(`  ${b}: ${box.label} of ${skills.list[k - 1]} starts at 2`);
    } }
    if (numbers) break;
  }
  ok(numbers > 0, 'no build here has a box for stages or mines');
}
