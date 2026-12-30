// How a finger makes the item changes of a run, for tools/phone/walk.mjs. The names in data-at are in docs/STEPS.md, "Step 32. Items".
import {readdirSync, readFileSync} from 'node:fs';
import {buildName} from '../../shared/lesson.js';
const box = (pob, at) => pob.locator(`[data-at="${at}"]`), page = pob => pob.page(), over = pob => page(pob).locator('.p-over');
export const quietIn = async pob => { await page(pob).waitForTimeout(80); await page(pob).waitForFunction(() => document.querySelector('.p-strip') && !document.querySelector('.p-strip.busy'), null, {timeout: 60000}); };
const top = async pob => { while (await pob.locator('.p-back').count()) await pob.locator('.p-back').tap(); await pob.getByRole('tab', {name: 'Items', exact: true}).tap(); await box(pob, 'slot:Helmet').waitFor(); };
const foot = (pob, name) => over(pob).locator('footer').getByRole('button', {name, exact: true});
/** Opens the item of a slot over the page. */
const tile = async (pob, slot) => { await top(pob); await box(pob, `slot:${slot}`).tap(); await over(pob).waitFor(); };
/** The item in the item window, then the text box of "Edit...". change gets the text of PoB and gives the new one. */
async function text(pob, slot, change) {
  await tile(pob, slot); await foot(pob, 'Edit').tap(); await edit(pob, change);
}
async function edit(pob, change) {
  await box(pob, 'craft:edit').tap(); const t = box(pob, 'craft:text').locator('textarea'); await t.waitFor(); await t.fill(change(await t.inputValue()));
  await box(pob, 'craft:text').locator('.p-go').tap(); await quietIn(pob); await save(pob);
}
async function save(pob) { const b = box(pob, 'craft:save'); await b.tap(); await b.waitFor({state: 'detached'}); await quietIn(pob); }

/** E.setLine of tools/engine/engine.lua: one line of the text of an item. */
export function withLine(raw, part, line, where) {
  const out = []; let n = 0, seen = false;
  for (const l of raw.replace(/\n+$/, '').split('\n')) {
    if (part && !n && seen && l.replace(/\{.*?\}/g, '').includes(part)) {
      n = 1; if (line) out.push((/^\{crafted\}|^\{fractured\}/.exec(l)?.[0] ?? '') + line);
      else if (where === 'implicit') { const i = out.findIndex(x => /^Implicits: /.test(x)); out[i] = `Implicits: ${out[i].match(/\d+/)[0] - 1}`; }
    } else if (/^Implicits: /.test(l)) { seen = true; if (!part && where === 'implicit') { out.push(`Implicits: ${Number(l.match(/\d+/)[0]) + 1}`, line); n = 1; } else out.push(l); } else out.push(l);
  }
  if (!part && where !== 'implicit') { out.push(line); n = 1; }
  if (!n) throw new Error(`no line on the item with: ${part}`);
  return out.join('\n');
}

const words = s => s.replace(/’/g, "'").split(', ')[0];
/** Every place that can stand for a slot, a list or the item window: a step names one of them, and the change follows. */
const any = (_, place) => /^(slot|item|items|uniq|other|craft|flask|tab|itemset|build):?/.test(place);
/** The list of uniques: search, and tap the name. */
async function find(pob, name) { await top(pob); await box(pob, 'items:unique').tap(); await page(pob).getByLabel('Search the uniques').fill(words(name)); const at = box(pob, `uniq:${words(name)}`).first(); await at.waitFor(); await at.tap(); await over(pob).waitFor(); }
/** Puts the item on. An item with more than two places has a page for them. With no slot, the first place counts. */
async function putOn(pob, slot) {
  const o = over(pob), put = slot ? o.locator(`[data-at="put:${slot}"]`) : o.locator('[data-at^="put:"]').first(), more = o.locator('[data-at="items:put"]'); await put.or(more).first().waitFor();
  if (await put.count()) await put.tap(); else { await more.tap(); await box(pob, `put:${slot}`).tap(); } await quietIn(pob);
}
/** An item from its text, as he copied it in the game. */
async function paste(pob, slot, raw) { await top(pob); await box(pob, 'items:paste').tap(); await page(pob).getByLabel('The text of an item').fill(raw); await page(pob).getByRole('button', {name: 'Read this item'}).tap(); await over(pob).waitFor(); await putOn(pob, slot); }

