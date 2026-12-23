// npm run walk: opens the built site in a browser and does lessons as the learner, in light and in dark at 1280 pixels.
// npm run walk -- 0.0 3.2     only these lessons (all live lessons without it)
// SITE=https://cameronsinclairplp-del.github.io/Art-Of-Building/ npm run walk     the live site
// SHOTS=folder saves a screenshot of every screen. It needs the browser of a cloud session, so GitHub does not run it.
import {createRequire} from 'node:module';
import {execSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT, json} from './files.mjs';

let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { pw = createRequire(join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright'); }
let server, SITE = process.env.SITE;
if (!SITE) { const {preview} = await import('vite'); server = await preview({root: ROOT, logLevel: 'error', preview: {port: 4900 + Math.floor(Math.random() * 900)}}); SITE = server.resolvedUrls.local[0]; }
const ids = process.argv.slice(2), live = json(join(ROOT, 'src/made/course.json')).live.map(l => l.id).filter(id => !ids.length || ids.includes(id));
const shots = process.env.SHOTS; if (shots) mkdirSync(shots, {recursive: true});
const proxy = process.env.HTTPS_PROXY ? {server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1'} : undefined;
const browser = await pw.chromium.launch({proxy});
// Every window shares one clipboard, so only one window at a time may copy and read.
let turn = Promise.resolve(); const alone = f => { const r = turn.then(f); turn = r.catch(() => {}); return r; };
let bad = 0; const problem = t => { bad++; console.log('PROBLEM ' + t); };

// Runs in the page: text contrast, text outside its box, things on top of each other, and pictures that did not load.
const look = async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
  const out = [], cv = document.createElement('canvas').getContext('2d', {willReadFrequently: true});
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = c => c.slice(0, 3).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), boxes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode, e = n.parentElement; if (!n.data.trim() || !e.checkVisibility({opacityProperty: true, visibilityProperty: true}) || e.closest('[disabled],[aria-disabled=true],script,style')) continue;
    const range = document.createRange(); range.selectNodeContents(n); const r = range.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || e.getBoundingClientRect().width < 2) continue;
    const layers = []; for (let p = e; p; p = p.parentElement) { const b = rgb(getComputedStyle(p).backgroundColor); if (b[3] > 0) { layers.push(b); if (b[3] > .99) break; } }
    let bg = [255, 255, 255]; for (const l of layers.reverse()) bg = bg.map((v, i) => v * (1 - l[3]) + l[i] * l[3]);
    const f = rgb(getComputedStyle(e).color), fg = bg.map((v, i) => v * (1 - f[3]) + f[i] * f[3]), [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x), ratio = (a + .05) / (b + .05);
    if (ratio < 4.5) out.push(`contrast ${ratio.toFixed(1)} on "${n.data.trim().slice(0, 40)}"`);
    if (r.right > innerWidth + 1 || r.left < -1) out.push(`text outside the page: "${n.data.trim().slice(0, 40)}"`);
    boxes.push([r, n.data.trim().slice(0, 30), e]);
  }
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, s, x] = boxes[i], [b, t, y] = boxes[j]; if (x.contains(y) || y.contains(x) || x.parentElement === y.parentElement && getComputedStyle(x).display === 'inline') continue;
    if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 3 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 5) out.push(`"${s}" lies on "${t}"`);
  }
  for (const b of document.querySelectorAll('button, input, textarea')) { const c = b.closest('.astryx-card'); if (c && b.checkVisibility() && b.getBoundingClientRect().right > c.getBoundingClientRect().right - 8) out.push(`a control runs out of its card: "${b.textContent.slice(0, 40)}"`); }
  for (const i of document.images) if (!i.naturalWidth) out.push('a picture did not load: ' + i.src);
  document.querySelectorAll('.nopic').forEach(i => out.push('a picture did not load: ' + i.getAttribute('aria-label')));
  return [...new Set(out)];
};

