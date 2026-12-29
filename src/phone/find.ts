// "Show me": the place that a step names. It compares the words of the step with the names that PoB shows now.
// When it finds the wrong place, name the right one in src/phone/controls/: "steps": {"the step, word for word": "the name in PoB"}.
import {engine} from './engine';
import type {Page, Place} from './parts';
import {TABS, type TabId} from './tabs';
import side from './controls/side.json';
import calcs from './controls/calcs.json';
import config from './controls/config.json';
import skills from './controls/skills.json';
import items from './controls/items.json';

const CONTROLS: Record<TabId, {says: string[]; steps: Record<string, string>}> = {side, calcs, config, skills, items};
/** at is the data-at of the element. A target with no tab stays where he is, because it stands above the tabs. */
export type Target = {import: true} | {tab?: TabId; page?: Page; at: string};
const ids = Object.keys(TABS) as TabId[], norm = (s: string) => s.toLowerCase().replace(/[“”]/g, '').replace(/[:?.]+$/, '').replace(/\s+/g, ' ').trim();
const safe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function quoted(places: Place[], step: string) {
  const hit = [...step.matchAll(/“([^”]+)”/g)].flatMap(m => places.filter(p => p.name && norm(p.name) === norm(m[1])));
  return hit.find(p => p.page) ?? hit[0]; // a setting says more than its group
}
function plain(places: Place[], step: string) {
  const t = norm(step);
  return places.filter(p => p.name.length > 2 && new RegExp(`(^|[^\\p{L}\\d])${safe(norm(p.name))}($|[^\\p{L}\\d])`, 'u').test(t)).sort((a, b) => b.name.length - a.name.length)[0];
}

export async function target(steps: string[], i: number): Promise<Target> {
  const known = new Map<TabId, Place[]>(), places = async (t: TabId) => { if (!known.has(t)) known.set(t, await TABS[t].places()); return known.get(t)!; };
  const strip = engine().side!.strip.map(s => ({name: s.label, at: 'strip'}));
  let tab: TabId | undefined, now: Target = {at: 'strip'}, setting: Target | undefined;
  for (const step of steps.slice(0, i + 1)) {
    const own = ids.find(t => CONTROLS[t].steps[step]), says = own ?? ids.find(t => CONTROLS[t].says.some(w => step.toLowerCase().includes(w.toLowerCase())));
    if (own) { const p = (await places(own)).find(x => x.name === CONTROLS[own].steps[step]); if (p) { tab = own; now = {tab: own, ...p}; if (own === 'config') setting = now; continue; } }
    if (/^Import\b.*\bbuild\b/.test(step)) { now = {import: true}; continue; }
    if (says && says !== 'side') tab = says;
    const top = plain(strip, step);
    // "the box" with no name is the last setting, even when he read a gem in between.
    const here = tab && says !== 'side' ? quoted(await places(tab), step) : undefined;
    if (here) now = {tab, ...here};
    else if (top && (!says || says === 'side')) now = {at: top.at};
    else if (setting && !says && /\bthe box\b/i.test(step)) now = setting;
    else {
      const t: TabId | undefined = says ?? tab, p = t && plain(await places(t), step) || (!says ? plain(await places('side'), step) : undefined);
      if (p) now = {tab: t && known.get(t)?.includes(p) ? t : 'side', ...p}; else if (says) now = {tab: says, at: `tab:${says}`};
    }
    if (!('import' in now) && now.tab === 'config' && now.page) setting = now;
  }
  return now;
}