/** The implicit lines of a base type, from PoB's own files. */
const BASES = '/opt/aob/pob/src/Data/Bases/';
/** One list for each base type of that name: PoB has three rings that are called Two-Stone Ring. */
const implicits = name => { const all = readdirSync(BASES).flatMap(f => readFileSync(BASES + f, 'utf8').split(/^(?=itemBases\[)/m)).filter(t => t.startsWith(`itemBases["${name}"]`)).map(t => (/^\timplicit = "(.*)",$/m.exec(t)?.[1] ?? '').split('\\n').filter(Boolean)); if (!all.length) throw new Error(`PoB has no base type ${name}`); return all; };
const shape = l => l.replace(/\{.*?\}/g, '').replace(/\([^()]*\)/g, '#').replace(/\d+\.?\d*/g, '#');
/** E.base of tools/engine/engine.lua: another base type with its own implicit lines, and no line for the old defences. */
export function withBase(raw, old, name) {
  const own = new Set(implicits(old).flat().map(shape)), all = [...implicits(name)[0]], out = []; let left = 0, at = -1;
  for (const l of raw.trimEnd().split('\n').map(x => x.trimEnd())) {
    if (left) { left--; if (!own.has(shape(l))) all.push(l); } else if (l === old) out.push(name);
    else if (/^Implicits: /.test(l)) { left = Number(l.match(/\d+/)[0]); at = out.push(l) - 1; } else if (!/^(Armour|Evasion|Energy ?Shield|Ward)/.test(l)) out.push(l);
  }
  out.splice(at, 1, `Implicits: ${all.length}`, ...all); return out.join('\n');
}
/** The base type stands in one of the first lines, below the name of a rare item. */
const TYPES = () => new Set(readdirSync(BASES).flatMap(f => [...readFileSync(BASES + f, 'utf8').matchAll(/itemBases\["(.*?)"\]/g)].map(m => m[1]))), baseOf = raw => { const all = TYPES(); return raw.split('\n').slice(0, 5).find(l => all.has(l)); };
const pick = async (pob, at, key) => { const s = box(pob, at).locator('select'), page = box(pob, at).and(pob.locator('button.p-line')); await s.or(page).first().waitFor(); if (await page.count()) { await page.tap(); const l = pob.locator('[data-mod]'), want = pob.locator(`[data-mod="${key}"]`); await l.first().waitFor(); await want.tap(); await quietIn(pob); return; } await s.selectOption(await s.locator('option').evaluateAll((l, k) => l.find(o => o.dataset.key === k || o.dataset.key?.startsWith(`${k} `) || o.textContent.startsWith(k)).value, key)); await quietIn(pob); };

export const ITEMS = {
  takeOff: {make: async (pob, [, slot]) => { await tile(pob, slot); await foot(pob, 'Take off').tap(); }},
  takeOffJewel: {make: async (pob, [, name]) => { await top(pob); await pob.locator('[data-at^="slot:"]', {hasText: name}).first().tap(); await over(pob).waitFor(); await foot(pob, 'Take off').tap(); }},
  unique: {make: async (pob, [, slot, name]) => { await find(pob, name); await putOn(pob, slot); }},
  equip: {make: (pob, [, slot, raw]) => paste(pob, slot, raw)},
  borrow: {make: async (pob, [, slot, file, from]) => {
    await top(pob); await box(pob, 'items:other').tap(); const chip = pob.locator('.p-view').getByRole('button', {name: buildName(file).replace(/^the /, ''), exact: true}), row = box(pob, `other:${from ?? slot}`); await chip.or(pob.locator('[data-at^="other:"]').first()).first().waitFor();
    if (await chip.count()) await chip.tap(); await quietIn(pob); await row.tap(); await over(pob).waitFor(); await putOn(pob, slot);
  }},
  setLine: {make: (pob, [, slot, part, line, where]) => text(pob, slot, raw => withLine(raw, part, line, where))},
  base: {make: (pob, [, slot, name]) => text(pob, slot, raw => withBase(raw, baseOf(raw), name))},
  variant: {make: async (pob, [, slot, name, form]) => { await find(pob, name); await foot(pob, 'Open it').tap(); await pick(pob, 'craft:variant', form); await pick(pob, 'craft:slot', slot); await save(pob); }},
  catalyst: {make: async (pob, [, slot, kind, n]) => { await tile(pob, slot); await foot(pob, 'Edit').tap(); await pick(pob, 'craft:catalyst', kind); const q = box(pob, 'craft:catalyst:quality').locator('input'); await q.fill(String(n ?? 20)); await q.press('Enter'); await quietIn(pob); await save(pob); }},
  sockets: {make: async (pob, [, slot, colours]) => { await tile(pob, slot); await foot(pob, 'Edit').tap(); await box(pob, 'craft:socket:1').waitFor(); for (const [i, c] of colours.split('-').entries()) { const s = box(pob, `craft:socket:${i + 1}`).locator('select'); if (await s.evaluate(e => e.selectedOptions[0].dataset.key) !== c) await pick(pob, `craft:socket:${i + 1}`, c); } await save(pob); }},
  flaskOn: {make: async (pob, [, slot]) => { await top(pob); const t = box(pob, `flask:${slot}`); if (await t.getAttribute('aria-checked') !== 'true') await t.tap(); }},
  flaskOff: {make: async (pob, [, slot]) => { await top(pob); const t = box(pob, `flask:${slot}`); if (await t.getAttribute('aria-checked') !== 'false') await t.tap(); }},
};
/** A change of an item needs the item window, or the tile of that same item, or a list that has it. */
const own = ([, slot], place) => /^(craft|item|uniq|items|other|build):/.test(place) || place === `slot:${slot}`;
for (const [k, x] of Object.entries(ITEMS)) { x.tab = 'Items'; x.at = /^(setLine|base|catalyst|sockets)$/.test(k) ? own : any; }

/** A new item set with the uniques of the guardian, and then her own set again. */
export async function guardianSet(pob, names) {
  await top(pob); const set = box(pob, 'itemset').locator('select'), own = await set.inputValue();
  await box(pob, 'itemset:manage').tap(); await box(pob, 'itemset:new').tap(); await box(pob, 'itemset:name').fill('Guardian'); await box(pob, 'itemset:save').tap(); await quietIn(pob);
  for (const n of names) { await find(pob, n); await putOn(pob); }
  await top(pob); await set.selectOption(own); await quietIn(pob);
}
