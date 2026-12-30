// The Items tab: every slot, list and item set of PoB, and the numbers of marking/ after each kind of change that this tab makes.
import {ROOT, buildCode, cases, lessons, markingOf} from '../../site/files.mjs';
import {runsOf} from '../../../shared/lesson.js';
import {runsOfCase} from '../../../shared/case.js';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

const KINDS = ['takeOff', 'takeOffJewel', 'unique', 'borrow', 'flaskOn', 'flaskOff', 'guardian', 'set'], file = f => f.startsWith('builds/') ? f : `builds/${f}`;
/** Runs of marking/ that only change things of this tab: each kind of change in two builds. RUNS=ssf-92 does every run with this text, and RUNS=. every run, about 5 minutes. */
const jobs = (() => {
  const all = new Map();
  for (const [id, runs] of [...lessons().map(l => [l.lesson.id, runsOf(l.lesson)]), ...cases().map(c => [c.study.id, runsOfCase(c.study)])])
    for (const [k, r] of Object.entries(runs)) if (r.do?.length && r.do.every(c => KINDS.includes(c[0]))) all.set(r.build + JSON.stringify(r.do), {build: r.build, change: r.do, get want() { return markingOf(id)?.runs[k]; }});
  const had = {}, one = j => { const l = had[j.change.map(c => c[0])] ??= []; return l.length < 2 && !l.includes(j.build) && l.push(j.build); }, only = process.env.RUNS;
  return [...all.values()].filter(j => only ? (j.build + JSON.stringify(j.change)).includes(only) : one(j)).sort((a, b) => a.build < b.build ? -1 : a.build > b.build ? 1 : 0);
})();
let first = true;
export default async function ({build, ask, ok, same, side, plain, rows, again}) {
  const h = await ask('items'), worn = h.slots.filter(s => s.id), at = async n => (await ask('items')).slots.find(s => s.slot === n), back = (r, what) => { same(r.strip[0].now, side.strip[0].now, `${build} ${what}: the damage goes back`); same(r.strip[1].now, side.strip[1].now, `${build} ${what}: the pool goes back`); same(r.strip[2].now, side.strip[2].now, `${build} ${what}: the life goes back`); };
    ok(h.slots.length >= 15 && worn.length > 8, `${build}: ${worn.length} of ${h.slots.length} slots hold an item`); ok(Object.values(h.words).flat().every(w => w && !/[\^]|: *$/.test(w)), `${build}: a box has no clean label: ${JSON.stringify(h.words)}`);
  ok(h.slots.some(s => s.group === 'flask' && typeof s.on === 'boolean') && h.slots.filter(s => s.group === 'tree').every((s, i) => s.what === `Socket #${i + 1}`), `${build}: the flasks or the sockets are wrong`);
  for (const x of worn) { const t = await ask('itemText', x.slot, x.id); ok(t.length > 4 && (x.group === 'flask' || t.some(l => /Removing this item/.test(l))) && t.some(l => plain(l).includes(x.title)), `${build}: the text of the item in ${x.slot}`); }
  back(await ask('side'), 'after reading');

  // The box of each slot, a take off with the jewels in the item, Ctrl+Z, a tick.
  const w = h.slots.find(s => s.slot === 'Weapon 1'), c = await ask('choices', 'Weapon 1'); ok(c.list[0].id === 0 && c.list.some(x => x.id === w.id && x.note) && c.list.length === w.fits + 1, `${build}: the box of Weapon 1 has ${JSON.stringify(c.list)}`);
  const held = worn.find(s => s.group === 'abyss'), host = held?.of ?? 'Weapon 1', id = (await at(host)).id, inside = Object.fromEntries(worn.filter(s => s.of === host).map(s => [s.slot, s.id]));
  await ask('wear', host, 0); ok(!(await at(host)).id && !(await ask('items')).slots.some(s => s.of === host), `${build}: ${host} does not empty`); back(await ask('wear', host, id, inside), `${host} with its jewels`);
  for (const s of worn.filter(s => s.group === 'tree')) { await ask('wear', s.slot, 0); back(await ask('undoItems'), `Ctrl+Z after ${s.slot}`); }
  const f = worn.find(s => s.group === 'flask'); await ask('flask', f.slot, !f.on); ok((await at(f.slot)).on === !f.on, `${build}: the tick does not change`); await ask('undoItems'); ok((await at(f.slot)).on === f.on, `${build}: Ctrl+Z leaves the tick`); await ask('flask', f.slot, !f.on); back(await ask('flask', f.slot, f.on), 'tick');

  // PoB's lists: the search, its boxes, the text, two items beside each other, wear and add.
  const berek = {db: 1, name: "Berek's Grip, Two-Stone Ring"}, find = await ask('db', {db: 1, words: 'berek’s grip'}, 1); ok(find.all === 1 && find.list[0].name === berek.name && find.list[0].base === 'Two-Stone Ring', `${build}: the search finds ${JSON.stringify(find.list.slice(0, 3))}`);
  const boxes = await ask('dbBoxes', 1), slots = boxes.boxes.find(b => b.name === 'slot').list; ok(boxes.boxes.length === 6 && boxes.boxes[1].list.includes('Wand') && boxes.boxes[2].list.length > 20 && boxes.sort.length > 20, `${build}: the boxes of the list`);
  const rings = await ask('db', {db: 1, slot: slots.indexOf('Ring') + 1}, 1), more = await ask('db', {db: 1, slot: slots.indexOf('Ring') + 1}, 9); ok(rings.list.length === 50 && rings.more && more.list.length === more.all && more.list.every(x => x.base.endsWith('Ring')), `${build}: the box of the slot gives ${more.all} items`);
  ok((await ask('uniqueNames')).includes('Nimis') && !(await ask('db', {db: 1, words: 'zzzz'}, 1)).list.length, `${build}: the names of the uniques`); for (const n of [2, 3]) ok((await ask('db', {db: n}, 1)).list.length && (await ask('dbBoxes', n)).boxes.length, `${build}: ${h.words.lists[n - 1]} is empty`);
  const q = {db: 1, slot: slots.indexOf('Belt') + 1, sort: boxes.sort.findIndex(s => /Hit DPS/.test(s)) + 1}; ok((await ask('db', q, 1)).wait, `${build}: the list is sorted too early`); let p = 0, n = 0; while (p < 100) p = await ask('sortDb', q, ++n); const top = (await ask('db', q, 1)); ok(!top.wait && top.all > 20, `${build}: the list does not sort`); back(await ask('side'), 'after the list');
  const t = await ask('itemText', false, berek); ok(['Ring 1', 'Ring 2'].every(s => t.some(l => l.includes(`Equipping this item in ${s} will give you`))), `${build}: the text of a unique has no comparison`);
  const v = await ask('versus', 'Ring 2', berek), said = t.slice(t.findIndex(l => l.includes('in Ring 2 will'))); ok(v.own.length > 3 && v.new.length > 5 && v.change.length > 3 && v.change.every((l, i) => l === said[i]), `${build}: the difference is not the one of PoB`);
  const life = {db: 1, name: 'Dying Sun, Ruby Flask'}, vf = await ask('versus', f.slot, life); ok(vf.new.some(l => /ctivating this flask/.test(l)) && vf.own.length > 3 && !vf.change.length, `${build}: two flasks beside each other`);
  const fit = await ask('fits', berek); ok(fit.map(s => s.slot).join() === 'Ring 1,Ring 2' && fit[0].first && fit[1].label, `${build}: the ring fits in ${JSON.stringify(fit)}`);
  await ask('wear', 'Ring 2', berek); const r2 = await at('Ring 2'); ok(r2.title === "Berek's Grip" && r2.rarity === 'UNIQUE', `${build}: Ring 2 has ${r2.title}`);
  const text = await ask('itemRaw', r2.id); ok(/^Rarity: UNIQUE\nBerek's Grip/.test(text.text), `${build}: the copy is ${text.text.slice(0, 60)}`); back(await ask('undoItems'), 'Ctrl+Z after a unique');
  back(await ask('addItem', {text: text.text}), 'an item in the list only'); const list = await ask('itemList', 1), mine = list.list.at(-1); ok(/Berek's Grip/.test(mine.label) && mine.note === 'Unused' && list.only.length >= 3, `${build}: the item list ends with ${JSON.stringify(mine)}`);
  ok((await ask('itemList', 3)).list.some(x => x.id === mine.id) && !(await ask('itemList', 2)).list.some(x => x.id === mine.id), `${build}: the box of the item list`); await ask('sortItems'); ok((await ask('itemList', 1)).list.length === list.list.length, `${build}: Sort loses an item`);
  ok(!(await ask('askDelete', mine.id)).title && /currently equipped in Weapon 1/.test((await ask('askDelete', w.id)).lines?.join(' ')), `${build}: PoB's question before it deletes`); back(await ask('deleteItem', mine.id), 'a deleted item'); ok(!(await ask('itemList', 1)).list.some(x => x.id === mine.id), `${build}: the item is still there`);
  await ask('deleteItem', 'unused'); ok(!(await ask('itemList', 3)).list.length, `${build}: Del Unused leaves an item`); await ask('undoItems'); ok((await ask('askDelete', 'all')).title && !(await ask('askDelete', 'unused')).title, `${build}: the question of Del All`);

  // Weapon set and item sets, as "Manage..." makes them.
  await ask('weaponSet', true); ok((await ask('items')).second && (await ask('items')).slots[0].slot === 'Weapon 1 Swap', `${build}: the second weapon set`); await ask('weaponSet', false); await ask('undoItems'); back(await ask('undoItems'), 'weapon set');
  const set = h.set, asks = await ask('askItemSet', 'new'); ok(asks.name && asks.title && asks.lines.length === 1 && asks.button, `${build}: the window of a new set has ${JSON.stringify(asks)}`);
  await ask('itemSet', 'new', 0, 'Guardian'); let now = await ask('items'); ok(now.sets[now.set - 1] === 'Guardian' && now.slots.every(s => s.group === 'tree' || !s.id), `${build}: the new set is not open, or not empty`); await ask('wear', 'Helmet', {db: 1, name: 'Leer Cast, Festival Mask'});
  ok((await ask('itemSetText', now.set)).some(l => /Leer Cast/.test(l)) && (await ask('itemSets')).list[now.set - 1].items === 1, `${build}: the text of a set`);
  const copy = await ask('askItemSet', 'copy', now.set); ok(copy.name === 'Guardian', `${build}: Copy starts with ${copy.name}`); await ask('itemSet', 'copy', now.set, 'Two'); await ask('itemSet', 'rename', now.set + 1, 'Three'); ok((await ask('items')).sets.at(-1) === 'Three', `${build}: the name does not change`);
  back(await ask('itemSet', 'use', set), 'her own set'); await ask('itemSet', 'delete', now.set + 1); back(await ask('itemSet', 'delete', now.set), 'without the new sets'); ok((await ask('items')).sets.length === h.sets.length, `${build}: a set stays`);
  if (h.trees.length > 1) { const to = h.tree === 1 ? 2 : 1; await ask('itemTree', to); ok((await ask('items')).tree === to, `${build}: the tree does not change`); await ask('itemTree', h.tree); }

  // Another build: its items are the ones that PoB shows when it is open, and this build stays.
  const other = 'builds/practice/level-97.xml', o = await ask('other', buildCode(other)); back(await ask('side'), 'after the other build'); same((await ask('items')).slots.length, h.slots.length, `${build}: the slots after the other build`);
  await ask('load', buildCode(other)); const real = (await ask('items')).slots.filter(s => s.id); ok(real.length === o.worn.length && real.every((s, i) => s.slot === o.worn[i].slot && s.name === o.worn[i].name && (s.what === o.worn[i].what || s.of)), `${other} from outside: ${o.worn.map(x => x.name)}`); for (const s of real.slice(0, 12)) ok((await ask('itemRaw', s.id)).text === o.worn.find(x => x.slot === s.slot).text, `${other}: the text of ${s.title} from outside`);

  if (!first) return; first = false;
  // Every run of marking/ that this tab can do, on its own build, as the learner does it.
  let done = 0, open = '', steps = 0, start; const begun = performance.now(), outside = new Map();
  for (const j of jobs) {
    const what = `${j.build} ${JSON.stringify(j.change)}`; let r;
    if (open !== j.build || steps < 0) { open = j.build; start = await ask('load', buildCode(file(j.build))); } else { for (; steps > 0; steps--) r = await ask('undoItems'); if (r) { same(r.strip[0].now, start.strip[0].now, `${j.build}: undo`); same(r.strip[1].now, start.strip[1].now, `${j.build}: undo, the pool`); } }
    steps = 0; const act = async (...a) => { if (steps >= 0) steps++; r = await ask(...a); }, slot = async n => (await ask('items')).slots.find(s => s.slot === n);
    for (const [kind, a, b, d] of j.change) {
      if (kind === 'takeOff') { if ((await slot(a))?.id) await act('wear', a, 0); else r = await ask('side'); }
      else if (kind === 'takeOffJewel') { const s = (await ask('items')).slots.find(s => s.title?.includes(a)); ok(s, `${what}: PoB shows no such jewel`); if (s) await act('wear', s.slot, 0); }
      else if (kind === 'unique') await act('wear', a, {db: 1, name: b});
      else if (kind === 'flaskOn' || kind === 'flaskOff') await act('flask', a, kind === 'flaskOn');
      else if (kind === 'set') { const t = await ask('items'); if (a !== 'tree') throw new Error('no other set yet'); r = await ask('itemTree', typeof b === 'number' ? b : t.trees.findIndex(x => x.endsWith(b)) + 1); steps = -1; }
      else if (kind === 'borrow') { const at = file(b); if (!outside.has(at)) outside.set(at, buildCode(at)); await act('wear', a, {text: (await ask('other', outside.get(at))).worn.find(x => x.slot === (d ?? a)).text}); }
      else { // A new item set, the four items, her own set again, and then the box of the guardian on the side bar.
        const was = (await ask('items')).set, main = (await ask('skills')).main; await ask('itemSet', 'new', 0, 'Guardian'); for (const n of j.change.find(c => c[0] === kind).slice(1)) await ask('wear', (await ask('fits', {db: 1, name: n})).find(s => s.first).slot, {db: 1, name: n});
        await ask('itemSet', 'use', was); const g = (await ask('skills')).groups.findIndex(g => g.gems.some(m => m.name === 'Animate Guardian')) + 1, pick = async (b, re) => { const n = b?.list.findIndex(l => re.test(plain(l))) ?? -1; ok(n >= 0, `${what}: ${b?.name} has ${b?.list}`); return (await ask('main', b.name, n + 1)).main; };
        let boxes = (await ask('setGroup', g, 'main')).main; boxes = await pick(boxes.find(m => m.name === 'mainSkill'), /^Animate Guardian$/); await pick(boxes.find(m => m.name === 'mainSkillMinion'), /^Guardian$/); r = await ask('setGroup', main, 'main'); steps = -1;
      }
    }
    const m = j.want; if (!m) continue; done++; if (j.change[0][0] === 'set') { ok(parseInt(r.points) === m.points, `${what}: ${r.points}, and marking/ has ${m.points} points`); continue; } // the pool of marking/ is PoB's first count after another tree, and itemTree has the second one
     const near = (label, x) => { const l = r.rows.find(q => q[1] && plain(q[0]).startsWith(label)), y = l && parseFloat(plain(l[1]).replace(/,/g, '')); ok(l && Math.abs(y - x) <= Math.max(1, Math.abs(x) * 2e-4), `${what}: ${label} is ${l && plain(l[1])}, and marking/ has ${x}`); };
    if (!m.minion) same(r.strip[0].now, m.hitDps, what); same(r.strip[1].now, m.effectiveHitPool, `${what}, the pool`); same(r.strip[2].now, m.life, `${what}, the life`); rows(r, m, what); if (m.dex) near('Dexterity', m.dex);
    if (m.minion) { near('Hit DPS', m.minion.hitDps); if (m.minion.withPoison) near('Total DPS inc. Poison', m.minion.withPoison); }
  }
  console.log(`  marking/: ${done} of ${jobs.length} runs in ${Math.round((performance.now() - begun) / 1000)} s`); await again();
}
