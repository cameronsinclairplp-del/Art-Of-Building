// The item window: every box of PoB for the open item, the boxes that PoB opens over it, and the numbers of marking/ after each kind of change that this window makes.
import {buildCode, cases, lessons, markingOf} from '../../site/files.mjs';
import {runsOf} from '../../../shared/lesson.js';
import {runsOfCase} from '../../../shared/case.js';

const KINDS = ['setLine', 'base', 'variant', 'catalyst', 'sockets'];
/** Every run of marking/ that only changes an item in this window, once for each build and change. A normal test does one run of each kind for each of the two guides. ALL=1 does all of them, and RUNS=ssf-92 those with this text. */
const jobs = (() => {
  const all = new Map(), file = f => f.startsWith('builds/') ? f : `builds/${f}`;
  for (const [id, runs] of [...lessons().map(l => [l.lesson.id, runsOf(l.lesson)]), ...cases().map(c => [c.study.id, runsOfCase(c.study)])])
    for (const [k, r] of Object.entries(runs)) if (r.do?.length && r.do.every(c => KINDS.includes(c[0]))) all.set(file(r.build) + JSON.stringify(r.do), {build: file(r.build), change: r.do, get want() { return markingOf(id)?.runs[k]; }});
  const seen = new Set(), news = j => j.change.map(([k, , x, y, z]) => `${/ssf/.test(j.build)} ${k === 'setLine' ? `${!x ? 'new' : y ? 'other' : 'no'} ${z ?? ''}` : k}`).filter(k => !seen.has(k) && seen.add(k)).length;
  return [...all.values()].filter(j => process.env.RUNS ? (j.build + JSON.stringify(j.change)).includes(process.env.RUNS) : process.env.ALL || news(j)).sort((a, b) => a.build < b.build ? -1 : a.build > b.build ? 1 : 0);
})();
let first = true;
export default async function ({build, ask, ok, same, side, plain, rows}) {
  const text = s => s.text.map(plain).join('\n'), craft = () => ask('craft'), item = async slot => (await ask('items')).slots.find(s => s.slot === slot), box = (s, k) => s.box?.boxes.find(b => b.k === k);
  const back = (r, what, to = side, b = build) => { for (const [i, n] of ['damage', 'pool', 'life'].entries()) same(r.strip[i].now, to.strip[i].now, `${b} ${what}: the ${n} goes back`); };
  /** Searches a list, and takes the choice that has the text want. */
  const pick = async (k, words, want) => { const l = await ask('craftList', k, words), x = l.list.find(x => x.text === want) ?? l.list.find(x => x.text.toLowerCase().includes(want.toLowerCase())); if (!x) throw new Error(`${k} has no choice ${want} for ${words}`); await ask('editItem', k, x.text, x.n); return x.text; };
  /** Writes a text in PoB's box of "Edit...", as the learner does. */
  const write = async f => { await ask('editItem', 'editDisplayItem'); await ask('editItem', 'edit', f(box(await craft(), 'edit').value)); const s = await craft(); ok(!s.box.wrong, `${build}: PoB cannot read ${box(s, 'edit').value}`); await ask('editItem', 'save'); };

  // Each worn item: its boxes, its text, and a save without a change.
  const worn = (await ask('items')).slots.filter(s => s.id); let moved = 0;
  for (const w of worn) {
    await ask('openItem', w.id); const s = await craft(), what = `${build}, ${w.name}`; ok(s.open && s.id === w.id && !s.changed && s.save === 'Save' && !s.slots && !s.box && text(s).includes(w.title), `${what}: the window is ${JSON.stringify(s).slice(0, 200)}`);
    const all = [...s.boxes.filter(b => !b.at.startsWith('craft:link:')), ...s.affixes, ...s.lines, ...s.affixes.flatMap(a => a.roll ?? [])]; ok(all.every(b => b.label && !/[\^]|: *$/.test(b.label)) && new Set(all.map(b => b.at)).size === all.length, `${what}: a box has no clean label or a name twice: ${JSON.stringify(all.map(b => [b.at, b.label]))}`);
    for (const b of [...s.affixes.flatMap(a => a.roll ?? []), ...s.lines.filter(l => l.type === 'slider')]) {
      const stops = await ask('craftRoll', b.k); ok(stops.length && stops.some(x => x.text === b.value), `${what}: no stop of ${b.at} says ${b.value}`); if (stops.length < 2) continue;
      for (const x of [moved % 3 ? stops[moved * 7 % stops.length] : stops.at(-1)]) {
        await ask('editItem', b.k, x.val); const t = await craft(), n = [...t.lines, ...t.affixes.flatMap(a => a.roll ?? [])].find(x => x.at === b.at); moved++;
        ok(n.value === x.text && (!x.tier || n.tier === x.tier), `${what}: the slider ${b.at} says ${n.value}, and the page says ${x.text}`); 
        // PoB adds two affixes of one stat together in the text.
        const shape = l => l.replace(/[\d.]+/g, '#'), lone = l => t.affixes.filter(a => a.roll && String(a.roll.value).split(' / ').some(m => shape(m) === shape(l))).length === 1; if (b.at.startsWith('craft:roll:')) ok(x.text.split(' / ').every(l => !lone(l) || text(t).includes(l)), `${what}: the item does not have ${x.text}`);
      }
    }
    back(await ask('shutItem'), `after ${w.title}`);
  }
  ok(moved > 10, `${build}: only ${moved} moves of a slider`);
  for (const w of worn.filter(w => w.group === 'worn').slice(0, 2)) { await ask('openItem', w.id); back(await ask('saveItem'), `${w.title} saved with no change`); await ask('undoItems'); }
  ok(!(await craft()).open, `${build}: the window stays open after Save`);

  // An affix with its list, its search and its texts. The change reaches the build only at Save, and Ctrl+Z takes it back.
  const weapon = worn.find(w => w.slot === 'Weapon 1'); await ask('openItem', weapon.id); let s = await craft(); const a = s.affixes.find(b => b.roll);
  if (a) {
    const l = await ask('craftList', a.k, ''); ok(l.list[0].text === 'None' && l.list.length > 5 && l.list.some(x => x.sel && x.text === a.value) && l.list.slice(1).every(x => /Level: \d/.test(x.sub)), `${build}: the list of ${a.at} is ${JSON.stringify(l).slice(0, 300)}`);
    const x = l.list.find(x => !x.sel && x.n > 1), tip = (await ask('craftTip', a.k, x.n)).map(plain); ok(tip[0] === x.text && tip.length > 3, `${build}: PoB says nothing about ${x.text}`); ok(!(await ask('craftList', a.k, 'zzzz')).list.length && (await ask('craftList', a.k, '')).list.length === l.list.length, `${build}: the search stays`);
    ok((await ask('craftTip', a.roll.k)).some(l => /^\^7Affix: /.test(l)), `${build}: the slider has no text`);
    await ask('editItem', a.k, 'None', 1); s = await craft(); ok(s.changed && s.affixes.find(b => b.at === a.at).value === 'None' && !s.affixes.find(b => b.at === a.at).roll, `${build}: ${a.at} does not go`); back(await ask('side'), 'before Save');
    await ask('saveItem'); await ask('openItem', weapon.id); ok((await craft()).affixes.find(b => b.at === a.at).value === 'None', `${build}: Save does not reach the build`); await ask('shutItem'); back(await ask('undoItems'), 'Ctrl+Z after Save');
  }
  // "Craft item...", then a slot for it.
  await ask('newItem'); s = await craft(); ok(!s.open && s.box.title === 'Craft Item' && ['rarity', 'type', 'base', 'save'].every(k => box(s, k)), `${build}: Craft item has ${JSON.stringify(s.box)}`);
  await ask('editItem', 'rarity', 'Magic'); await ask('editItem', 'type', 'Sceptre'); await pick('base', 'shadow', 'Shadow Sceptre'); ok((await ask('craftTip', 'base', 1)).length > 5, `${build}: a base has no text`); await ask('editItem', 'save'); s = await craft();
  ok(s.open && !s.box && s.save === 'Add to build' && s.name === 'Shadow Sceptre' && s.affixes.map(x => x.at).join() === 'craft:prefix:1,craft:suffix:1' && s.slots.some(x => x.slot === 'Weapon 1'), `${build}: the new item is ${JSON.stringify(s).slice(0, 300)}`);
  const gem = await pick(s.affixes[0].k, 'lightning spell gems', 'Level of all Lightning Spell Skill Gems'); ok(text(await craft()).includes(gem), `${build}: the prefix is not on the item`); await ask('saveItem', 'Weapon 1'); ok(/Shadow Sceptre/.test((await item('Weapon 1')).name), `${build}: Weapon 1 has ${(await item('Weapon 1')).name}`); back(await ask('undoItems'), 'Ctrl+Z after a new item');
  // An item of PoB's list and one from text, with PoB's own words about a wrong text.
  await ask('openUnique', 'Mageblood, Heavy Belt'); s = await craft(); ok(s.rarity === 'UNIQUE' && s.name === 'Mageblood, Heavy Belt' && text(s).includes('Equipping this item in Belt will give you'), `${build}: the unique item is ${text(s).slice(0, 200)}`);
  await ask('openText', 'Rarity: RARE\nTest Loop\nAmethyst Ring\nImplicits: 0\n+30 to maximum Life'); s = await craft(); ok(s.name === 'Test Loop, Amethyst Ring' && s.slots.map(x => x.slot).join() === 'Ring 1,Ring 2', `${build}: the item from text is ${s.name}`);
  await ask('editItem', 'editDisplayItem'); await ask('editItem', 'edit', 'abc'); s = await craft(); ok(s.box.wrong?.[0].includes('The item is invalid.') && !box(s, 'save').on, `${build}: PoB takes a wrong text`); await ask('editItem', 'cancel');
  // The other boxes of PoB on this item: each one opens, does its work and closes.
  await ask('editItem', 'displayItemAddCustom'); await ask('editItem', 'source', 'Custom'); await ask('editItem', 'custom', '15% increased Cast Speed'); await ask('editItem', 'save'); s = await craft(); ok(s.custom.length === 1 && text(s).includes('15% increased Cast Speed'), `${build}: the line of Add modifier is not there`); await ask('editItem', s.custom[0].k); ok(!(await craft()).custom.length, `${build}: Remove leaves the line`);
  await ask('editItem', 'displayItemAddCustom'); ok(box(await craft(), 'source').value === 'Crafting Bench', `${build}: Add modifier starts with ${box(await craft(), 'source').value}`); const bench = await pick('modSelect', 'cold chaos resistance', 'to Cold and Chaos Resistances'); ok((await ask('craftTip', 'modSelect', 2)).length, `${build}: a line of the bench has no text`); await ask('editItem', 'save'); ok((await craft()).custom[0]?.kind.startsWith('Crafted'), `${build}: ${bench} is not on the item`);
  await ask('editItem', 'displayItemCorrupt'); const vaal = (await ask('craftList', 'implicit1', '')).list[1]; await ask('editItem', 'implicit1', vaal.text, vaal.n); ok((await ask('craftTip', 'save')).map(plain).includes('Corrupted'), `${build}: PoB does not show the corrupted item`); await ask('editItem', 'save'); ok(text(await craft()).includes('Corrupted'), `${build}: the item is not corrupted`);
  await ask('openItem', (await item('Amulet')).id); await ask('editItem', 'displayItemAnoint'); const notables = await ask('craftList', 'notableDB', 'crackling speed'); ok(notables.list[0]?.text === 'Crackling Speed' && notables.list[0].sub.includes('Cast Speed'), `${build}: the notables are ${JSON.stringify(notables.list.slice(0, 2))}`);
  ok((await ask('craftTip', 'notableDB', 1)).some(l => plain(l).startsWith('Anointing Crackling Speed')), `${build}: a notable has no numbers`); await ask('editItem', 'notableDB', 'Crackling Speed', 1); ok(box(await craft(), 'save').label === 'Anoint Crackling Speed', `${build}: the button says ${box(await craft(), 'save').label}`); await ask('editItem', 'save'); ok(text(await craft()).includes('Allocates Crackling Speed'), `${build}: the amulet has no oil`);
  await ask('openItem', (await item('Boots')).id); await ask('editItem', 'displayItemEnchant'); const e = (await ask('craftList', 'enchantment', '')).list[1]; await ask('editItem', 'enchantment', e.text, e.n); await ask('editItem', 'save'); ok(text(await craft()).includes(e.text), `${build}: the boots do not have ${e.text}`);
  await ask('openText', 'Rarity: RARE\nTest Hand\nSorcerer Gloves\nEater of Worlds Item\nItem Level: 85\nImplicits: 0\n+30 to maximum Life'); await ask('editItem', 'displayItemAddImplicit'); await ask('editItem', 'source', 'Eater of Worlds'); const group = await pick('modGroupSelect', 'lightning exposure', 'Lightning Exposure'), mod = (await ask('craftList', 'modSelect', '')).list.at(-1); ok(/Lightning/.test(group), `${build}: the type is ${group}`); await ask('editItem', 'modSelect', mod.text, mod.n); await ask('editItem', 'save'); ok(/Inflict Lightning Exposure on Hit/.test(text(await craft())), `${build}: the gloves do not have ${mod.text}`);
  // An open box closes when he goes back from it, and Cancel leaves the build as it was.
  await ask('editItem', 'displayItemCorrupt'); await ask('editItem', 'shut'); ok(!(await craft()).box, `${build}: the box stays open`); back(await ask('shutItem'), 'Cancel');

  if (!first) return; first = false;
  // Every run of marking/ that this window can do, on its own build, as the learner does it: with PoB's boxes where they reach the line, and with "Edit..." for the rest.
  const bare = l => l.replace(/\{.*?\}/g, ''), how = {box: 0, edit: 0}, skipped = []; let open = '', fresh, done = 0;
  /** M.setLine of tools/engine/engine.lua: changes, adds or deletes one line under "Implicits:". */
  const line = (raw, part, to, where) => {
    let n = 0, seen = false; const out = [];
    for (const l of raw.split('\n')) {
      if (part && !n && seen && bare(l).includes(part)) { n = 1; if (to) out.push((l.match(/^\{(crafted|fractured)\}/)?.[0] ?? '') + to); else if (where === 'implicit') { const i = out.findIndex(x => x.startsWith('Implicits: ')); out[i] = `Implicits: ${parseInt(out[i].slice(11)) - 1}`; } }
      else if (l.startsWith('Implicits: ')) { seen = true; if (!part && where === 'implicit') { out.push(`Implicits: ${parseInt(l.slice(11)) + 1}`, to); n = 1; } else out.push(l); } else out.push(l);
    }
    if (!part && where !== 'implicit') { out.push(to); n = 1; } ok(n, `no line with ${part} in ${raw}`); return out.join('\n');
  };
  /** The text of an item on another base type: its name, the implicit lines of the new one, and no line that PoB works out itself. */
  const implicits = new Map();
  const lead = async (name, kind) => { if (!implicits.has(name)) {
    await ask('newItem'); for (const t of (await ask('craftList', 'type', kind)).list) { await ask('editItem', 'type', t.text, t.n); const b = (await ask('craftList', 'base', name)).list.find(b => b.text === name); if (b) { await ask('editItem', 'base', name, b.n); break; } }
    ok(box(await craft(), 'base').value === name, `PoB has no base ${name} for ${kind}`); await ask('editItem', 'save'); await ask('editItem', 'editDisplayItem'); const [, n, rest] = box(await craft(), 'edit').value.match(/Implicits: (\d+)\n?([^]*)/); implicits.set(name, rest.split('\n').slice(0, Number(n)));
  } return implicits.get(name); };
  const rebase = (raw, name, was, own) => { const all = raw.split('\n'), i = all.findIndex(l => l.startsWith('Implicits: ')), n = parseInt(all[i].slice(11)), enchant = l => l.includes('{enchant}'); let left = own.length; const kept = all.slice(i + 1, i + 1 + n).filter(l => enchant(l) || left-- <= 0);
    const next = [...kept.filter(enchant), ...name.lines, ...kept.filter(l => !enchant(l))]; return [...all.slice(0, i).map(l => l === was ? name.name : l).filter(l => !/^(LevelReq|Armour|Evasion|Energy ?Shield|Ward)/.test(l)), `Implicits: ${next.length}`, ...next, ...all.slice(i + 1 + n)].join('\n'); };
  for (const j of jobs) {
    const what = `${j.build} ${JSON.stringify(j.change)}`.slice(0, 260), w = j.want; if (!w) { skipped.push(what); continue; }
    if (open !== j.build) { open = j.build; fresh = await ask('load', buildCode(j.build)); }
    let r, saves = 0; const byText = new Set();
    for (const [kind, slot, x, y, z] of j.change) {
      const it = await item(slot); let s;
      if (kind === 'variant') { await ask('openUnique', x); await pick('displayItemVariant', y, y); await ask('saveItem', slot); saves++; continue; }
      const [now, own] = kind === 'base' ? [await lead(x, it.kind), await lead(it.baseName, it.kind)] : []; await ask('openItem', it.id); s = await craft();
      if (kind === 'base') { await write(t => rebase(t, {name: x, lines: now}, it.baseName, own)); how.edit++; }
      else if (kind === 'catalyst') { const c = s.boxes.find(b => b.at === 'craft:catalyst'), t = c.list.find(l => l.startsWith(x)); await ask('editItem', c.k, t); await ask('editItem', 'displayItemCatalystQualityEdit', y ?? 20); ok((await craft()).boxes.find(b => b.at === 'craft:catalyst').value === t, `${what}: the catalyst`); how.box++; }
      else if (kind === 'sockets') { const want = [...x.matchAll(/(\w)([- ]?)/g)]; ok(s.boxes.filter(b => /^craft:socket:\d/.test(b.at)).length === want.length, `${what}: the item has other sockets`); for (const [i, m] of want.entries()) { await ask('editItem', `displayItemSocket${i + 1}`, m[1]); if (want[i + 1]) await ask('editItem', `displayItemLink${i + 1}`, m[2] === '-'); } how.box++; }
      else {
        // A line of an affix goes with "None", and a roll of the same affix goes with its slider.
        const a = z !== 'implicit' && x && s.affixes.find(b => b.roll?.value.includes(x) && !b.roll.value.includes(' / ')), stop = a && y && (await ask('craftRoll', a.roll.k)).find(t => t.text === y);
        
        // A box makes PoB write the lines of the affixes again, so the line of an "Edit..." before it would go.
        if (byText.has(slot)) { await write(t => line(t, x, y, z)); how.edit++; } else if (a && !y) { await ask('editItem', a.k, 'None', 1); how.box++; } else if (stop) { await ask('editItem', a.roll.k, stop.val); how.box++; } else { byText.add(slot); await write(t => line(t, x, y, z)); how.edit++; }
      }
      r = await ask('saveItem'); saves++;
    }
    r = await ask('side'); done++;
    if (!w.minion) same(r.strip[0].now, w.hitDps, what); same(r.strip[1].now, w.effectiveHitPool, `${what}, the pool`); same(r.strip[2].now, w.life, `${what}, the life`); rows(r, w, what);
    if (w.minion) { const x = r.rows.find(q => /^Hit DPS/.test(plain(q[0]))); ok(x && Math.abs(parseFloat(plain(x[1]).replace(/,/g, '')) - w.minion.hitDps) <= Math.max(1, w.minion.hitDps * 2e-4), `${what}: the minion has ${x && plain(x[1])}, and marking/ has ${w.minion.hitDps}`); }
    for (let i = 0; i < saves; i++) r = await ask('undoItems'); back(r, `Ctrl+Z after ${JSON.stringify(j.change).slice(0, 120)}`, fresh, j.build);
  }
  console.log(`  marking/: ${done} of ${jobs.length} runs. ${how.box} changes with the boxes, ${how.edit} with "Edit...". Not done: ${skipped.join('; ') || 'none'}`);
}
