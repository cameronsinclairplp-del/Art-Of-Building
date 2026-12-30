// PHONE=1 npm run walk: does lessons with the phone panel, as the learner does on his phone: 390 by 844, with touch and no PoB.
// For each question it taps "Show me" at every step, makes the changes of the lesson's runs with the controls that "Show me" reached, and compares the numbers at the top with marking/.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, json} from '../site/files.mjs';
import {look} from '../site/look.mjs';
import {inPanel, onSite} from '../../shared/lesson.js';
import {ITEMS, guardianSet} from './walk-items.mjs';

/* How a finger makes each change of a run. tab: where the control stands. at: is this place the one? find: the control, from the page of that place. A new tab of the panel adds its changes here. */
const tick = async (t, on) => { if ((await t.getAttribute('aria-checked') === 'true') !== on) await t.tap(); };
const type = async (box, x) => { await box.fill(String(x)); await box.press('Enter'); };
const choose = async (s, key) => s.selectOption(await s.locator(`option[data-key="${key}"]`).getAttribute('value'));
const row = (pob, name) => pob.locator('[data-at^="gem:"]').filter({has: pob.page().getByRole('checkbox', {name: `Use ${name}`, exact: true})}).first();
const box = (pob, at) => pob.locator(`[data-at="${at}"]`);
/** The page of the group that holds this gem. The learner taps the tiles until he sees it. */
const group = async (pob, name) => { await row(pob, name).waitFor({timeout: await pob.locator('.p-back').count() ? 2500 : 1}).catch(() => {}); if (await row(pob, name).count()) return; while (await pob.locator('.p-back').count()) await pob.locator('.p-back').tap(); const tiles = pob.locator('[data-at^="grp:"]'), n = (await tiles.first().waitFor(), await tiles.count()), main = (await tiles.allTextContents()).findIndex(t => /main skill/i.test(t)); for (const i of [...new Set([Math.max(0, main), ...Array(n).keys()])]) { await tiles.nth(i).tap(); await pob.locator('.p-pane').first().waitFor(); if (await row(pob, name).count()) return; await pob.locator('.p-back').tap(); await tiles.first().waitFor(); } throw new Error(`no group holds ${name}`); };
const gem = f => ({tab: 'Skills', at: (_, place) => /^(gem|grp|socketed):/.test(place), make: async (pob, c) => { await group(pob, c[1]); await f(row(pob, c[1]), c, pob); }});
const DO = {
  config: {tab: 'Config', at: ([, v], place) => place === `set:${v}`, make: async (pob, [, v, x]) => {
    await pob.locator('.p-pane, [data-at^="cfg:"]').first().waitFor();
    if (!await box(pob, `set:${v}`).count()) { const tiles = pob.locator('[data-at^="cfg:"]'); for (let i = 0; i < await tiles.count(); i++) { await tiles.nth(i).tap(); await pob.locator('.p-pane').first().waitFor(); if (await box(pob, `set:${v}`).count()) break; await pob.locator('.p-back').tap(); await tiles.first().waitFor(); } }
    const el = box(pob, `set:${v}`); if (!await el.count()) throw new Error(`PoB does not show the setting ${v} now`); if (await el.locator('select').count()) await choose(el.locator('select'), x); else if (await el.locator('[role=checkbox]').count()) await tick(el.locator('[role=checkbox]'), Boolean(x)); else await type(el.locator('input'), x);
  }},
  custom: {tab: 'Config', at: (_, place) => place === 'mods:1', make: async pob => { if (!await box(pob, 'mods:1').count()) await box(pob, 'cfg:Custom Modifiers').tap(); await tick(box(pob, 'mods:1').locator('[role=checkbox]'), false); }},
  typeModifier: {tab: 'Config', at: (_, place) => /^(mods|cfg:Custom)/.test(place), make: async (pob, [, t]) => { if (!await pob.locator('[data-at^="mods:"]').count()) await box(pob, 'cfg:Custom Modifiers').tap(); const b = pob.locator('[data-at^="mods:"] textarea').first(); await b.fill(t); await b.blur(); }},
  gemOff: gem(r => tick(r.locator('[role=checkbox]'), false)), gemOn: gem(r => tick(r.locator('[role=checkbox]'), true)),
  gemLevel: gem((r, [, name, n]) => type(r.getByLabel(`Level of ${name}`, {exact: true}), n)), gemQuality: gem((r, [, name, n]) => type(r.getByLabel(`Quality of ${name}`, {exact: true}), n)),
  // PoB's window can give another level than the run, and the steps say then which level to type.
  swapGem: gem(async (r, [, , name, level], pob) => {
    const [l, q] = [await r.getByLabel(/^Level of /).inputValue(), await r.getByLabel(/^Quality of /).inputValue()]; await r.locator('.p-name').tap(); await pob.getByRole('button', {name: 'Put another gem here'}).tap(); await pob.getByLabel('Search the gems').fill(name); await pob.locator(`[data-gem="${name}"]`).first().tap(); await quietIn(pob); await group(pob, name); const now = row(pob, name);
    for (const [label, want] of [['Level', String(level ?? l)], ['Quality', q]]) { const b = now.getByLabel(new RegExp(`^${label} of `)); if (await b.inputValue() !== want) { await type(b, want); await quietIn(pob); } }
  }),
  fullDps: {tab: 'Skills', at: (_, place) => /^(gem|grp|full):/.test(place), make: async (pob, [, name, on]) => { await group(pob, name); await tick(pob.locator('[data-at^="full:"] [role=checkbox]').first(), on !== false); }},
  imbued: {tab: 'Skills', at: (_, place) => /^(gem|grp|imbued):/.test(place), make: async (pob, [, slot, name]) => {
    const line = pob.locator('[data-at^="imbued:"]'), tiles = pob.locator('[data-at^="grp:"]', {hasText: slot});
    if (!await line.count()) { const n = await tiles.count(); for (let i = 0; i < n; i++) { await tiles.nth(i).tap(); await line.first().waitFor(); if (!/first|Another/.test(await line.textContent())) break; await pob.locator('.p-back').tap(); await tiles.first().waitFor(); } }
    await line.tap(); await pob.getByLabel('Search the gems').fill(name); await pob.locator(`[data-gem="${name}"]`).first().tap();
  }},
  level: {tab: 'Side bar', at: (_, place) => place === 'level', make: (pob, [, n]) => type(box(pob, 'level').locator('input'), n)},
  // calcs: the steps of the question use the boxes of Calcs. They change only the numbers of Calcs.
  main: {tab: 'Side bar', at: ([, , part], place, calcs) => part && calcs ? /^pick:(Socket Group|Skill Part)$/.test(place) : /^(main:|grp:|gem:)/.test(place), make: async (pob, [, name, part]) => {
    const pick = box(pob, 'pick:Socket Group').locator('select'); if (part && await pick.count() && !await box(pob, 'pick:Skill Part').count()) { await pick.selectOption(await pick.locator('option').evaluateAll((l, n) => l.find(o => o.textContent.includes(n)).value, name)); await quietIn(pob); }
    if (part && await box(pob, 'pick:Skill Part').count()) { await box(pob, 'pick:Skill Part').locator('select').selectOption(String(part - 1)); return 'calcs'; }
    if (!await box(pob, 'main:mainSocketGroup').count()) await home(pob, 'Side bar');
    // One group can hold more than one skill, so the second box chooses among them. PoB shows a single skill as text.
    const groups = box(pob, 'main:mainSocketGroup').locator('select'), has = groups.locator(`option[data-key*="|${name}|"]`), all = await has.evaluateAll(l => l.map(o => o.value)), now = await groups.inputValue(); if (!all.length) throw new Error(`no group of the side bar has ${name}`);
    if (!all.includes(now)) { await groups.selectOption(all[0]); await quietIn(pob); }
    const skills = box(pob, 'main:mainSkill').locator('select'); if (await skills.count()) { await choose(skills, name); await quietIn(pob); }
    if (await box(pob, 'main:mainSkillPart').count()) await box(pob, 'main:mainSkillPart').locator('select').selectOption(String((part ?? 1) - 1));
  }},
  part: {tab: 'Side bar', at: (_, place) => place === 'main:mainSkillPart', make: (pob, [, n]) => box(pob, 'main:mainSkillPart').locator('select').selectOption(String(n - 1))},
  minionSkill: {tab: 'Side bar', at: (_, place) => /^(main:mainSkillMinionSkill|side:|strip)/.test(place), make: async (pob, [, name]) => { if (!await box(pob, 'main:mainSkillMinionSkill').count()) await home(pob, 'Side bar'); await choose(box(pob, 'main:mainSkillMinionSkill').locator('select'), name); }},
};
// A boss is two boxes: "Is the enemy a Boss?" and "Boss Skill Preset". A box that has its value already needs no tap.
DO.boss = {tab: 'Config', at: ([, , preset], place) => place === 'set:enemyIsBoss' || preset && place === 'set:presetBossSkills', make: async (pob, [, boss, preset]) => {
  await DO.config.make(pob, ['config', 'enemyIsBoss', boss]); await quietIn(pob); if (preset) await DO.config.make(pob, ['config', 'presetBossSkills', preset]);
}};
Object.assign(DO, ITEMS);
// The gem of the guardian has a box for its item set, below the main skill.
DO.guardian = {tab: 'Items', at: ITEMS.unique.at, make: async (pob, [, ...names]) => {
  await guardianSet(pob, names); await home(pob, 'Side bar'); const ids = ['mainSocketGroup', 'mainSkill'], was = []; for (const k of ids) { const s = box(pob, `main:${k}`).locator('select'); was.push(await s.count() ? await s.inputValue() : null); }
  await DO.main.make(pob, ['main', 'Animate Guardian']); const set = box(pob, 'main:mainSkillMinion').locator('select'); await set.selectOption(await set.locator('option', {hasText: 'Guardian'}).last().getAttribute('value')); await quietIn(pob);
  for (const [i, k] of ids.entries()) if (was[i] !== null) { const s = box(pob, `main:${k}`).locator('select'); if (await s.count() && await s.inputValue() !== was[i]) { await s.selectOption(was[i]); await quietIn(pob); } }
}};
DO.move = {tab: 'Skills', at: (_, place) => /^(gem|grp|socketed):/.test(place), make: async (pob, [, slot]) => { if (!await pob.locator('[data-at^="socketed:"]').count()) { await home(pob, 'Skills'); await pob.locator('[data-at^="grp:"]', {hasText: /main skill/i}).first().tap(); } await pob.locator('[data-at^="socketed:"] select').first().selectOption({label: slot}); }};
const quietIn = async pob => { await pob.page().waitForTimeout(80); await pob.page().waitForFunction(() => document.querySelector('.p-strip') && !document.querySelector('.p-strip.busy'), null, {timeout: 60000}); };
const near = (x, want) => Math.abs(x - want) <= Math.max(.05, Math.abs(want) * 2e-3);
/** The first page of a tab. */
const home = async (pob, name) => { while (await pob.locator('.p-back').count()) await pob.locator('.p-back').tap(); await pob.getByRole('tab', {name, exact: true}).tap(); };
/** A reading of a run is no change. */
const READS = new Set(['chain', 'line', 'gemLine', 'weight', 'filled', 'gemData', 'ignite', 'minionIncreased', 'pool', 'odds', 'baseType', 'treeDiff']);
const changesOf = run => (run.do ?? []).filter(d => !READS.has(d[0]));

