// The side bar: PoB's rows, the numbers of the strip against marking/, the level, the boxes of the main skill, and the breakdown of every row that opens.
import {join} from 'node:path';
import {MARKING, buildCode, json} from '../../site/files.mjs';

export default async function ({build, ask, ok, same, marked, side, again, plain, rows}) {
  const m = marked(), near = (a, b) => Math.abs(a - b) <= 2e-4 * Math.max(1, Math.abs(b)), tile = (s, name, label = name) => s.strip.find(x => x.name === name && x.label === label);
  const num = t => parseFloat(plain(t).replace(/,/g, '')), row = (s, name, of = 'player') => s.rows.find(r => r[1] && plain(r[0]) === name + ':' && r[3] === of), box = (s, name) => s.main.find(b => b.name === name);
  /** The numbers of a run: hers, and those of one minion. */
  const all = (s, m, what) => {
    if (m.minion) for (const [name, x] of [['Hit DPS', m.minion.hitDps], ['Total Life', m.minion.life]]) { const r = row(s, name, 'minion'); if (x) ok(r && near(num(r[1]), x), `${what}: ${name} of the minion is ${r?.[1]}, and marking/ has ${x}`); }
    else if (m.hitDps) ok(near(num(row(s, 'Hit DPS')?.[1]), m.hitDps), `${what}: Hit DPS is ${row(s, 'Hit DPS')?.[1]}, and marking/ has ${m.hitDps}`);
    same(num(row(s, 'Effective Hit Pool')?.[1]), Math.round(m.effectiveHitPool), `${what} Effective Hit Pool`); same(num(row(s, 'Total Life')?.[1]), m.life, `${what} Total Life`); same(s.level, m.level, `${what} level`); rows(s, m, what);
  };
  const [dps, ehp, life] = side.strip;
  ok(side.strip.length === 3 && ehp.name === 'Effective Hit Pool' && life.name === 'Total Life', `${build}: with no question the strip shows ${side.strip.map(x => x.label)}`);
  if (m) { if (!m.minion) same(dps.now, m.hitDps, `${build} ${dps.label}`); same(ehp.now, m.effectiveHitPool, `${build} ${ehp.label}`); same(life.now, m.life, `${build} ${life.label}`); all(side, m, build); } else console.log(`  marking/ has no plain run of ${build}`);
  ok(side.rows.filter(r => r[1]).length > 30, `${build}: the side bar has few rows`); ok(side.class && side.ascendancy && /^\d+ \/ \d+ +\d+ \/ \d+$/.test(side.points), `${build}: the top bar has ${side.class}, ${side.ascendancy}, ${side.points}`);
  ok(side.strip.every(x => !x.diff), `${build}: a change stands at the top right after the import`);
  let opened = 0; for (const r of side.rows) if (r[2]) {
    const parts = await ask('why', ['side', r[2]]); ok(parts.length > 0, `${build}: ${plain(r[0])} opens an empty box`); opened++;
    const t = parts.findIndex(p => p.type === 'table'), cell = t >= 0 && parts[t].rows.flat().find(c => c[1]); if (cell) ok((await ask('source', ['side', r[2]], ...cell[1])).length > 0, `${build}: a source of ${plain(r[0])} is empty`);
  }
  ok(opened > 10, `${build}: only ${opened} rows open`);
  ok((await ask('side')).rows.length === side.rows.length, `${build}: the side bar changes when a number opens`);

  // The level, and the change since the import.
  const up = await ask('level', side.level === 90 ? 91 : 90), lv = marked([['level', 90]]), l2 = tile(up, 'Total Life'); if (lv) all(up, lv, `${build} level 90`);
  ok(up.level !== side.level && l2.was === life.now && l2.wasText === life.text && /^[+-]\d+(\.\d)?%$/.test(l2.diff) && l2.better === l2.now > l2.was, `${build}: the change of Total Life is ${JSON.stringify(l2)}`);
  ok(JSON.stringify((await ask('level', side.level)).rows) === JSON.stringify(side.rows), `${build}: the level does not go back`);

  // The boxes: each choice of the main skill and of the part, and back to the first ones.
  const group = box(side, 'mainSocketGroup'); ok(group?.label === 'Main Skill' && box(side, 'mainSkill'), `${build}: the boxes are ${side.main.map(b => b.label)}`); ok(side.main.every(b => b.type !== 'list' || b.list[b.at - 1] && b.keys.length === b.list.length), `${build}: a box has no choice`);
  const go = async (skill, part) => {
    let s = await ask('side'); s = await ask('main', 'mainSocketGroup', box(s, 'mainSocketGroup').keys.findIndex(k => k.includes(`|${skill}|`)) + 1);
    const b = box(s, 'mainSkill'); if (b.keys[b.at - 1] !== skill) s = await ask('main', 'mainSkill', b.keys.indexOf(skill) + 1);
    if (part && box(s, 'mainSkillPart').at !== part) s = await ask('main', 'mainSkillPart', part); return s;
  };
  for (const [skill, part] of [['Flame Dash'], ['Lightning Tendrils', 3], ['Raise Zombie']]) {
    const want = marked([['main', skill, ...part ? [part] : []]]); if (want) { const s = await go(skill, part); all(s, want, `${build} ${skill} ${part ?? ''}`); await again(); }
  }

  if (!build.includes('ssf')) return;
  // One minion: its rows, its numbers in the strip, and the skill that it uses. The first marking file has the runs of these builds.
  const open = async b => ask('load', buildCode(b)), run = (lesson, key) => json(join(MARKING, `${lesson}.json`)).runs[key];
  await ask('watch', ['Read Hit DPS under “Minion:”, Total Life and Fire Resistance.', 'What is the Hit DPS of one minion? Hit DPS']);
  let s = await open('builds/ssf/ssf-60.xml'); ok(s.strip.map(x => x.label).join() === 'Minion: Hit DPS,Total Life,Fire Resistance', `the strip of a minion question shows ${s.strip.map(x => x.label)}`);
  s = await go('Raise Zombie'); const z = run('S2.5', 'q1v2/now'); all(s, z, 'ssf-60 Raise Zombie'); same(tile(s, 'Hit DPS', 'Minion: Hit DPS')?.now, z.minion.hitDps, 'ssf-60 Raise Zombie, the strip'); ok(tile(s, 'Hit DPS', 'Minion: Hit DPS').diff, 'the strip shows no change after another main skill');
  s = await open('builds/ssf/ssf-60.xml'); const b = box(s, 'mainSkillMinionSkill'); ok(b?.list.length > 1, 'ssf-60 has no list of the skills of its minion');
  const first = row(s, 'Hit DPS', 'minion')?.[1], other = b.keys.findIndex((k, i) => k !== b.keys[b.at - 1]) + 1, t = await ask('main', 'mainSkillMinionSkill', other); ok(box(t, 'mainSkillMinionSkill').at === other && row(t, 'Hit DPS', 'minion')?.[1] !== first, 'another skill of the minion changes nothing'); ok(row(await ask('main', 'mainSkillMinionSkill', b.at), 'Hit DPS', 'minion')?.[1] === first, 'the skill of the minion does not go back');

  // What the texts name: PoB's own labels, in their order, four at most, and first those of the question itself.
  const names = async (...texts) => (await ask('watch', texts)).strip.map(x => x.label).join();
  s = await open('builds/practice/level-92.xml');
  for (const [want, ...texts] of [['Chaos Max Hit,Armour,Hit DPS', 'Read Chaos Max Hit and Armour.', 'Which one falls?'], ['Total Life,Fire Resistance,Cold Resistance,Phys Max Hit', 'Read Total Life, Mana Regen, Fire Resistance and Cold Resistance.', 'What does her physical maximum hit become, and her fire resistance? Phys Max Hit'],
    ['Hit DPS,Effective Hit Pool,Total Life', 'Set the slot “Body Armour” to None. Untick Minion Life.', 'What changes?'], ['Total Mana,Effective Hit Pool,Hit DPS', 'Read Mana and the pool.', 'What changes?']]) { const got = await names(...texts), a = want.split(','); ok(want.includes('Phys') ? got.split(',').length === 4 && got.includes('Phys Max Hit') && got.includes('Fire Resistance') : got === a.join(), `"${texts[0]}" shows ${got}, and not ${want}`); }
  // A tile keeps the right name when PoB joins and splits the elemental maximum hits.
  await names('Set the tick.', 'What does Elemental Max Hit become? Elemental Max Hit'); const e = (await ask('side')).strip[0]; ok(row(await ask('side'), e.name), `the strip shows ${e.name}, and the side bar has no such row`);
  // The warnings of PoB: too many points, or a gem that she cannot use.
  let warned = 0; for (const x of ['builds/practice/repair-mana.xml', 'builds/practice/repair-defence.xml', 'builds/practice/level-92.xml']) { s = await open(x); warned += s.warnings.length; if (s.warnings.length) console.log(`  ${x}: ${s.warnings.join(' / ')}`); }
  if (!warned) { await open('builds/practice/level-36.xml'); s = await ask('level', 1); ok(Array.isArray(s.warnings), 'the warnings are no list'); console.log('  none of these builds has a warning'); }
  await names();
}
