// npm run walk: opens the built site in a browser and does lessons as the learner, in light and in dark at 1280 pixels.
// npm run walk -- 0.0 3.2 C1 T1  only these lessons, case studies and topic checks (all live ones without it). The SSF section has S1.1, SC1 and TS1.
// SITE=https://cameronsinclairplp-del.github.io/Art-Of-Building/ npm run walk     the live site
// PHONE=1 npm run walk -- 1.5  the phone panel at 390 by 844 with touch, in every lesson of src/phone/ready.json: tools/phone/walk.mjs
// SHOTS=folder saves a screenshot of every screen. It needs the browser of a cloud session, so GitHub does not run it.
import {createRequire} from 'node:module';
import {execSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {isSsf} from '../../shared/lesson.js';
import {ROOT, json, allTopics, allCases} from './files.mjs';
import {look} from './look.mjs';

let pw; try { pw = createRequire(import.meta.url)('playwright'); } catch { pw = createRequire(join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright'); }
let server, SITE = process.env.SITE;
if (!SITE) { const {preview} = await import('vite'); server = await preview({root: ROOT, logLevel: 'error', preview: {port: 5100 + Math.floor(Math.random() * 700)}}); SITE = server.resolvedUrls.local[0]; } // Chromium refuses the ports 5060 and 5061.
const ids = process.argv.slice(2), map = json(join(ROOT, 'src/made/course.json')), only = id => !ids.length || ids.includes(id), live = map.live.map(l => l.id).filter(only), studies = allCases(map).map(c => c.id).filter(only);
const shots = process.env.SHOTS; if (shots) mkdirSync(shots, {recursive: true});
const proxy = process.env.HTTPS_PROXY ? {server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1'} : undefined;
const browser = await pw.chromium.launch({proxy});
// Every window shares one clipboard, so only one window at a time may copy and read.
let turn = Promise.resolve(); const alone = f => { const r = turn.then(f); turn = r.catch(() => {}); return r; };
let bad = 0; const problem = t => { bad++; console.log('PROBLEM ' + t); };

// The first word button of a page: a click opens the meaning of the Glossary, and a second click closes it. Then the same with the keyboard.
async function tryWord(page, say, see) {
  const b = page.locator('.word').first(), t = (await b.textContent()).toLowerCase(), note = page.getByRole('note');
  const press = {'a click': () => b.click(), 'the Enter key': async () => { await b.focus(); await page.keyboard.press('Enter'); }};
  for (const [how, act] of Object.entries(press)) {
    await act(); const open = await note.textContent({timeout: 3000}).catch(() => '');
    if (!map.terms.some(x => t.replace(/^orbs of /, 'orb of ').startsWith(x.name.toLowerCase()) && open === `${x.name}: ${x.meaning}`)) say(`${how} on the word "${t}" opens "${open}"`);
    if (how === 'a click') await see('word');
    await act(); if (await note.count()) say(`a second time, ${how} does not close the word "${t}"`);
  }
}

/** The cause cards of one position, as the learner sees them: each tile that moved has “Why?”, and “Why?” leaves at least one part with a bar for that number. */
async function causes(page, d, n, i, say, see) {
  const view = page.locator('.view'), why = view.locator('.cause'), count = await why.count();
  if (count && !await view.locator('.item .part').count()) { say('it moves a number, and no card shows'); return; }
  for (let k = 0; k < count; k++) {
    const name = (await why.nth(k).getAttribute('aria-label')).replace(/^Why did | move\?$/g, ''), t = d.show.findIndex(s => s.label.replaceAll('**', '') === name);
    await why.nth(k).click(); if (!await view.locator(`.part:not(.pale) .moves .l${t}`).count()) say(`“Why?” on “${name}” finds no part with a bar`);
    // A number that went up needs a part that raises it. The card of two builds puts the old thing back, so its bars go the other way.
    const kind = await view.locator('.item').getAttribute('data-kind'), up = await why.nth(k).getAttribute('data-way') === 'up', bars = await view.locator(`.part:not(.pale) .moves .l${t} b`).allTextContents();
    if (kind !== 'plain' && !bars.some(b => b.startsWith('+') === (kind === 'build' ? !up : up))) say(`“Why?” on “${name}” says ${bars.join(', ')}, and the number went ${up ? 'up' : 'down'}`);
    await why.nth(k).click();
  }
  // A long card shows its six largest parts first. The button shows the others.
  const more = view.locator('.more'); if (await more.count()) { const few = await view.locator('.item .part').count(); await see(`02-short-${n + 1}-${i + 1}`); await more.click(); const each = await view.locator('.item .part').count(), said = Number(/\d+/.exec(await more.textContent())[0]); if (each !== few + said) say(`the button for the smaller parts says ${said}, and ${each - few} more show`); }
  // Each small button opens its card. The bright card and the last control go together again after that.
  const picks = view.locator('.picks button'); for (let k = 0; k < await picks.count(); k++) { await picks.nth(k).click(); if (await picks.nth(k).getAttribute('aria-pressed') !== 'true') say(`the small button ${k + 1} does not open its card`); }
  if (await view.locator('.item .part').count()) await see(`02-card-${n + 1}-${i + 1}`);
}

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
    let word = false;
    for (let n = 1; n <= 11; n++) {
      // The answer box of question 2 is grey until he writes what he expects, so write it before the word test looks at the screen.
      if (!word && await page.locator('.word').count()) { word = true; const expect = page.getByLabel('What do you expect?'); if (await expect.count()) await expect.fill('less'); await tryWord(page, say, see); }
      if (n === 1) { // Both "I'm stuck" buttons.
        await page.getByText('I’m stuck', {exact: true}).last().click(); await page.getByLabel('What confuses you?').fill('A test of the walker');
        await see('01-stuck');
        const t = await alone(async () => { await button('Copy for Claude').click(); await has('Copied. Paste', 'stuck'); return clip(); });
        for (const x of [`lesson ${id}`, 'A test of the walker', `#/lesson/${id}/1`]) if (!t.includes(x)) say(`the text for Claude has no "${x}"`);
        await button('Save for the builder').click(); await has('Saved for the learner report.', 'stuck');
      }
      if (n === 2) { // Every control of the diagram: move it, and its sentence must show. Then its cause cards, on a wide page and on a phone.
        const d = l.diagram, first = d.start.split('-').map(Number), told = o => o.say?.replace(/\*\*|\[|\]\([^)]*\)/g, '').slice(0, 30);
        const to = async (k, i) => { const c = d.controls[k];
          if (c.kind === 'choose') await page.getByRole('group', {name: c.label, exact: true}).getByRole('button', {name: c.options[i].label, exact: true}).click();
          else if (c.kind === 'switch') await page.getByRole('switch', {name: c.label}).click({force: true});
          else { await page.getByRole('slider', {name: c.label}).focus(); await page.keyboard.press('Home'); for (let j = 0; j < i; j++) await page.keyboard.press('ArrowRight'); } };
        for (const [k, c] of d.controls.entries()) {
          for (const i of c.options.keys()) if (i !== first[k]) { await to(k, i); if (c.options[i].say) await has(told(c.options[i]), 'diagram');
            if (d.cards) await causes(page, d, k, i, t => say(`the diagram, “${c.options[i].label}” of “${c.label}”: ${t}`), see); }
          await see(`02-control-${k + 1}`);
        }
        if (d.cards || d.view === 'pool') { // Each card alone, and each list of modifiers, from the start of the diagram, at the width of a phone.
          await page.setViewportSize({width: 390, height: 844});
          for (const [k, c] of d.controls.entries()) for (const i of c.options.keys()) if (i !== first[k]) { const back = button('Back to the start'); if (await back.count()) await back.click(); await to(k, i); await page.evaluate(() => scrollTo(0, 0)); await see(`02-phone-${k + 1}-${i + 1}`); }
          await page.setViewportSize({width: 1280, height: 900});
        }
      }
      if (n === 4) { const code = await alone(async () => { await button('Copy build code').click(); await has('Copied.', 'build'); return clip(); }); if (code.length < 1000) say('the build code is not in the clipboard'); }
      if (n === 5 || n === 6) {
        const v = l.questions[n - 5].versions[0];
        await page.getByRole('heading', {level: 2, name: v.ask.replaceAll('**', '')}).waitFor(); if (!await page.locator('.qagain').count()) say(`question ${n - 4}: the question does not stand above the answers`);
        if (v.about) await has('What this asks:', `question ${n - 4}`);
        if (v.predict) await page.getByLabel('What do you expect?').fill('less');
        const box = page.getByRole('textbox', {name: v.label ? (v.steps.some(t => t.includes('](http')) ? v.label : `${v.label} in PoB`) : 'Your answer'});
        if (v.number !== undefined) { await box.fill(String(v.number * 1.5 + 7)); await button('Check').click(); } else await button(v.choices.find((_, i) => i !== v.choice)).click();
        await has('Not yet.', `question ${n - 4}`); await see(`0${n}-wrong`);
        if (v.number !== undefined) { await box.fill(String(Math.abs(v.number) < 10 ? Number(v.number.toPrecision(3)) : Math.round(v.number * 10) / 10)); await box.press('Enter'); } else await button(v.choices[v.choice]).click();
        await has('Right.', `question ${n - 4}`);
      }
      if (n >= 7 && n <= 9) await page.getByRole('heading', {level: 2, name: l.questions[n - 5].versions[0].ask.replaceAll('**', '')}).waitFor();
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
    if (id === 'S1.1' && !word) say('no screen has a word button');
    // A lesson of the SSF section goes back to the page of the section.
    if (isSsf(id)) { await page.getByRole('heading', {level: 2, name: 'The six topics'}).waitFor(); await see('ssf-after'); await page.goto(`${SITE}#/`); }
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

// A case study: each question wrong first, or shown, or right, then the results. The old saved form of the answers must still open.
async function study(id, scheme) {
  const c = json(join(ROOT, `src/made/cases/${id}.json`)), ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage(), who = `${id} ${scheme}`;
  page.setDefaultTimeout(15000); page.on('console', m => m.type() === 'error' && problem(`${who}: console: ${m.text()}`)); page.on('pageerror', e => problem(`${who}: ${e.message}`));
  const say = t => problem(`${who}: ${t}`), button = name => page.getByRole('button', {name, exact: true}), saved = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), c.store), clip = () => page.evaluate(() => navigator.clipboard.readText());
  const see = async name => { for (const p of await page.evaluate(look)) say(`${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `${id}-${scheme}-${name}.png`), fullPage: true}); };
  const copied = (name, want) => alone(async () => { await button(name).first().click(); await page.getByText(/^Copied/).first().waitFor(); const t = await clip(); for (const w of want) if (!t.includes(w)) say(`"${name}" leaves out "${w.slice(0, 50)}"`); });
  const at = i => page.waitForFunction(h => location.hash === h, `#/case/${id}/${i}`);
  try {
    await page.goto(`${SITE}#/case/${id}`); await page.getByRole('heading', {level: 1, name: c.title}).waitFor(); await see('00');
    await alone(async () => { await button('Copy build code').click(); await page.getByText('Copied.').first().waitFor(); if ((await clip()).length < 1000) say('the build code is too short'); });
    await button('Start question 1').click();
    for (const [i, q] of c.questions.entries()) {
      const name = String(i + 1).padStart(2, '0'), type = async xs => { for (const [j, x] of xs.entries()) await page.locator('.num input').nth(j).fill(String(x)); await button('Check').click(); }, wrong = q.choices?.findIndex((_, j) => j !== q.choice);
      await at(i + 1); await page.getByRole('heading', {level: 2, name: q.ask}).waitFor(); if (!(await page.locator('.qagain').textContent())?.includes(q.ask)) say(`question ${i + 1}: the question does not stand above the answers`);
      if (await page.locator('.why').count()) say(`question ${i + 1} shows its reason too early`);
      if (i % 3) { // wrong first, then right or shown
        if (q.numbers) await type(q.numbers.map(n => n.number * 1.1)); else await button(q.choices[wrong]).click();
        await page.getByText('Not yet.').waitFor(); if (i === 1) await see(name + '-hint');
        if (i % 3 === 2) await button('Show the answer').click(); else if (q.numbers) await type(q.numbers.map(n => n.number)); else await button(q.choices[q.choice]).click();
      } else if (q.numbers) await type(q.numbers.map(n => n.number * 1.015)); else await button(q.choices[q.choice]).click();
      await page.getByText(['Right, first try.', 'Right.', 'Here is the answer.'][i % 3], {exact: true}).waitFor(); await see(name);
      if (!i) { await page.getByText('I’m stuck').click(); await page.getByLabel('What confuses you?').fill('the ignite'); await copied('Copy for Claude', [q.ask, 'What confuses me: the ignite', c.marking.build]); }
      await button(i + 1 < c.questions.length ? 'Next question' : 'See your results').click();
    }
    const first = c.questions.filter((_, i) => i % 3 === 0).length;
    await page.getByRole('heading', {level: 1, name: `You got ${first} of ${c.questions.length} on the first try`}).waitFor();
    await page.getByLabel('Your answer 1').fill('Reap fails the check'); await page.getByLabel('Your answer 2').fill('Heralds and block'); await see('99');
    await copied('Copy answers for Claude', ['My answer: Reap fails the check', 'My answer: Heralds and block', `${id}-RH`, c.marking.facts[0]]);
    await page.getByLabel('Score code from Claude').fill(`${id}-RH`); await button('Save the code').click(); await page.getByText(`Your score: ${id}-RH`).waitFor();
    // The form of the first page: {at, done, first, tried, w}. It must open at the same question, with the same answers.
    const old = {at: 2, done: {0: 1, 1: 1}, first: {0: true, 1: false}, tried: {1: [0]}, w: ['my first answer', '']};
    await page.evaluate(([k, o]) => localStorage.setItem(k, JSON.stringify(o)), [c.store, old]); await page.goto(`${SITE}#/case/${id}`); await page.reload();
    await page.getByRole('heading', {level: 2, name: c.questions[2].ask}).waitFor(); // Two answers are done. A written answer fills a box too, when it has one.
    if (await page.locator('.mapbox.on').count() !== (c.written[0].box ? 3 : 2)) say('the saved answers do not fill the map');
    if (JSON.stringify(await saved()) !== JSON.stringify(old)) say(`the saved answers changed: ${JSON.stringify(await saved())}`);
    await page.goto(`${SITE}#/case/${id}/${c.questions.length + 1}`); if (await page.getByLabel('Your answer 1').inputValue() !== 'my first answer') say('a saved written answer is gone');
    await page.goto(`${SITE}#/`); await page.getByRole('button', {name: 'Back up progress'}).waitFor(); let code;
    await alone(async () => { await button('Back up progress').click(); await page.getByText('Copied.').first().waitFor(); code = await clip(); });
    await page.evaluate(() => localStorage.clear()); await page.reload(); await page.getByLabel('Backup code').fill(code); await button('Restore progress').click(); await page.getByText('Your progress is back.').waitFor();
    if ((await saved())?.w[0] !== 'my first answer') say('the backup code loses the answers');
    await page.goto(`${SITE}#/case/${id}/${c.questions.length + 1}`); await button('Clear my answers and start again').click(); await button('Click again to clear everything').click(); await button('Start question 1').waitFor();
    if (Object.keys((await saved()).done).length) say('the answers are not cleared');
    console.log(`${who}: walked`);
  } catch (e) { say(`stopped: ${e.message.split('\n')[0]}`); if (shots) await page.screenshot({path: join(shots, `${id}-${scheme}-stopped.png`)}).catch(() => {}); }
  await ctx.close();
}

// The starter lesson, opened at its old address.
async function starter(scheme) {
  const t = json(join(ROOT, 'content/starter.json')), ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage(), who = `starter ${scheme}`;
  page.setDefaultTimeout(15000); page.on('console', m => m.type() === 'error' && problem(`${who}: console: ${m.text()}`)); page.on('pageerror', e => problem(`${who}: ${e.message}`));
  const button = name => page.getByRole('button', {name, exact: true}), see = async name => { for (const p of await page.evaluate(look)) problem(`${who}: ${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `starter-${scheme}-${name}.png`), fullPage: true}); };
  try {
    await page.goto(`${SITE}cases/case-01.html`); await page.waitForFunction(() => /#\/case\/C1/.test(location.hash)); await page.getByRole('heading', {level: 1, name: 'Penance Brand, taken apart'}).waitFor();
    await page.goto(`${SITE}starter/choose-the-core.html`); await page.waitForFunction(() => location.hash === '#/starter'); await page.getByRole('heading', {level: 1, name: t.title}).waitFor(); await see('start');
    for (const c of t.cores) for (const s of t.skills) { await button(c.name).click(); await button(s).click(); await page.getByText(t.matches[c.name][s].verdict, {exact: true}).waitFor(); }
    for (const [i, q] of t.questions.entries()) { if (i === 1) { await button(q.choices[0]).click(); await page.getByText('Not this one.').waitFor(); } await button(q.choices[q.choice]).click(); await page.getByText(q.why, {exact: true}).waitFor(); }
    await page.getByText('First try: 4 out of 5.').waitFor(); await see('end');
    await page.getByText('I’m stuck').click(); await page.getByLabel('What confuses you?').fill('the price check');
    await alone(async () => { await button('Copy for Claude').click(); await page.getByText(/^Copied/).waitFor(); const x = await page.evaluate(() => navigator.clipboard.readText()); for (const w of ['the price check', 'On screen: Nimis with Ethereal Knives', '(wrong)']) if (!x.includes(w)) problem(`${who}: the copied text leaves out "${w}"`); });
    await button('Finish the lesson').click(); await page.getByRole('button', {name: 'Mark as not done: Choose the core'}).waitFor(); console.log(`${who}: walked`);
  } catch (e) { problem(`${who} stopped: ${e.message.split('\n')[0]}`); }
  await ctx.close();
}

// The pages around the lessons, the old addresses, and a warm-up from a finished lesson.
async function pages(scheme) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage();
  page.on('console', m => m.type() === 'error' && problem(`pages ${scheme}: console: ${m.text()}`)); page.on('pageerror', e => problem(`pages ${scheme}: ${e.message}`));
  try {
    for (const p of ['ssf', 'decks', 'cases', 'checks', 'exams', 'exam/1', 'exam/2', 'guide', 'glossary', 'sources']) { await page.goto(`${SITE}#/${p}`); await page.locator('.band h1').waitFor(); for (const x of await page.evaluate(look)) problem(`${p} ${scheme}: ${x}`); if (shots) await page.screenshot({path: join(shots, `page-${scheme}-${p.replace('/', '-')}.png`), fullPage: true}); }
    // The SSF section: from the menu, and on Home under the 14 topics. Each place shows its six topics with all their lessons.
    await page.goto(`${SITE}#/`); await page.getByRole('heading', {level: 2, name: 'The SSF section'}).waitFor();
    for (const where of ['Home', 'the SSF page']) {
      if (where !== 'Home') { await page.getByRole('link', {name: 'SSF', exact: true}).click(); await page.getByRole('heading', {level: 1, name: 'Build a character with no trade'}).waitFor(); }
      for (const t of map.ssf.topics) await page.locator('.ssf').getByRole('heading', {level: 3, name: t.name, exact: true}).waitFor({timeout: 5000}).catch(() => problem(`${where} ${scheme} does not show topic ${t.id}`));
      for (const b of await page.locator('.ssf .topics button').all()) await b.click();
      const n = await page.locator('.ssf .lessons li').count(), want = map.ssf.topics.flatMap(t => t.lessons).length; if (n !== want) problem(`${where} ${scheme} shows ${n} lessons of the SSF section, and the plan has ${want}`);
      for (const x of await page.evaluate(look)) problem(`${where} ${scheme}, SSF section open: ${x}`); if (shots) await page.screenshot({path: join(shots, `page-${scheme}-ssf-${where === 'Home' ? 'home' : 'open'}.png`), fullPage: true});
    }
    await page.goto(`${SITE}#/decks`); await alone(async () => { await page.getByRole('button', {name: 'Copy for Quizlet'}).first().click(); await page.getByText(/^Copied \d+ cards/).waitFor({timeout: 8000}); });
    // An exam: he names a skill, hands in the build, and marks the exam as passed.
    await page.goto(`${SITE}#/exams`); await page.getByRole('link', {name: 'Open exam 2'}).click(); await page.getByRole('heading', {level: 1, name: 'Any skill that you choose today'}).waitFor();
    const copied = async name => { let text; await alone(async () => { await page.getByRole('button', {name, exact: true}).click(); await page.getByText(/^Copied/).last().waitFor(); text = await page.evaluate(() => navigator.clipboard.readText()); }); return text; };
    await page.getByLabel('The skill that you choose').fill('Freezing Pulse'); if (!(await copied('Copy the skill for Claude')).includes('Freezing Pulse')) problem(`exam ${scheme}: the first text leaves out the skill`);
    await page.getByLabel('Your PoB build code').fill('my-build-code'); await page.getByLabel('The cause of each tick').fill('Shocked: my skill shocks');
    const text = await copied('Copy the exam for Claude'); for (const w of ['my-build-code', 'my skill shocks', 'Freezing Pulse', '1,300,000', 'docs/EXAMS.md']) if (!text.includes(w)) problem(`exam ${scheme}: the copied text leaves out ${w}`);
    for (const x of await page.evaluate(look)) problem(`exam ${scheme}: ${x}`); await page.reload(); if (await page.getByLabel('Your PoB build code').inputValue() !== 'my-build-code') problem(`exam ${scheme}: a reload loses the answers`);
    await page.getByRole('button', {name: 'I passed exam 2'}).click(); await page.goto(`${SITE}#/exams`); await page.getByText('Passed', {exact: true}).waitFor(); console.log(`exam works in ${scheme}`);
    if (live.filter(i => !isSsf(i)).length > 1) { // A finished lesson gives the next one a warm-up, with version 2 of a question that he missed.
      const [old, now] = live, l = json(join(ROOT, `src/made/lessons/${old}.json`)), v = l.questions[1].versions[1], miss = {tries: ['1'], mark: 'W'}, ok = {tries: ['1'], mark: 'R'};
      await page.evaluate(([id, a]) => localStorage.setItem('art-of-building', JSON.stringify({done: {[id]: 1}, answers: {[id]: a}})), [old, [ok, miss]]);
      await page.goto(`${SITE}#/lesson/${now}`); await page.reload(); await page.getByRole('heading', {level: 2, name: v.ask.replaceAll('**', '')}).waitFor({timeout: 8000}); if (!await page.locator('.qagain').count()) problem(`warm-up ${scheme}: the question does not stand above the answers`);
      if (v.predict) await page.getByLabel('What do you expect?').fill('less');
      if (v.number !== undefined) { await page.locator('.num input').fill(String(v.number)); await page.getByRole('button', {name: 'Check', exact: true}).click(); } else await page.getByRole('button', {name: v.choices[v.choice], exact: true}).click();
      await page.getByText('Right, first try.').waitFor({timeout: 5000}); for (const x of await page.evaluate(look)) problem(`warm-up ${scheme}: ${x}`); if (shots) await page.screenshot({path: join(shots, `page-${scheme}-warm-up.png`), fullPage: true});
      await page.getByRole('button', {name: 'Next', exact: true}).click(); await page.waitForFunction(i => location.hash === `#/lesson/${i}/1`, now);
      console.log(`warm-up works in ${scheme}`);
    }
    if (scheme === 'light') for (const old of ['starter/choose-the-core.html', 'cases/case-01.html', 'decks/00-choose-the-core.txt', 'topics/1.txt', 'topics/14.txt', 'topics/S0.txt', 'topics/S5.txt']) { const r = await page.request.get(SITE + old); if (!r.ok()) problem(`${old} answers ${r.status()}`); }
  } catch (e) { problem(`pages ${scheme} stopped: ${e.message.split('\n')[0]}`); }
  await ctx.close();
}

// A topic check: all right skips the topic. One question after a hint shows its lessons.
async function check(t, scheme) {
  const ctx = await browser.newContext({viewport: {width: 1280, height: 900}, colorScheme: scheme, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write']}), page = await ctx.newPage(), who = `topic check ${t.id} ${scheme}`, button = name => page.getByRole('button', {name, exact: true});
  page.setDefaultTimeout(15000); page.on('console', m => m.type() === 'error' && problem(`${who}: console: ${m.text()}`)); page.on('pageerror', e => problem(`${who}: ${e.message}`));
  const see = async name => { for (const p of await page.evaluate(look)) problem(`${who}: ${name}: ${p}`); if (shots) await page.screenshot({path: join(shots, `check-${t.id}-${scheme}-${name}.png`), fullPage: true}); };
  const all = async miss => { for (const [i, c] of t.check.entries()) {
    const v = json(join(ROOT, `src/made/lessons/${c.from}.json`)).questions[c.question - 1].versions[1];
    await page.getByRole('heading', {level: 2, name: v.ask.replaceAll('**', '')}).waitFor(); if (v.predict) await page.getByLabel('What do you expect?').fill('less');
    if (i === miss) { if (v.number !== undefined) { await page.locator('.num input').fill(String(v.number * 1.2)); await button('Check').click(); } else await button(v.choices.find((_, k) => k !== v.choice)).click(); await page.getByText('Not yet.').waitFor(); }
    if (v.number !== undefined) { await page.locator('.num input').fill(String(v.number)); await button('Check').click(); } else await button(v.choices[v.choice]).click();
    await page.getByText(i === miss ? 'Right.' : 'Right, first try.', {exact: true}).waitFor(); await see(`${miss === undefined ? 'again-' : ''}${i + 1}`); await button(i + 1 < t.check.length ? 'Next' : 'See your results').click();
  } };
  try {
    await page.goto(`${SITE}#/`); await page.getByRole('link', {name: `Topic check ${t.id}`, exact: true}).click(); await page.getByRole('heading', {level: 1, name: 'Do you know this topic already?'}).waitFor(); await see('0'); await button('Start the check').click();
    await all(0); await page.getByRole('heading', {level: 1, name: 'You got 4 of 5 on the first try'}).waitFor(); await see('less');
    const shown = await page.locator('main .lessons li').count(); if (shown !== t.check[0].lessons.length) problem(`${who}: it shows ${shown} lessons, and ${t.check[0].lessons.length} are right`);
    await page.reload(); await page.getByRole('heading', {level: 1, name: 'You got 4 of 5 on the first try'}).waitFor(); await button('Do the check again').click();
    await all(); await page.getByRole('heading', {level: 1, name: 'You got 5 of 5 on the first try'}).waitFor(); await see('skip'); await button('Skip the topic').click(); await page.getByRole('heading', {name: isSsf(t.id) ? 'The six topics' : 'The 14 topics'}).waitFor();
    const done = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('art-of-building')).done)); for (let i = 1; i <= t.lessons.length; i++) if (!done.includes(`${t.id}.${i}`)) problem(`${who}: lesson ${t.id}.${i} is not skipped`);
    console.log(`${who}: walked`);
  } catch (e) { problem(`${who} stopped: ${e.message.split('\n')[0]}`); if (shots) await page.screenshot({path: join(shots, `check-${t.id}-${scheme}-stopped.png`)}).catch(() => {}); }
  await ctx.close();
}

if (process.env.PHONE) {
  const {phone} = await import('../phone/walk.mjs'), n = await phone({browser, SITE, shots, problem, ids});
  await browser.close(); await server?.close(); console.log(bad ? `${bad} PROBLEMS` : `WALK READY: ${n} lesson${n === 1 ? '' : 's'} with the phone panel at ${SITE}`); process.exit(bad ? 1 : 0);
}
const checks = allTopics(map).filter(t => t.check && (!ids.length || ids.includes(`T${t.id}`)));
const jobs = [() => pages('light'), () => pages('dark'), () => starter('light'), () => starter('dark'), ...studies.flatMap(id => ['light', 'dark'].map(s => () => study(id, s))), ...checks.flatMap(t => ['light', 'dark'].map(s => () => check(t, s))), ...live.flatMap(id => ['light', 'dark'].map(s => () => walk(id, s)))];
await Promise.all(Array.from({length: 4}, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close(); await server?.close();
console.log(bad ? `${bad} PROBLEMS` : `WALK READY: ${live.length} lesson${live.length === 1 ? '' : 's'} and ${studies.length} case stud${studies.length === 1 ? 'y' : 'ies'} at ${SITE}`);
process.exit(bad ? 1 : 0);