async function walk(id, scheme) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage(), who = `${id} ${scheme}`;
  page.setDefaultTimeout(15000);
  page.on('console', m => m.type() === 'error' && problem(`${who}: console: ${m.text()}`)); page.on('pageerror', e => problem(`${who}: ${e.message}`));
  const say = t => problem(`${who}: ${t}`), button = name => page.getByRole('button', {name, exact: true}), clip = () => page.evaluate(() => navigator.clipboard.readText());
  const see = async name => { for (const p of await page.evaluate(look)) say(`${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `${id}-${scheme}-${name}.png`), fullPage: true}); };
  const has = async (t, name) => { await page.getByText(t).first().waitFor({timeout: 5000}).catch(() => say(`${name}: "${t}" does not show`)); };
  const l = json(join(ROOT, `src/made/lessons/${id}.json`));
  try {
    await page.goto(SITE); await page.getByRole('heading', {name: 'Art of Building'}).waitFor(); await see('home');
    await page.goto(`${SITE}#/lesson/${id}/1`); await page.getByRole('heading', {level: 1, name: l.idea.sentence.replaceAll('**', '')}).waitFor();
    for (let n = 1; n <= 11; n++) {
      if (n === 1) { // Both "I'm stuck" buttons.
        await page.getByText('I’m stuck', {exact: true}).last().click(); await page.getByLabel('What confuses you?').fill('A test of the walker');
        await see('01-stuck');
        const t = await alone(async () => { await button('Copy for Claude').click(); await has('Copied. Paste', 'stuck'); return clip(); });
        for (const x of [`lesson ${id}`, 'A test of the walker', `#/lesson/${id}/1`]) if (!t.includes(x)) say(`the text for Claude has no "${x}"`);
        await button('Save for the builder').click(); await has('Saved for the learner report.', 'stuck');
      }
      if (n === 2) { // Every control of the diagram: move it, and its sentence must show.
        for (const [k, c] of l.diagram.controls.entries()) {
          const first = Number(l.diagram.start.split('-')[k]), want = c.options.map((o, i) => [o, i]).filter(([, i]) => i !== first);
          if (c.kind === 'choose') for (const [o] of want) { await button(o.label).click(); if (o.say) await has(o.say.replace(/\*\*|\[|\]\([^)]*\)/g, '').slice(0, 30), 'diagram'); }
          else if (c.kind === 'switch') { await page.getByRole('switch', {name: c.label}).click({force: true}); const o = c.options[1 - first]; if (o.say) await has(o.say.replace(/\*\*|\[|\]\([^)]*\)/g, '').slice(0, 30), 'diagram'); }
          else { await page.getByRole('slider', {name: c.label}).focus(); for (let i = first; i < c.options.length - 1; i++) await page.keyboard.press('ArrowRight'); }
          await see(`02-control-${k + 1}`);
        }
      }
      if (n === 4) { const code = await alone(async () => { await button('Copy build code').click(); await has('Copied.', 'build'); return clip(); }); if (code.length < 1000) say('the build code is not in the clipboard'); }
      if (n === 5 || n === 6) {
        const v = l.questions[n - 5].versions[0];
        if (v.predict) await page.getByLabel('What do you expect?').fill('less');
        const box = page.getByRole('textbox', {name: v.label ? (v.steps.some(t => t.includes('](http')) ? v.label : `${v.label} in PoB`) : 'Your answer'});
        if (v.number !== undefined) { await box.fill(String(v.number * 1.5 + 7)); await button('Check').click(); } else await button(v.choices.find((_, i) => i !== v.choice)).click();
        await has('Not yet.', `question ${n - 4}`); await see(`0${n}-wrong`);
        if (v.number !== undefined) { await box.fill(String(Math.abs(v.number) < 10 ? Number(v.number.toPrecision(3)) : Math.round(v.number * 10) / 10)); await box.press('Enter'); } else await button(v.choices[v.choice]).click();
        await has('Right.', `question ${n - 4}`);
      }
      if (n >= 7 && n <= 9) await page.getByRole('textbox', {name: 'Your answer'}).fill(`Reason ${n - 4}, because of the number.`);
      if (n === 10) {
        const t = await alone(async () => { await button('Copy answers for Claude').click(); await has('Copied. Paste', 'marking'); return clip(); });
        for (const x of ['Reason 3', 'Reason 4', 'Reason 5', 'MARKING RULES', 'Answer key', `LESSON ${id}`]) if (!t.includes(x)) say(`the copied answers have no "${x}"`);
        await page.getByLabel('Score code from Claude').fill(`${id}-RHW`); await button('Save the code').click(); await has(`Your score: ${id}-RHW`, 'score code');
      }
      await see(String(n).padStart(2, '0')); await button(n < 11 ? 'Next' : 'Finish the lesson').click();
      // The next screen must be drawn before the walk types in it. If not, the words go into the screen that leaves.
      if (n < 11) await page.waitForFunction(([i, k]) => location.hash === `#/lesson/${i}/${k}` && document.querySelector('.prog .count')?.textContent?.startsWith(`${k} of`), [id, n + 1]);
    }
    await page.getByRole('heading', {name: 'The 14 topics'}).waitFor(); await see('home-after');
    const t = await alone(async () => { await button('Learner report').click(); await has('Copied.', 'report'); return clip(); });
    for (const x of ['A test of the walker', 'RHW', `${id} question 4`]) if (!t.includes(x)) say(`the learner report has no "${x}"`);
    // The backup must bring everything back.
    const code = await alone(async () => { await button('Back up progress').click(); await page.waitForTimeout(300); return clip(); }); await page.evaluate(() => localStorage.clear()); await page.reload();
    await page.getByLabel('Backup code').fill(code); await button('Restore progress').click(); await has('Your progress is back.', 'backup');
    if (!(await page.evaluate(() => localStorage.getItem('art-of-building') || '')).includes('RHW')) say('the backup did not bring the score back');
  } catch (e) { say(`stopped: ${e.message.split('\n').slice(0, 4).join(' ')}`); if (shots) await page.screenshot({path: join(shots, `${id}-${scheme}-stopped.png`)}); }
  await ctx.close();
}

