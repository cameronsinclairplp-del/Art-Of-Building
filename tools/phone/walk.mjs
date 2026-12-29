// PHONE=1 npm run walk: does lessons with the phone panel, as the learner does on his phone: 390 by 844, with touch and no PoB.
// For each question it taps "Show me" at every step, makes the changes of the lesson's runs with the controls that "Show me" reached, and compares the numbers at the top with marking/.
import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, json} from '../site/files.mjs';
import {look} from '../site/look.mjs';

/* How a finger makes each change of a run. at: where the control stands. A new tab of the panel adds its changes here. */
const DO = {
  config: {at: (_, v) => `set:${v}`, make: async (el, [, , x]) => {
    if (await el.locator('select').count()) { const s = el.locator('select'); await s.selectOption(await s.locator(`option[data-key="${x}"]`).getAttribute('value')); }
    else if (await el.locator('[role=checkbox]').count()) { const t = el.locator('[role=checkbox]'); if ((await t.getAttribute('aria-checked') === 'true') !== Boolean(x)) await t.tap(); }
    else { await el.locator('input').fill(String(x)); await el.locator('input').press('Enter'); }
  }},
  custom: {at: () => 'mods:1', make: el => el.locator('[role=checkbox]').tap()},
};

// FAST=1 leaves out the scroll test and the dead worker.
export async function phone({browser, SITE, shots, problem, ids}) {
  const ready = json(join(ROOT, 'src/phone/ready.json')), want = ids.length ? ids : ready;
  for (const id of want) if (!ready.includes(id)) problem(`${id} is not in src/phone/ready.json`);
  const jobs = want.filter(id => ready.includes(id)).flatMap((id, i) => ['light', 'dark'].map(scheme => [id, scheme, i === 0 && !process.env.FAST]));
  await Promise.all([0, 1].map(async () => { while (jobs.length) await lesson(...jobs.shift()); }));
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
    let read = []; // the numbers at the places that "Show me" reached
    const say = t => problem(`${who}: ${t}`), button = name => page.getByRole('button', {name, exact: true}), tab = name => page.getByRole('tab', {name, exact: true}), view = page.locator('.p-view'), at = a => page.locator(`.pob [data-at="${a.replace(/["\\]/g, '\\$&')}"]`);
    const see = async (name, root = '.pob') => { for (const p of await page.evaluate(look, root)) say(`${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-${name}.png`)}); };
    const quiet = () => page.waitForFunction(() => document.querySelector('.p-strip') && !document.querySelector('.p-strip.busy'), null, {timeout: 60000});
    const strip = () => page.locator('.p-strip button').evaluateAll(l => l.map(b => [b.querySelector('span').textContent, parseFloat(b.querySelector('b').textContent.replace(/,/g, ''))]));
    const l = json(join(ROOT, `src/made/lessons/${id}.json`)), source = json(join(ROOT, `content/${id}.json`)), marks = json(join(ROOT, `marking/${id}.json`)).runs;
    try {
      await page.goto(`${SITE}#/lesson/${id}/4`); await page.getByRole('heading', {name: 'Do this in Path of Building'}).waitFor(); await see('build-card', '.page');
      await button('Open the panel').tap(); await page.locator('.p-strip').waitFor({timeout: 60000}); await see('side');
      const see4 = l.build.see.find(s => s.label === 'Hit DPS'), dps = (await strip())[0][1]; if (see4 && Math.abs(dps - Number(see4.value.replace(/,/g, ''))) > 1) say(`the panel shows ${dps}, and the lesson shows ${see4.value}`);
      if (first && scheme === 'light') await tabs({page, say, see, tab, view, at, ctx, back: page.locator('.p-back')});
      for (const [i, q] of l.questions.entries()) await question(i, q.versions[0], source.questions[i].versions[0]);
      if (first) await gone(scheme === 'dark');
      console.log(`${who}: walked in ${Math.round((Date.now() - t0) / 1000)} s`);
    } catch (e) { say(`stopped: ${e.message.split('\n').slice(0, 4).join(' ')}`); if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-stopped.png`)}); }
    await ctx.close();

    async function question(i, v, raw) {
      const name = `question ${i + 1}`; await page.goto(`${SITE}#/lesson/${id}/${i + 5}`); await page.getByRole('heading', {level: 2, name: v.ask.replaceAll('**', '')}).waitFor(); if (v.predict) await page.getByLabel('What do you expect?').fill('higher'); await see(`q${i + 1}-card`, '.page');
      const text = JSON.stringify(raw), named = new Set([...text.matchAll(/(?:\{|"number":\s*")(\w+)\./g)].map(m => m[1]));
      const runs = [...Object.entries(source.runs ?? {}).filter(([k]) => named.has(k) && !raw.runs?.[k]).map(([k, r]) => [`lesson/${k}`, r]), ...Object.entries(raw.runs ?? {}).map(([k, r]) => [`q${i + 1}v1/${k}`, r])];
      const own = runs.filter(([, r]) => r.do?.length); if (!own.length) own.push(runs[0] ?? ['', {do: []}]);
      for (const [n, [key, run]] of own.entries()) {
        const again = button('Import the build again'), other = button('Import the build of this question'); for (const b of [other, again]) if (await b.count() && !v.steps.some(t => /^Import\b/.test(t))) { await b.tap(); await quiet(); await other.or(again).waitFor({state: 'detached'}); break; }
        let half = (i + n) % 2, told = false; read = []; const left = [...run.do ?? []]; if (half) await button('Half and half').tap(); else await button('Lesson').tap();
        for (let k = 0; k < v.steps.length; k++) {
          // Half of the questions use the card, and the others the bar at the top of the panel.
          await page.evaluate(() => document.querySelectorAll('[data-ring]').forEach(x => x.removeAttribute('data-ring')));
          if (half || !k) await page.locator('.steps.show li').nth(k).getByRole('button', {name: /^(Show me|Import)$/}).tap(); else { await button('Next step').tap(); await page.locator('.p-now .p-say').tap(); }
          if (/^Import\b/.test(v.steps[k])) { await page.waitForFunction(b => !document.querySelector('.p-other') && document.querySelector('.p-strip:not(.busy)'), null, {timeout: 60000}); await quiet(); continue; }
          const ring = page.locator('.pob [data-ring]'); await ring.waitFor({timeout: 6000}).catch(() => say(`${name}, step ${k + 1}: "Show me" finds nothing for "${v.steps[k]}"`)); if (!await ring.count()) { if (shots) await page.screenshot({path: join(shots, `phone-${id}-${scheme}-q${i + 1}-step${k + 1}-nothing.png`)}); continue; }
          const place = await ring.getAttribute('data-at'), seen = await ring.evaluate(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.left + r.width / 2, r.top + Math.min(r.height / 2, 20)); return Boolean(x && (e.contains(x) || x.contains(e))); }); if (!seen) say(`${name}, step ${k + 1}: ${place} is not in sight`);
          read.push(...await ring.evaluate(e => [e.textContent, ...[...e.querySelectorAll('input')].map(x => x.value)].join(' ').replace(/,(?=\d{3})/g, '').match(/-?\d+(\.\d+)?/g)?.map(Number) ?? []));
          if (process.env.PLACES) console.log(`  ${id} q${i + 1} step ${k + 1}: ${place}   ${v.steps[k]}`);
          if (n === 0) await see(`q${i + 1}-step${k + 1}`);
          while (left.length) {
            const how = DO[left[0][0]]; if (!how) { say(`${name}: this walk cannot do ${JSON.stringify(left[0])}`); left.length = 0; break; }
            if (how.at(...left[0]) !== place) break;
            await how.make(ring, left.shift()); await page.waitForTimeout(80); await quiet();
            // The numbers after the last change are the numbers of the run.
            if (!left.length) { const m = marks[key], got = await strip(); for (const [j, x] of [m.minion ? null : m.hitDps, m.effectiveHitPool, m.life].entries()) if (x !== null && x !== undefined && Math.abs(got[j][1] - x) > Math.max(1, x * 2e-4)) say(`${name}, ${key}: ${got[j][0]} is ${got[j][1]}, and marking/ has ${x}`); if (n === 0) await see(`q${i + 1}-changed`); }
          }
          // The number of the answer stands at the top now. The steps after it can change the build back.
          if (!left.length && run.do?.length && !told) { told = true; if (n === 0 && v.number !== undefined && k < v.steps.length - 1) { await answer(i, v); half = 1; await button('Half and half').tap(); } }
        }
        if (left.length) say(`${name}, ${key}: no step shows the control of ${JSON.stringify(left[0])}`);
      }
      await answer(i, v);
    }
    /** "Use in answer" from the numbers at the top. When the answer is another number, he types it. */
    async function answer(i, v) {
      const name = `question ${i + 1}`, card = page.locator('[data-answer]'); if (await card.getByText(/^(Right|Here is)/).count()) return;
      const now = await page.locator('.p-strip').count() ? await strip() : [], hit = now.findIndex(([label, x]) => label === v.label && v.number !== undefined && Math.abs(x / v.number - 1) < .02);
      const use = async j => { await button('Path of Building').tap(); if (await page.locator('.p-back').count()) while (await page.locator('.p-back').count()) await page.locator('.p-back').tap(); await page.locator('.p-strip button').nth(j).tap(); await page.locator('.p-toast', {hasText: 'In your answer'}).waitFor(); if (i === 1) await see('toast', '.p-toast'); await button('Lesson').tap(); };
      if (v.number === undefined && !v.choices) { await use(0); const t = await card.getByRole('textbox', {name: 'Your answer'}).inputValue(); if (!t.includes(`${now[0][0]}: `)) say(`${name}: "Use in answer" wrote "${t}"`); return; }
      if (v.choices) { await button('Lesson').tap(); await card.getByRole('button', {name: v.choices[v.choice], exact: true}).tap(); }
      else { if (hit >= 0) await use(hit); else { if (!read.some(x => Math.abs(x - v.number) <= Math.max(.05, Math.abs(v.number) * 2e-3))) say(`${name}: the answer is ${v.number}, and no place that "Show me" reached has it`); await button('Lesson').tap(); await card.locator('.num input').fill(String(v.number)); } await button('Check').tap(); }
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
