// The Configuration tab. PoB on a PC says which settings it shows for a build, and the panel must show the same ones. Then the runs of marking/ that change only settings: one for each setting, each kind of boss and each kind of typed line. ALL=1 does all of them, which needs about ten minutes.
import {execFileSync} from 'node:child_process';
import {mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {ROOT, MARKING, buildCode, json, lessons, optionNames} from '../../site/files.mjs';
import {runsOf} from '../../../shared/lesson.js';

/** The names of content/options.json and content/ssf-options.json, with PoB's own names of the settings. */
const VARS = {
  'Resistance penalty': 'resistancePenalty', 'Bandit quest': 'bandit', 'Major God': 'pantheonMajorGod', 'Minor God': 'pantheonMinorGod', 'Time spent stationary': 'conditionStationary', 'Always on Full Energy Shield': 'conditionFullEnergyShield', 'EHP calc unlucky': 'EHPUnluckyWorstOf',
  'Infusion active': 'infusedChannellingInfusion', 'Stance': 'bloodSandStance', 'Wrath Aura': 'summonElementalRelicEnableWrathAura', 'Stone Golem Life override': 'TotalStoneGolemLife',
  'Prefix 1': 'MapPrefix1', 'Prefix 2': 'MapPrefix2', 'Prefix 3': 'MapPrefix3', 'Prefix 4': 'MapPrefix4', 'Suffix 1': 'MapSuffix1', 'Suffix 2': 'MapSuffix2', 'Suffix 3': 'MapSuffix3', 'Suffix 4': 'MapSuffix4',
  'Conductivity': 'playerCursedWithConductivity', 'Despair': 'playerCursedWithDespair', 'Elemental Weakness': 'playerCursedWithElementalWeakness', 'Enfeeble': 'playerCursedWithEnfeeble', 'Flammability': 'playerCursedWithFlammability', 'Frostbite': 'playerCursedWithFrostbite', "Poacher's Mark": 'playerCursedWithPoachersMark', 'Temporal Chains': 'playerCursedWithTemporalChains', 'Vulnerability': 'playerCursedWithVulnerability',
  'Power Charges': 'usePowerCharges', 'Number of Power Charges': 'overridePowerCharges', 'Frenzy Charges': 'useFrenzyCharges', 'Endurance Charges': 'useEnduranceCharges', 'Number of Endurance Charges': 'overrideEnduranceCharges', 'Number of Inspiration Charges': 'overrideInspirationCharges', 'Onslaught': 'buffOnslaught', 'Fortified': 'buffFortification', 'Tailwind': 'buffTailwind', 'Adrenaline': 'buffAdrenaline', 'Mana Burn Stacks': 'multiplierManaBurnStacks', 'Nearby Enemies': 'multiplierNearbyEnemies', 'Channeling for # seconds': 'multiplierChannelling', 'Hit Recently': 'conditionHitRecently', 'Killed Recently': 'conditionKilledRecently', 'Movement Skill Recently': 'conditionUsedMovementSkillRecently', 'Convergence': 'conditionConvergence', 'Consecrated Ground': 'conditionOnConsecratedGround',
  'Chilled': 'conditionEnemyChilled', 'Effect of Chill': 'conditionEnemyChilledEffect', 'Shocked': 'conditionEnemyShocked', 'Effect of Shock': 'conditionShockEffect', 'Unnerved': 'conditionEnemyUnnerved', 'Covered in Ash': 'conditionEnemyCoveredInAsh', 'Covered in Frost': 'conditionEnemyCoveredInFrost', 'Withered Stacks': 'multiplierWitheredStackCount', 'Poison on enemy': 'multiplierPoisonOnEnemy',
  'Level': 'enemyLevel', 'Boss': 'enemyIsBoss', 'Delirious Effect': 'deliriousPercentage', 'Lightning Resistance': 'enemyLightningResist', 'Cold Resistance': 'enemyColdResist', 'Fire Resistance': 'enemyFireResist', 'Chaos Resistance': 'enemyChaosResist', 'Block Chance': 'enemyBlockChance', 'Boss Skill Preset': 'presetBossSkills', 'Damage Type': 'enemyDamageType', 'Critical strike chance': 'enemyCritChance', 'Critical strike multiplier': 'enemyCritDamage',
  'Skill Physical Damage': 'enemyPhysicalDamage', 'Skill Lightning Damage': 'enemyLightningDamage', 'Skill Cold Damage': 'enemyColdDamage', 'Skill Fire Damage': 'enemyFireDamage', 'Skill Chaos Damage': 'enemyChaosDamage', 'Physical Overwhelm': 'enemyPhysicalOverwhelm', 'Lightning Pen': 'enemyLightningPen', 'Cold Pen': 'enemyColdPen', 'Fire Pen': 'enemyFirePen',
  'Ailment calculation mode': 'ailmentMode', 'Disable EHP gain when hit': 'DisableEHPGainOnBlock', 'Feeding Frenzy active': 'feedingFrenzyFeedingFrenzyActive', 'Minions use Frenzy Charges': 'minionsUseFrenzyCharges', 'Minion Died Recently': 'conditionMinionsDiedRecently', 'Summoned Minions': 'multiplierSummonedMinion', 'Animating Lingering Blades': 'animateWeaponLingeringBlade',
};
const ONLY = new Set(['config', 'boss', 'custom', 'typeModifier', 'filled']); // changes of this tab
/** Every run of marking/ that changes only settings: build → [changes, numbers, where]. */
const RUNS = new Map();
for (const {lesson: l} of lessons()) for (const [k, r] of Object.entries(runsOf(l))) if (r.do.length && r.do.every(c => ONLY.has(c[0]))) { const at = RUNS.get(r.build) ?? new Map(), key = JSON.stringify(r.do); if (!at.has(key)) at.set(key, [r.do, json(join(MARKING, `${l.id}.json`)).runs[k], `${l.id} ${k}`]); RUNS.set(r.build, at); }

/** What PoB itself shows, in the PC engine: build → {section: [[var, label, value in the box or list, placeholder]]}. */
function onPc(files) {
  const dir = mkdtempSync(join(tmpdir(), 'aob-config-'));
  try {
    writeFileSync(join(dir, 'shown.lua'), `local E, json = dofile(os.getenv("AOB") .. "/tools/engine/engine.lua"), require("dkjson")
      local out = {}
      for _, f in ipairs(json.decode(os.getenv("FILES"))) do
        E.load(os.getenv("AOB") .. "/" .. f); local tab = build.configTab; tab:UpdateControls(); out[f] = {}
        for var, c in pairs(tab.varControls) do if c:GetProperty("shown") then out[f][var] = { c.list and c.selIndex or c.buf or tostring(c.state or false), c.placeholder and tostring(c.placeholder) or "" } end end
      end
      print("@" .. json.encode(out))`);
    return JSON.parse(execFileSync('bash', [join(ROOT, 'tools/engine/run.sh'), join(dir, 'shown.lua')], {env: {...process.env, FILES: JSON.stringify(files)}, maxBuffer: 1e8}).toString().split('\n').find(l => l.startsWith('@')).slice(1));
  } finally { rmSync(dir, {recursive: true, force: true}); }
}
if (!process.env.ALL) {
  // The builds with the most runs come first, so that few builds are enough.
  const kinds = new Set(), nameOf = ([how, x, y]) => how === 'config' ? `${x} ${typeof y}` : how === 'boss' ? `boss ${x}` : how === 'typeModifier' ? `line ${x[0] === '-' || x[0] === '+' ? x[0] : 'word'}` : how;
  for (const [file, at] of [...RUNS].sort((a, b) => b[1].size - a[1].size)) { for (const [k, [change]] of at) { const mine = change.map(nameOf); if (mine.every(n => kinds.has(n))) at.delete(k); else mine.forEach(n => kinds.add(n)); } RUNS.delete(file); if (at.size) RUNS.set(file, at); }
}
let pc, runs = 0; const met = new Set(), types = new Set();

export default async function ({build, ask, ok, same, side, rows, again}) {
  const flat = c => c.flatMap(s => s.list), read = async () => flat(await ask('config')), c = await ask('config'), all = flat(c), at = v => all.find(o => o.var === v), opts = all.filter(o => o.var), dps = side.strip[0].now, pool = side.strip[1].now;
  const still = async what => { const s = await ask('side'); same(s.strip[0].now, dps, `${build} Hit DPS after ${what}`); same(s.strip[1].now, pool, `${build} the pool after ${what}`); };
  ok(c.length > 5 && opts.length > 60, `${build}: ${c.length} sections and ${opts.length} settings`);
  ok(all.every(o => o.type === 'mods' || o.label && !/\^|undefined|\s{3}/.test(o.label)), `${build}: a setting has no clean label`);
  for (const o of opts.filter(o => o.type === 'list')) { ok(o.list.length > 1 && o.list.some(l => l.v === o.value), `${build}: the list ${o.label} does not know its choice`); ok(o.list.every(l => l.t && !/\^|\s{3}/.test(l.t)), `${build}: a choice of ${o.label} is not clean`); }

  // The same settings as PoB on a PC, with the same value and the same grey number.
  if (!pc) {
    const names = optionNames(), files = [...new Set(['builds/practice/level-70.xml', 'builds/source/guide-starter.xml', 'builds/ssf/ssf-80.xml', ...RUNS.keys()])];
    for (const n of names) ok(VARS[n], `this test does not know the option "${n}" of the two option files`);
    pc = onPc(files); for (const f of files) for (const n of names) if (pc[f][VARS[n]]) met.add(n);
    for (const n of names) ok(met.has(n), `PoB shows "${n}" on none of the ${files.length} builds, so this test proves nothing about it`);
  }
  const shows = (list, file) => {
    const mine = new Map(list.filter(o => o.var).map(o => [o.var, o]));
    for (const [v, [value, hold]] of Object.entries(pc[file])) {
      const o = mine.get(v); ok(o, `${file}: PoB shows ${v}, and the panel does not`); if (!o) continue;
      const has = o.type === 'list' ? o.list.findIndex(l => l.v === o.value) + 1 : o.type === 'check' ? String(Boolean(o.value)) : String(o.value ?? '');
      ok(String(has) === String(value) && (o.type !== 'number' || String(o.hold ?? '') === hold), `${file}: ${o.label} is ${has} (${o.hold}) in the panel and ${value} (${hold}) in PoB`);
    }
    for (const v of mine.keys()) ok(pc[file][v], `${file}: the panel shows ${v}, and PoB does not`);
  };
  shows(all, build);

  // PoB's help. Reading it changes nothing, also when PoB tries the other value for its text.
  for (const o of opts.filter(o => o.tip)) ok(o.each || (await ask('help', o.var)).some(l => /\w/.test(l)), `${build}: PoB has no help for ${o.label}`);
  for (const o of opts.filter(o => o.each)) {
    const l = await ask('choices', o.var); ok(l.length === o.list.length && l.every((x, i) => x.v === o.list[i].v && x.t === o.list[i].t), `${build}: the choices of ${o.label} are not its list`);
    ok(l.filter(x => !x.lines.length).every(x => /^(none)$/i.test(x.v)), `${build}: a choice of ${o.label} has no text: ${l.filter(x => !x.lines.length).map(x => x.t)}`);
  }
  const god = at('pantheonMinorGod'), tuko = god.list.findIndex(l => l.v === 'Tukohama') + 1; const says = await ask('help', god.var, tuko); ok(says.some(l => l.includes('Tukohama')) && (build !== 'builds/practice/level-70.xml' || says.some(l => l.includes('this option will give you'))), `${build}: PoB does not say what Soul of Tukohama gives: ${JSON.stringify(says)}`); // where he changes no number, PoB says nothing more
  for (const v of ['presetBossSkills', 'enemyIsBoss', 'enemyDamageType']) await ask('help', v, 2);
  ok(JSON.stringify(await read()) === JSON.stringify(all), `${build}: reading the help changed a setting`); await ask('set', 'resistancePenalty', at('resistancePenalty').value); await still('the help');

  // An empty box is no number, a box takes only what PoB's box takes, and PoB marks a changed setting.
  const crit = at('enemyCritChance'); ok(crit.value === undefined && typeof crit.hold === 'number', `${build}: ${crit.label} is not empty with a grey number`);
  await ask('set', 'enemyCritChance', 50.5); let now = (await read()).find(o => o.var === 'enemyCritChance'); ok(now.value === 505 && now.edge, `${build}: PoB's box makes 505 of 50.5, and the panel has ${now.value}, edge ${now.edge}`);
  await ask('set', 'enemyCritChance', null); now = (await read()).find(o => o.var === 'enemyCritChance'); ok(now.value === undefined && !now.edge, `${build}: ${crit.label} is not empty again`); await still('an empty box');
  // A boss skill locks the damage type, and the boxes come back after it.
  await ask('set', 'presetBossSkills', 'Shaper Ball'); ok((await read()).find(o => o.var === 'enemyDamageType').off, `${build}: a boss skill does not lock the damage type`);
  const uber = await ask('set', 'enemyIsBoss', 'Uber'), twice = await ask('set', 'enemyIsBoss', 'Uber'); same(uber.strip[1].now, twice.strip[1].now, `${build} the boss, and the boss again`);
  await ask('set', 'enemyIsBoss', at('enemyIsBoss').value); await ask('set', 'presetBossSkills', 'None'); await still('a boss skill'); ok((await read()).every((o, i) => o.hold === all[i].hold && o.value === all[i].value), `${build}: a boss skill leaves a number behind`);

  // Custom Modifiers: a text, PoB's answer about each line, and the tick.
  const mods = all.find(o => o.type === 'mods'); ok(mods, `${build}: no block of Custom Modifiers`); const block = async () => (await read()).find(o => o.type === 'mods');
  const line = await ask('type', mods.at, '+100 to maximum Life\nfoo bar\n\n10% increased maximum Life'); let b = await block();
  ok(line.strip[2].now > side.strip[2].now && b.bad.length === 1 && b.bad[0].includes('foo bar') && b.any, `${build}: PoB says "foo bar" is the one bad line, and the panel has ${JSON.stringify(b.bad)}`);
  await ask('mods', mods.at, false); b = await block(); ok(b.value === false && b.text.startsWith('+100 to'), `${build}: the block is not off`);
  await ask('type', mods.at, mods.text); await ask('mods', mods.at, mods.value); await still('Custom Modifiers');

  // The runs of marking/, once for all builds.
  if (runs) return;
  for (const [file, list] of RUNS) {
    const t0 = performance.now();
    let home = (await ask('load', buildCode(file))).strip.map(s => s.now); const start = await read(); shows(start, file);
    for (const [change, m, where] of list.values()) {
      const what = `${where} ${JSON.stringify(change)}`; let s; runs++;
      const shown = async v => { const o = start.find(x => x.var === v) ?? (await read()).find(x => x.var === v); ok(o || change.length === 1 && !pc[file][v], `${what}: PoB shows no ${v}`); if (o) types.add(o.type); }; // some settings show only after the change before them, and lesson 3.10 asks for one that PoB hides on a PC too
      for (const [how, x, y] of change) {
        if (how === 'config') { await shown(x); s = await ask('set', x, y); }
        if (how === 'boss') { if (y) s = await ask('set', 'presetBossSkills', y); s = await ask('set', 'enemyIsBoss', x); }
        if (how === 'custom') s = await ask('mods', 1, false);
        if (how === 'typeModifier') s = await ask('type', 1, x);
        if (how === 'filled') { const l = await read(); for (const [v, n] of Object.entries(m.filled ?? {})) { const o = l.find(o => o.var === v); if (o) same(o.hold, n, `${what}: the grey number of ${o.label}`); } s ??= await ask('side'); }
      }
      if (!m.minion) same(s.strip[0].now, m.hitDps, `${what}: Hit DPS`); same(s.strip[1].now, m.effectiveHitPool, `${what}: the pool`); same(s.strip[2].now, m.life, `${what}: Total Life`); rows(s, m, what);
      // Back as the learner does it, and everything is as before.
      for (const [how, x] of change.toReversed()) {
        if (how === 'config') s = await ask('set', x, start.find(o => o.var === x)?.value ?? null);
        if (how === 'boss') { await ask('set', 'enemyIsBoss', start.find(o => o.var === 'enemyIsBoss').value); s = await ask('set', 'presetBossSkills', 'None'); }
        if (how === 'custom') s = await ask('mods', 1, true);
        if (how === 'typeModifier') s = await ask('type', 1, '');
      }
      s.strip.forEach((x, i) => same(x.now, home[i], `${what}, set back: ${x.label}`));
    }
    if (process.env.ALL) console.log(`  ${file}: ${list.size} runs in ${Math.round((performance.now() - t0) / 1000)} s`);
  }
  for (const t of ['check', 'list', 'number']) ok(types.has(t), `no run of marking/ sets a ${t}`);
  console.log(`${runs} runs of marking/ on ${RUNS.size} builds change only settings. PoB shows ${met.size} of the ${optionNames().length} options on them.`); await again();
}