// The pages around the lessons, the old addresses, and a warm-up from a finished lesson.
async function pages(scheme) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage();
  page.on('console', m => m.type() === 'error' && problem(`pages ${scheme}: console: ${m.text()}`)); page.on('pageerror', e => problem(`pages ${scheme}: ${e.message}`));
  try {
    for (const p of ['decks', 'cases', 'guide', 'glossary', 'sources']) { await page.goto(`${SITE}#/${p}`); await page.locator('.band h1').waitFor(); for (const x of await page.evaluate(look)) problem(`${p} ${scheme}: ${x}`); if (shots) await page.screenshot({path: join(shots, `page-${scheme}-${p}.png`), fullPage: true}); }
    await page.goto(`${SITE}#/decks`); await page.getByRole('button', {name: 'Copy for Quizlet'}).first().click(); await page.getByText(/^Copied \d+ cards/).waitFor({timeout: 8000});
    if (live.length > 1) { // A finished lesson gives the next one a warm-up, with version 2 of a question that he missed.
      const [old, now] = live, l = json(join(ROOT, `src/made/lessons/${old}.json`)), v = l.questions[1].versions[1], miss = {tries: ['1'], mark: 'W'}, ok = {tries: ['1'], mark: 'R'};
      await page.evaluate(([id, a]) => localStorage.setItem('art-of-building', JSON.stringify({done: {[id]: 1}, answers: {[id]: a}})), [old, [ok, miss]]);
      await page.goto(`${SITE}#/lesson/${now}`); await page.reload(); await page.getByRole('heading', {level: 1, name: v.ask.replaceAll('**', '')}).waitFor({timeout: 8000});
      if (v.predict) await page.getByLabel('What do you expect?').fill('less');
      if (v.number !== undefined) { await page.locator('.num input').fill(String(v.number)); await page.getByRole('button', {name: 'Check', exact: true}).click(); } else await page.getByRole('button', {name: v.choices[v.choice], exact: true}).click();
      await page.getByText('Right, first try.').waitFor({timeout: 5000}); for (const x of await page.evaluate(look)) problem(`warm-up ${scheme}: ${x}`); if (shots) await page.screenshot({path: join(shots, `page-${scheme}-warm-up.png`), fullPage: true});
      await page.getByRole('button', {name: 'Next', exact: true}).click(); await page.waitForFunction(i => location.hash === `#/lesson/${i}/1`, now);
      console.log(`warm-up works in ${scheme}`);
    }
    if (scheme === 'light') for (const old of ['starter/choose-the-core.html', 'cases/case-01.html', 'decks/00-choose-the-core.txt', 'topics/1.txt', 'topics/14.txt']) { const r = await page.request.get(SITE + old); if (!r.ok()) problem(`${old} answers ${r.status()}`); }
  } catch (e) { problem(`pages ${scheme} stopped: ${e.message.split('\n')[0]}`); }
  await ctx.close();
}

const jobs = [() => pages('light'), () => pages('dark'), ...live.flatMap(id => ['light', 'dark'].map(s => () => walk(id, s)))];
await Promise.all(Array.from({length: 4}, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); await server?.close();
console.log(bad ? `${bad} PROBLEMS` : `WALK READY: ${live.length} lesson${live.length === 1 ? '' : 's'} at ${SITE}`);
process.exit(bad ? 1 : 0);
