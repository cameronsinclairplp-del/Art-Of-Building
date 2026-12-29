// The Skills tab: every box of a group and of a gem, PoB's list of gems, and the numbers of marking/ after each kind of change.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, MARKING, buildCode, json} from '../../site/files.mjs';
import {runsOf} from '../../../shared/lesson.js';

const KINDS = ['gemOff', 'gemOn', 'gemLevel', 'gemQuality', 'swapGem', 'fullDps', 'imbued', 'main'];
/** Every run of marking/ that only changes things of this tab, once for each build and change. The lead's marked() finds one exact change, and here each one counts. */
const jobs = (() => {
  const all = new Map();
  for (const f of readdirSync(join(ROOT, 'content')).filter(f => /^S?\d+\.\d+\.json$/.test(f))) {
    const l = json(join(ROOT, 'content', f)); let m;
    for (const [k, r] of Object.entries(runsOf(l))) if (r.do?.length && r.do.every(c => KINDS.includes(c[0]))) all.set(r.build + JSON.stringify(r.do), {build: r.build, change: r.do, get want() { m ??= json(join(MARKING, l.id + '.json')).runs; return m[k]; }});
  }
  // The first run of each kind on each build is enough for each day. ALL=1 does all of them, about 400, in some 10 minutes. RUNS=ssf-92 does the runs with this text.
  const kindless = j => j.build + JSON.stringify(j.change), seen = new Set(), kind = j => j.build + new Set(j.change.map(c => c[0])).size + j.change.map(c => c[0]).sort()[0];
  return [...all.values()].sort((a, b) => a.build < b.build ? -1 : a.build > b.build ? 1 : 0).filter(j => process.env.RUNS ? kindless(j).includes(process.env.RUNS) : process.env.ALL || !seen.has(kind(j)) && seen.add(kind(j)));
})();
let first = true;
export default async function ({build, ask, ok, same, side, again, plain, rows}) {
  const s = await ask('skills'), main = s.groups[s.main - 1], back = (r, what) => { same(r.strip[0].now, side.strip[0].now, `${build} ${what}: the damage goes back`); same(r.strip[1].now, side.strip[1].now, `${build} ${what}: the pool goes back`); };
  ok(s.groups.length > 3 && main?.gems.length > 1, `${build}: ${s.groups.length} groups`); ok(Object.values(s.words).every(w => w && !/[\^:]/.test(w)), `${build}: a box has no clean label: ${JSON.stringify(s.words)}`);
  for (const [i, g] of s.groups.entries()) {
    const d = await ask('group', i + 1); ok(d.gems.length === g.gems.length && d.main === (i + 1 === s.main) && d.add === g.own, `${build}: the group ${g.label} is not the one of the list`);
    ok(g.own ? d.imbued && !d.note : d.note?.length && d.gems.every(m => m.fixed), `${build}: ${g.label} has the wrong boxes`);
    for (const [k, m] of g.gems.entries()) ok((await ask('gemText', i + 1, k + 1)).length > 2, `${build}: ${m.name} has no text`);
  }
  back(await ask('side'), 'after reading');

  // Each box: there and back.
  const n = s.main, at = main.gems.findIndex(m => m.support && m.on) + 1, was = main.gems[at - 1], now = async () => ask('group', n);
  await ask('gem', n, at, 'enabled', false); ok(!(await now()).gems[at - 1].on, `${build}: a tick does not go`); back(await ask('gem', n, at, 'enabled', true), 'tick');
  await ask('gem', n, at, 'level', 3); ok((await now()).gems[at - 1].level === 3, `${build}: the level does not change`); back(await ask('gem', n, at, 'level', was.level), 'level');
  await ask('gem', n, at, 'quality', 17); ok((await now()).gems[at - 1].quality === 17, `${build}: the quality does not change`); back(await ask('gem', n, at, 'quality', was.quality), 'quality');
  const c = (await now()).gems.findIndex(m => m.count) + 1; ok(c > 0, `${build}: PoB shows Count for a skill gem`); await ask('gem', n, c, 'count', 2); ok((await now()).gems[c - 1].count === 2, `${build}: Count does not change`); back(await ask('gem', n, c, 'count', 1), 'count');
  await ask('gem', n, at, 'delete'); ok((await now()).gems.length === main.gems.length - 1, `${build}: the gem is still in`); back(await ask('undoSkills'), 'undo');
  await ask('setGroup', n, 'enabled', false); ok(!(await now()).on, `${build}: Enabled does not go`); back(await ask('setGroup', n, 'enabled', true), 'enabled');
  await ask('setGroup', n, 'full', true); ok((await now()).full && (await ask('skills')).groups[n - 1].full, `${build}: Full DPS does not change`); await ask('setGroup', n, 'full', false);
  const other = s.groups.findIndex((g, i) => i + 1 !== n && g.own) + 1; ok((await ask('setGroup', other, 'main')).skill === s.groups[other - 1].label, `${build}: the main skill does not change`); back(await ask('setGroup', n, 'main'), 'main skill');
  const slot = (await now()).slot, helmet = slot.list.indexOf('Helmet') + 1; await ask('setGroup', n, 'slot', helmet); ok((await ask('skills')).groups[n - 1].slot === 'Helmet', `${build}: the group does not move`); back(await ask('setGroup', n, 'slot', slot.at), 'slot');
  const item = s.groups.findIndex(g => !g.own) + 1; if (item && (await ask('group', item)).times) { await ask('setGroup', item, 'times', 2); ok((await ask('group', item)).times === 2, `${build}: the count of a group does not change`); back(await ask('setGroup', item, 'times', 1), 'count of a group'); }
  if (s.sets.length > 1) { const to = s.set === 1 ? 2 : 1; await ask('skillSet', to); ok((await ask('skills')).set === to, `${build}: the skill set does not change`); await ask('skillSet', s.set); await ask('setGroup', n, 'main'); back(await ask('side'), 'skill set'); }

  // PoB's list of gems: the order, a typed word, a tag, and the search for more damage.
  const list = await ask('gems', n, at, ''), names = list.list.map(x => x.name); ok(list.fits && list.list[0].can && names.length === 50 && list.more, `${build}: the list starts with ${names.slice(0, 3)}`);
  ok((await ask('gems', n, at, 'Concentrated Effect')).list[0].name === 'Concentrated Effect', `${build}: a whole name must stand first`); ok((await ask('gems', n, at, 'ce')).list.some(x => x.name === 'Concentrated Effect'), `${build}: PoB knows the first letters`);
  ok((await ask('gems', n, at, ':aura:cold')).list.some(x => x.name === 'Hatred'), `${build}: a tag finds nothing`); ok(!(await ask('gems', n, at, 'zzzz')).list.length, `${build}: no gem has this name`);
  ok((await ask('gems', n, at, '', 'grants_active_skill')).list.filter(x => !x.support).length > 40, `${build}: the button for active gems`);
  let p = 0, turns = 0; const t = performance.now(); while (p < 100) p = await ask('sortGems', n, at, ++turns); const took = (performance.now() - t) / 1000;
  const sorted = await ask('gems', n, at, '', 'support'), top = sorted.list[0]; ok(sorted.sorted && top.can && top.change, `${build}: the list has no change of damage`); console.log(`  ${build}: PoB tried the support gems in ${took.toFixed(1)} s, ${turns} calls. The best is ${top.name}, ${plain(top.change)} ${sorted.by}`);
  const say = await ask('gemChoice', n, at, top.id); ok(say.some(l => /Selecting this gem will give you/.test(l)) && say.length > 8, `${build}: the text of ${top.name}`); back(await ask('side'), 'after the list');
  // An empty socket takes a gem, and PoB gives it its own level.
  await ask('putGem', n, main.gems.length + 1, top.id); const more = (await now()).gems.at(-1); ok(more.name === top.name && more.on && more.level > 0, `${build}: the empty socket has ${JSON.stringify(more)}`); back(await ask('gem', n, main.gems.length + 1, 'delete'), 'added gem');

  if (!first) return; first = false;
  // Every run of marking/ that this tab can do, on its own build, as the learner does it.
  let done = 0, lower = new Set(), skipped = new Map(); const groups = async () => (await ask('skills')).groups;
  let open = '', fresh; const clean = async build => { if (open !== build) { open = build; fresh = await ask('load', buildCode(build)); } else { let r; while ((await ask('group', 1)).undo) r = await ask('undoSkills'); if (r) { same(r.strip[0].now, fresh.strip[0].now, `${build}: undo`); same(r.strip[1].now, fresh.strip[1].now, `${build}: undo, the pool`); } } };
  for (const j of jobs) {
    const what = `${j.build} ${JSON.stringify(j.change)}`; await clean(j.build); let r, full = false, stop = '';
    for (const [kind, name, x, y, z] of j.change) {
      if (kind === 'imbued') { const gs = await groups(), i = gs.findIndex(g => g.slot === name) + 1, id = (await ask('gems', i, 'imbued', x)).list.find(m => m.name === x)?.id; if (!id) { stop = `PoB does not let him choose ${x} as the imbued support`; break; } r = await ask('putGem', i, 'imbued', id); ok((await ask('group', i)).imbued.name === x, `${what}: the box is empty`); continue; }
      const hits = (await groups()).flatMap((g, i) => g.gems.flatMap((m, k) => m.name === name ? [[i + 1, k + 1, g]] : []));
      if (!hits.length) { stop = 'no such gem'; break; }
      if (kind === 'main') { if (x > 1) { stop = 'the skill part is on the side bar'; break; } const [i, , g] = hits.at(-1); if (g.label.includes(',')) { stop = 'the active skill is on the side bar'; break; } r = await ask('setGroup', i, 'main'); continue; }
      for (const [i, k, g] of hits) {
        if (kind === 'fullDps') { full = true; r = await ask('setGroup', i, 'full', x !== false); continue; }
        if (!g.own) { stop = 'PoB has no boxes for a gem of an item or a point'; break; }
        if (kind === 'gemOff' || kind === 'gemOn') r = await ask('gem', i, k, 'enabled', kind === 'gemOn');
        else if (kind === 'gemLevel') r = await ask('gem', i, k, 'level', x);
        else if (kind === 'gemQuality') r = await ask('gem', i, k, 'quality', x);
        else { // swapGem
          const old = (await ask('group', i)).gems[k - 1], id = (await ask('gems', i, k, x)).list.find(m => m.name === x)?.id; ok(id, `${what}: PoB does not list ${x}`); if (!id) { stop = 'no gem'; break; }
          r = await ask('putGem', i, k, id); const own = (await ask('group', i)).gems[k - 1], want = old.name === x ? y ?? old.level : Math.min(y ?? old.level, own.level);
          ok(own.name === x && own.quality === old.quality && own.on === old.on, `${what}: the socket has ${JSON.stringify(own)}`);
          if (own.level !== want) { lower.add(`${JSON.stringify(j.change)} on ${j.build}: PoB gives level ${own.level}, and marking/ has ${want}`); r = await ask('gem', i, k, 'level', want); }
          if (z !== undefined) r = await ask('gem', i, k, 'quality', z);
        }
      }
      if (stop) break;
    }
    if (stop) { skipped.set(stop, (skipped.get(stop) ?? 0) + 1); if (stop.startsWith('PoB')) console.log(`  ${what}: ${stop}`); continue; }
    const w = j.want; if (!w) continue; done++;
    if (!w.minion) same(r.strip[0].now, w.hitDps, what); same(r.strip[1].now, w.effectiveHitPool, `${what}, the pool`); same(r.strip[2].now, w.life, `${what}, the life`); rows(r, w, what);
    if (w.minion) { const x = r.rows.find(q => /^Hit DPS/.test(plain(q[0]))); ok(x && Math.abs(parseFloat(plain(x[1]).replace(/,/g, '')) - w.minion.hitDps) <= Math.max(1, w.minion.hitDps * 2e-4), `${what}: the minion has ${x && plain(x[1])}, and marking/ has ${w.minion.hitDps}`); }
    if (full && w.fullDps !== undefined) { const x = r.rows.find(q => /^Full DPS/.test(plain(q[0]))); ok(x && Math.abs(parseFloat(plain(x[1]).replace(/,/g, '')) - w.fullDps) <= Math.max(1, w.fullDps * 2e-4), `${what}: Full DPS is ${x && plain(x[1])}, and marking/ has ${w.fullDps}`); }
  }
  console.log(`  marking/: ${done} of ${jobs.length} runs. Not done: ${[...skipped].map(([k, v]) => `${v}, ${k}`).join('; ') || 'none'}`);
  for (const l of lower) console.log('  ' + l);
}