// Lesson 1.5 also does the scroll test and the dead worker, and FAST=1 leaves them out. LANES=4 walks four lessons at the same time, and needs four cores.
export async function phone({browser, SITE, shots, problem, ids}) {
  const ready = json(join(ROOT, 'src/phone/ready.json')), want = ids.length ? ids : ready;
  for (const id of want) if (!ready.includes(id)) problem(`${id} is not in src/phone/ready.json`);
  const jobs = want.filter(id => ready.includes(id)).flatMap(id => (process.env.SCHEME ? [process.env.SCHEME] : ['light', 'dark']).map(scheme => [id, scheme, id === '1.5' && !process.env.FAST]));
  await Promise.all(Array.from({length: Number(process.env.LANES) || 2}, async () => { while (jobs.length) await lesson(...jobs.shift()); }));
  if (!ids.length) await sheets();
  return want.length;

  /** The swap sheet of every lesson that has one shows its Change column, and the menu is one row. */
  async function sheets() {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true}), page = await ctx.newPage(); let n = 0;
    for (const f of readdirSync(join(ROOT, 'content')).filter(f => /^S?\d+\.\d+\.json$/.test(f)).filter(f => json(join(ROOT, 'content', f)).diagram.view === 'sheet')) {
      const id = f.slice(0, -5); n++; await page.goto(`${SITE}#/lesson/${id}/2`); await page.locator('.sheet table').waitFor();
      for (const p of await page.evaluate(look, '.page')) problem(`${id} swap sheet: ${p}`);
      const [last, menu] = await page.evaluate(() => [Math.max(...[...document.querySelectorAll('.sheet td, .sheet thead th')].map(e => e.getBoundingClientRect().right)), document.querySelector('.head').offsetHeight]);
      if (last > 390) problem(`${id}: the swap sheet runs out of the screen`); if (menu > 80) problem(`${id}: the menu has more than one row, ${menu} pixels`);
    }
    console.log(`swap sheets: ${n} lessons`); await ctx.close();
  }

  async function lesson(id, scheme, first) {
    const ctx = await browser.newContext({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true, colorScheme: scheme, reducedMotion: 'reduce', deviceScaleFactor: shots ? 2 : 1}), page = await ctx.newPage(), who = `${id} phone ${scheme}`, t0 = Date.now();
    page.setDefaultTimeout(15000); page.on('console', m => ['error', 'warning'].includes(m.type()) && problem(`${who}: console: ${m.text()}`)); page.on('pageerror', e => problem(`${who}: ${e.message}`));
    await page.addInitScript(() => { const W = Worker; window.Worker = class extends W { constructor(u) { super(u); window.lastWorker = this; } }; });
    let read = [], terms = []; // the numbers at the places that "Show me" reached
    const say = t => problem(`${who}: ${t}`), button = name => page.getByRole('button', {name, exact: true}), tab = name => page.getByRole('tab', {name, exact: true}), view = page.locator('.p-view'), at = a => page.locator(`.pob [data-at="${a.replace(/["\\]/g, '\\$&')}"]`);
    const see = async (name, root = '.pob') => { for (const p of await page.evaluate(look, root)) say(`${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-${name}.png`)}); };
    const quiet = () => page.waitForFunction(() => document.querySelector('.p-strip') && !document.querySelector('.p-strip.busy'), null, {timeout: 60000});
    const strip = () => page.locator('.p-strip button').evaluateAll(l => l.map(b => [b.querySelector('span').textContent, parseFloat(b.querySelector('b').textContent.replace(/,/g, ''))]));
    const l = json(join(ROOT, `src/made/lessons/${id}.json`)), source = json(join(ROOT, `content/${id}.json`)), marks = json(join(ROOT, `marking/${id}.json`)).runs;
    try {
      await page.goto(`${SITE}#/lesson/${id}/4`); await page.getByRole('heading', {name: 'Do this in Path of Building'}).waitFor(); await see('build-card', '.page');
      await button('Open the panel').tap(); await page.locator('.p-strip').waitFor({timeout: 60000}); await see('side');
      const top = await strip(), own = [['Level', Number(await at('level').locator('input').inputValue())]], shows = l.build.see.flatMap(s => [...top, ...own].filter(x => [/^Minion: /, /^Total (?=Life)/].some(w => s.label.startsWith(x[0].replace(w, '')))).slice(0, 1).map(x => [s, x[1]])); if (!shows.length) say(`no number at the top is on the card of the build: ${top.map(x => x[0])}`);
      for (const [s, x] of shows) if (Math.abs(x - Number(s.value.replace(/[^\d.]/g, ''))) > (s.value.startsWith('about') ? Math.max(10, x * 3e-6) : 1)) say(`the panel shows ${s.label} ${x}, and the lesson shows ${s.value}`);
      if (first && scheme === 'light') await tabs({page, say, see, tab, view, at, ctx, back: page.locator('.p-back')});
      for (const [i, q] of l.questions.entries()) await question(i, q.versions[0], source.questions[i].versions[0]);
      if (first) await gone(scheme === 'dark');
      console.log(`${who}: walked in ${Math.round((Date.now() - t0) / 1000)} s`);
    } catch (e) { say(`stopped: ${e.message.split('\n').slice(0, 4).join(' ')}`); if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-stopped.png`)}); }
    await ctx.close();

    /** The numbers at the top against marking/. They are the ones that the question names, so each knows its own number. */
    async function compare(name, key) {
      const m = marks[key], got = await strip(), num = {'Hit DPS': m.minion ? undefined : m.hitDps, 'Effective Hit Pool': m.effectiveHitPool, 'Total Life': m.life, 'Mana Cost per second': m.manaCostPerSecond, 'Mana Regen': m.manaRegenPerSecond, 'Active Minion Limit': m.minion?.limit, 'Combined DPS': m.combinedDps, 'Energy Shield': m.energyShield, 'Total Mana': m.mana, 'Minion: Hit DPS': m.minion?.hitDps, 'Minion: Combined DPS': m.minion?.combinedDps, 'Minion: Total Life': m.minion?.life, 'Phys Max Hit': m.maxHit?.physical, 'Fire Max Hit': m.maxHit?.fire, 'Cold Max Hit': m.maxHit?.cold, 'Lightning Max Hit': m.maxHit?.lightning, 'Chaos Max Hit': m.maxHit?.chaos, 'Elemental Max Hit': m.maxHit?.fire, 'Fire Resistance': m.resist?.fire, 'Cold Resistance': m.resist?.cold, 'Lightning Resistance': m.resist?.lightning, 'Chaos Resistance': m.resist?.chaos}; let seen = 0;
      for (const [label, x] of got) { const want = num[label]; if (want === null || want === undefined) continue; seen++; if (Math.abs(x - want) > Math.max(1, want * 2e-4)) say(`${name}, ${key}: ${label} is ${x}, and marking/ has ${want}`); }
      if (!seen) say(`${name}, ${key}: no number at the top has its number in marking/: ${got.map(x => x[0])}`);
    }
    async function question(i, v, raw) {
      const name = `question ${i + 1}`; await page.goto(`${SITE}#/lesson/${id}/${i + 5}`); await page.getByRole('heading', {level: 2, name: v.ask.replaceAll('**', '')}).waitFor(); if (v.predict) await page.getByLabel('What do you expect?').fill('higher'); await see(`q${i + 1}-card`, '.page');
      const away = onSite, some = v.steps.some(away), card = page.locator('.panelcard'); if (!await card.count()) { if (v.steps.some(t => /\bin PoB\b|\b(Skills|Configuration|Calcs) tab\b/.test(t))) say(`${name}: the card has no panel`); await answer(i, v, true); return; } // steps on another site only
      const text = JSON.stringify(raw), named = new Set([...text.matchAll(/(?:\{|"number":\s*")(\w+)\./g)].map(m => m[1])), code = f => f.replace(/^builds\//, '').replace(/\.xml$/, '');
      const runs = [...Object.entries(raw.runs ?? {}).map(([k, r]) => [`q${i + 1}v1/${k}`, r]), ...Object.entries(source.runs ?? {}).filter(([k]) => named.has(k) && !raw.runs?.[k]).map(([k, r]) => [`lesson/${k}`, r])].map(([key, r]) => ({key, build: code(r.build ?? source.build.file), left: changesOf(r)}));
      const pob = page.locator('.pob'), open = () => pob.getAttribute('data-build'), ring = page.locator('.pob [data-held]');
      const clean = async build => { const b = `build:${build}`; await button('Path of Building').tap(); await home(pob, 'Import'); await at(b).tap(); await page.waitForFunction(x => document.querySelector('.pob')?.dataset.build === x, build, {timeout: 60000}); await quiet(); };
      const own = runs.filter(r => r.left.length), still = raw.answer?.number && Object.values(raw.runs ?? {}).length && Object.values(raw.runs).every(r => !changesOf(r).length), uses = r => new RegExp(`\\b${r.key.split('/')[1]}\\.`).test(raw.answer?.number ?? ''), first = still ? undefined : own.find(uses) ?? own[0]; const calcs = v.steps.some(t => /Calcs tab/.test(t)); let half = some || i % 2, told = false; read = [];
      // “1,300,000 − Combined DPS”: he reads each number, and no page shows the difference.
      const sum = raw.answer?.number; terms = / [-+*/] /.test(sum ?? '') ? [...sum.matchAll(/\b([a-z]\w*)((?:\.\w+)+)/g)].map(([, k, path]) => path.slice(1).split('.').reduce((o, p) => o?.[p], marks[raw.runs?.[k] ? `q${i + 1}v1/${k}` : `lesson/${k}`])) : [];
      // The build of the question before is still open, with its changes. The card must offer the right one.
      {
        const imports = v.steps.some(t => /^Import\b/.test(inPanel(t))), want = v.code ?? l.build.code; await button('Lesson').tap();
        const first = card.getByRole('button', {name: 'Import the build of this question', exact: true}), again = card.getByRole('button', {name: 'Import the build again', exact: true}), b = await first.count() ? first : await again.count() ? again : null;
        if (b) { const was = await open(); await b.tap(); if (b === first) await page.waitForFunction(x => document.querySelector('.pob')?.dataset.build !== x, was, {timeout: 60000}); await quietIn(pob); }
        const got = await pob.getAttribute('data-build'); if (got !== want && !(imports && [l.build.code, ...(v.opens ?? []).map(o => o.code)].includes(got))) say(`question ${i + 1} starts with ${got} open, it needs ${want}, and the card says nothing`);
      }
      // "Keep Eater Beam, and set Lightning Pen to 25." The change of the question before it stands.
      if (first && /\b[Kk]eep\b/.test(v.ask + v.steps[0]) && i) { const had = new Set(Object.values(source.questions[i - 1].versions[0].runs ?? {}).flatMap(changesOf).map(c => JSON.stringify(c))); while (first.left.length > 1 && had.has(JSON.stringify(first.left[0]))) { const c = first.left.shift(); await button('Path of Building').tap(); await home(pob, DO[c[0]].tab); await view.locator('.p-pane, .p-tile').first().waitFor(); await DO[c[0]].make(pob, c); await quietIn(pob); } }
      if (half) await button('Half and half').tap(); else await button('Lesson').tap();
      for (let k = 0; k < v.steps.length; k++) {
        if (away(v.steps[k])) continue; // a step on another site has no "Show me"
        // Half of the questions use the card, and the others the bar at the top of the panel.
        await page.evaluate(() => document.querySelectorAll('[data-ring], [data-held]').forEach(x => { x.removeAttribute('data-ring'); x.removeAttribute('data-held'); }));
        if (half || !k) await page.locator('.steps.show li').nth(k).getByRole('button', {name: /^(Show me|Import)$/}).tap(); else { await button('Next step').tap(); await page.locator('.p-now .p-say').tap(); }
        if (/^Import\b.*\bbuilds?\b/.test(inPanel(v.steps[k]))) { await page.waitForTimeout(150); await quiet(); if (!inPanel(v.steps[k]).replace(/^.*\bimport\b.*?\bbuilds?\b[^.,]*?(?:[.,]\s*(?:and\s+)?|\s+and\s+|$)/i, '')) continue; } // the step ends with its import
        // The ring goes away after a moment, so the walk holds its place.
        await page.waitForFunction(() => { const e = document.querySelector('.pob [data-ring]'); if (e) e.dataset.held = ''; return Boolean(e); }, null, {timeout: /^Import\b/.test(inPanel(v.steps[k])) ? 45000 : 8000}).catch(() => say(`${name}, step ${k + 1}: "Show me" finds nothing for "${v.steps[k]}"`)); if (!await ring.count()) { if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-q${i + 1}-step${k + 1}-nothing.png`)}); continue; }
        const place = await ring.getAttribute('data-at'), seen = await ring.evaluate(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 20)); return Boolean(x && (e.contains(x) || x.contains(e))); }); if (!seen) say(`${name}, step ${k + 1}: ${place} is not in sight`);
        read.push(...await numbers(ring));
        if (/\bhold the pointer|\bhover\b|\bread (the|its|both|“)/i.test(v.steps[k]) && place.startsWith('gem:')) { await ring.locator('.p-name').tap(); const over = page.locator('.p-over'); await over.waitFor(); read.push(...await numbers(over)); await see(`q${i + 1}-step${k + 1}-text`, '.p-over'); await page.keyboard.press('Escape'); await over.waitFor({state: 'detached'}); }
        // A tap on an item shows its text, and the numbers of the build without it.
        if (/\bhold the pointer|\bhover\b|\b(read|look at|count|name|find|compare) /i.test(v.steps[k]) && /^(slot|item|uniq):/.test(place)) { await ring.tap(); const over = page.locator('.p-over'); if (await over.waitFor({timeout: 3000}).then(() => true, () => false)) { await quietIn(pob); read.push(...await numbers(over)); await see(`q${i + 1}-step${k + 1}-text`, '.p-over'); await page.keyboard.press('Escape'); await over.waitFor({state: 'detached'}); } }
        // A tile of Calcs opens its section. One with damage types has a page for each type.
        if (place.startsWith('sec:') && /\b[Rr]ead\b/.test(v.steps[k])) { await see(`q${i + 1}-step${k + 1}-tile`); await ring.tap(); await view.locator('.p-pane').first().waitFor(); read.push(...await numbers(view)); const types = view.locator('.p-kinds button'); for (let t = 0; t < await types.count(); t++) { await types.nth(t).tap(); read.push(...await numbers(view)); } }
        if (process.env.PLACES) console.log(`  ${id} q${i + 1} step ${k + 1}: ${place}   ${v.steps[k]}`);
        await see(`q${i + 1}-step${k + 1}`);
        // The boxes at the top of Calcs change what he reads there, and no number of the build. He sets them as the step says.
        const group = place === 'pick:Socket Group' && /\bgroup with ([^.,“”]+?)[.,]/.exec(v.steps[k])?.[1]; if (group) { const s = ring.locator('select'), n = await s.locator('option').evaluateAll((l, g) => l.find(o => o.textContent.includes(g))?.value, group); if (n !== undefined && await s.inputValue() !== n) { await s.selectOption(n); await quietIn(pob); } }
        if (place === 'pick:Show Minion Stats' && /\bTick\b/.test(v.steps[k])) { const b = ring.getByRole('checkbox'); if (await b.getAttribute('aria-checked') !== 'true') { await b.tap(); await quietIn(pob); } }
        while (first?.left.length && first.build === await open()) {
          const how = DO[first.left[0][0]]; if (!how?.make) { say(`${name}: this walk cannot do ${JSON.stringify(first.left[0])}`); first.left.length = 0; break; }
          if (!how.at(first.left[0], place, calcs)) break;
          const where = await how.make(pob, first.left.shift()); await quietIn(pob); if (!first.left.length) { read.push(...await numbers(pob)); if (where !== 'calcs') await compare(name, first.key); await see(`q${i + 1}-changed`); }
        }
        // The number of the answer stands at the top now. The steps after it can change the build back.
        if (first && !first.left.length && !told && (v.number === undefined || [...read, ...(await strip()).map(x => x[1])].some(x => near(x, v.number)))) { told = true; first.done = true; if (v.number !== undefined && k < v.steps.length - 1) { await answer(i, v); half = 1; await button('Half and half').tap(); } }
      }
      if (first?.left.length && i < 2) say(`${name}, ${first.key}: no step shows the control of ${JSON.stringify(first.left[0])}`);
      // A last step can change a box of Calcs and read a row of another page. He looks for the row.
      if (v.label && calcs && !read.some(x => near(x, v.number))) { await button('Path of Building').tap(); await home(pob, 'Calcs'); await page.getByLabel('Search the calculations').fill(v.label); if (await view.locator('.p-line').first().waitFor({timeout: 3000}).then(() => true, () => false)) read.push(...await numbers(view)); await page.getByLabel('Search the calculations').fill(''); }
      // The other runs of the question, with the same controls but without "Show me". The dark walk looks at the pages only.
      if (scheme === 'light') for (const run of own) if (!run.done) {
        const all = changesOf(runOf(run.key, raw)), set = c => /^(config|boss|custom|typeModifier)$/.test(c[0]), cannot = all.find(c => !DO[c[0]]?.make); if (cannot) { say(`${name}: this walk cannot do ${JSON.stringify(cannot)}`); continue; }
        const make = async list => { await clean(run.build); for (const c of list) { await home(pob, DO[c[0]].tab); await view.locator('.p-pane, .p-tile').first().waitFor(); await DO[c[0]].make(pob, c); await quietIn(pob); } };
        // PoB hides the setting of a gem that is out, and then the setting must come first.
        try { await make(all); } catch (e) { if (!/PoB does not show/.test(e.message)) throw e; await make([...all.filter(set), ...all.filter(c => !set(c))]); }
        await home(pob, 'Side bar'); if (run === first) read.push(...await numbers(pob)); await compare(name, run.key);
      }
      await answer(i, v);
    }
    function runOf(key, raw) { const [where, k] = key.split('/'); return where === 'lesson' ? source.runs[k] : raw.runs[k]; }
    /** Every number that a place shows. */
    async function numbers(place) { return place.evaluate(e => [e.innerText, ...[...e.querySelectorAll('input')].map(x => x.value)].join(' ').replace(/,(?=\d{3})/g, '').match(/-?\d+(\.\d+)?/g)?.map(Number) ?? []); }
    /** "Use in answer" from the numbers at the top. When the answer is another number, he types it. */
    async function answer(i, v, site) {
      const name = `question ${i + 1}`, card = page.locator('[data-answer]'); if (await card.getByText(/^(Right|Here is)/).count()) return;
      const now = await page.locator('.p-strip').count() ? await strip() : [], hit = now.findIndex(([label, x]) => v.number !== undefined && Math.abs(x / v.number - 1) < .02);
      const use = async j => { await button('Path of Building').tap(); if (await page.locator('.p-back').count()) while (await page.locator('.p-back').count()) await page.locator('.p-back').tap(); await page.locator('.p-strip button').nth(j).tap(); await page.locator('.p-toast', {hasText: 'In your answer'}).waitFor(); if (i === 1) await see('toast', '.p-toast'); await button('Lesson').tap(); };
      if (v.number === undefined && !v.choices) { if (!now.length) return; await use(0); const t = await card.getByRole('textbox', {name: 'Your answer'}).inputValue(); if (!t.includes(`${now[0][0]}: `)) say(`${name}: "Use in answer" wrote "${t}"`); return; }
      if (v.choices) { if (now.length) await button('Lesson').tap(); await card.getByRole('button', {name: v.choices[v.choice].replaceAll('**', ''), exact: true}).tap(); }
      else { if (hit >= 0) await use(hit); else { if (!site && !(terms.length ? terms.every(t => [...read, ...now.map(x => x[1])].some(x => near(x, t))) : read.some(x => near(x, v.number)))) say(`${name}: the answer is ${v.number}, and no place that "Show me" reached has it`); if (now.length) await button('Lesson').tap(); await card.locator('.num input').fill(String(v.number)); } await button('Check').tap(); }
      await card.getByText('Right', {exact: false}).first().waitFor({timeout: 5000}).catch(() => say(`${name}: the answer does not pass`)); await see(`q${i + 1}-right`, '.page');
    }
    /** The phone stopped the worker in the background. The panel must come back with the build and its changes. */
    async function gone(busy) {
      if (busy) { // it stops in the middle of a change, so the panel must make the change again. And an old number must not go in the answer.
        const bare = async () => { const again = button('Import the build again'); await button('Lesson').tap(); if (await again.count()) { await again.tap(); await quiet(); await again.waitFor({state: 'detached'}); } await button('Path of Building').tap(); await tab('Items').tap(); await at('slot:Helmet').tap(); await page.locator('.p-over').waitFor(); await button('Take off').tap(); };
        await bare(); await quiet(); const now = JSON.stringify(await strip()); await bare();
        const off = await page.evaluate(() => { const n = document.querySelectorAll('.p-strip button:disabled').length; window.lastWorker.terminate(); document.dispatchEvent(new Event('visibilitychange', {bubbles: true})); return n; }); if (off !== 3) say(`the numbers at the top can go in the answer while PoB works: ${off} of 3 are off`);
        await page.locator('.p-boot').waitFor({timeout: 40000}); await page.locator('.p-strip').waitFor({timeout: 60000}); await quiet(); if (JSON.stringify(await strip()) !== now) say(`a worker that stopped in a change: the panel shows ${JSON.stringify(await strip())}, and it must be ${now}`);
        // The phone on its side: the panel stays, and it has room.
        await page.setViewportSize({width: 844, height: 390}); await page.waitForTimeout(150); await see('flat'); if (await view.evaluate(e => e.clientHeight) < 200) say('on its side the panel has no room'); await button('Half and half').tap(); await page.waitForTimeout(150); await see('flat-half'); return;
      }
      await button('Path of Building').tap(); await tab('Items').tap(); await at('slot:Helmet').tap(); await page.locator('.p-over').waitFor(); await see('item', '.p-over'); await button('Take off').tap(); await quiet(); const was = JSON.stringify(await strip());
      await page.evaluate(() => { window.lastWorker.terminate(); document.dispatchEvent(new Event('visibilitychange', {bubbles: true})); });
      await page.locator('.p-boot').waitFor({timeout: 9000}); await see('boot'); await page.locator('.p-strip').waitFor({timeout: 60000}); await quiet();
      if (JSON.stringify(await strip()) !== was) say(`after a dead worker the panel shows ${JSON.stringify(await strip())}, and before it ${was}`);
      await at('slot:Helmet').tap(); await quiet();
    }
  }

  /** Every tab: its first page and a long page, scrolled to its end with a finger. */
  async function tabs({page, say, see, tab, view, at, ctx, back}) {
    const cdp = await ctx.newCDPSession(page), inside = () => view.evaluate(e => ({y: e.scrollTop, end: e.scrollHeight - e.clientHeight}));
    const scroll = async name => {
      await view.evaluate(e => { e.scrollTop = 0; }); const b = await view.boundingBox(); let was = -1, now = await inside(); if (now.end < 40) { say(`${name} is not a long page, so it proves nothing about scrolling`); return; }
      // A finger, not a wheel: a wheel can scroll what a finger cannot.
      const finger = async () => { const x = b.x + b.width - 8, y = b.y + b.height * .85, touch = (type, dy) => cdp.send('Input.dispatchTouchEvent', {type, touchPoints: type === 'touchEnd' ? [] : [{x, y: y - dy}]}); await touch('touchStart', 0); for (let i = 1; i <= 8; i++) await touch('touchMove', b.height * .09 * i); await touch('touchEnd'); await page.waitForTimeout(120); };
      for (let k = 0; k < 60 && now.y !== was; k++) { was = now.y; await finger(); now = await inside(); }
      if (now.end - now.y > 2) say(`${name} does not scroll to its end: ${now.y} of ${now.end}`);
      const last = await view.evaluate(e => { const v = e.getBoundingClientRect(), k = [...e.querySelectorAll('button, p, .p-pane, .p-tile')].at(-1).getBoundingClientRect(); return k.bottom <= v.bottom + 1; }); if (!last) say(`${name}: its last part stays below the screen`);
      await see(name + '-end');
    };
    await scroll('side');
    await tab('Import').tap(); await view.locator('textarea').waitFor(); await see('Import'); if ((await inside()).end >= 40) await scroll('Import'); // it fits on one screen when the question has few builds
    for (const [name, open] of [['Calcs', () => at('sec:MiscDefences/Other Ailment Defences').tap()], ['Config', () => at('cfg:Enemy Stats').tap()], ['Skills', null], ['Items', null]]) {
      await tab(name).tap(); await view.locator('.p-tile').first().waitFor(); await see(name); if (name !== 'Config') await scroll(name); // the seven tiles of Config fit on one screen
      if (open) { await open(); await view.locator('.p-pane').first().waitFor(); await see(name + '-page'); await scroll(name + '-page'); await back.tap(); await view.locator('.p-tile').first().waitFor(); }
      if (name === 'Calcs') { // one number, one source, and the way back
        await tab('Calcs').tap(); await page.getByLabel('Search the calculations').fill('spell block'); await view.locator('button.p-line').first().tap(); await view.locator('.p-hero').waitFor(); await view.locator('.p-pane').first().waitFor(); await see('Calcs-number'); await scroll('Calcs-number');
        const src = view.locator('button.p-src').first(); await src.tap(); await page.locator('.p-over').waitFor(); await see('Calcs-source', '.p-over'); await page.keyboard.press('Escape'); await page.locator('.p-over').waitFor({state: 'detached'}); await back.tap(); await page.getByLabel('Search the calculations').fill('');
      }
      if (name === 'Skills') { await view.locator('.p-tile').first().tap(); await view.locator('.p-gem').first().waitFor(); await see('Skills-page'); await view.locator('.p-name').first().tap(); await page.locator('.p-over').waitFor(); await see('Skills-gem', '.p-over'); await page.keyboard.press('Escape'); await back.tap(); }
    }
  }
}
