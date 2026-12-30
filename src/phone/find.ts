// "Show me": the place that a step names. It compares the words of the step with the names that PoB shows now.
// When it finds the wrong place, name the right one in src/phone/controls/: "steps": {"the step, word for word": "the name in PoB"}. tools/phone/places.mjs prints every place.
import {engine} from './engine';
import {buildOf, isImport, type Job} from './panel';
import {inPanel} from '../../shared/lesson.js';
import type {Page, Place} from './parts';
import {TABS, type TabId} from './tabs';
import side from './controls/side.json';
import calcs from './controls/calcs.json';
import config from './controls/config.json';
import skills from './controls/skills.json';
import items from './controls/items.json';
import craft from './controls/craft.json';
import imports from './controls/import.json';

const CONTROLS: Record<TabId, {says: string[]; steps: Record<string, string>}> = {side, calcs, config, skills, items: {says: [...items.says, ...craft.says], steps: {...items.steps, ...craft.steps}}, import: imports}; // the item window is a page of the Items tab
/** at is the data-at of the element. A target with no tab stays where he is, because it stands above the tabs. */
type Spot = {tab?: TabId; page?: Page; at: string};
/** import: the build to open. rest: what the same step says after the import. */
export type Target = {import: string; rest: string} | Spot;
const ids = Object.keys(TABS) as TabId[], norm = (s: string) => s.toLowerCase().replace(/[“”]/g, '').replace(/[:?.]+$/, '').replace(/\s+/g, ' ').trim();
const safe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** "Total DPS inc. Poison" and "Phys. Dmg. Reduction" are names, not the end of a sentence. */
const sentences = (step: string) => step.split(/(?<=[^.\s][.?!]”?)(?<!\b(?:inc|Inc|Str|Dex|Int|Phys|Dmg|Res|Eff|Att)\.)\s+(?=[A-Z“])/);
/** A step that changes something. With no name in it, it means the control of the step before. */
const DOES = /^(?:(?:now|then|and) )?(tick|untick|remove|set|put|type|empty|choose|change|switch|keep|leave|swap|give|click)\b/i;

function quoted(places: Place[], t: string) {
  const hit = [...t.matchAll(/“([^”]+)”/g)].flatMap(m => places.filter(p => p.name && norm(p.name) === norm(m[1])));
  return hit.find(p => p.page) ?? hit[0]; // a setting says more than its group
}
/** The first name in the text. Of two names at the same place the longer one counts. */
function plain(places: Place[], text: string) {
  const t = norm(text); let best: Place | undefined, from = Infinity;
  for (const p of places) {
    if (p.name.length < 3) continue;
    const m = new RegExp(`(^|[^\\p{L}\\d])${safe(norm(p.name))}($|[^\\p{L}\\d])`, 'u').exec(t); if (!m) continue;
    const end = m.index + m[0].length, inside = best && m.index >= from && end <= from + best.name.length + 2;
    if (!best || (!inside && (m.index < from || (m.index === from && p.name.length > best.name.length)))) { best = p; from = m.index; }
  }
  return best;
}

/** The item that the steps talk about, and the item that stands open in the window of PoB. He can leave the window with the back button, and the item stays open there. */
const ITEM = /^(slot|item|uniq):/, isCraft = (p: {at: string}) => p.at.startsWith('craft:');
const itemIn = (l: Place[], t: string) => { for (const k of ['slot', 'item', 'uniq']) { const own = l.filter(p => p.at.startsWith(`${k}:`)), p = quoted(own, t) ?? plain(own, t); if (p) return p; } };
/** Without the places of the item window when another item than the one of the steps is open in it. */
function fitting(l: Place[], held?: Place) {
  const open = l.find(p => p.at === 'craft:save')?.page?.title; if (!open || !held) return l;
  const own = norm(open.split(',')[0]), of = l.filter(p => ITEM.test(p.at) && norm(p.name).split(',')[0] === own);
  return !of.length || of.some(p => p.at === held.at) ? l : l.filter(p => !isCraft(p));
}
/** Names that stood in a tab since the import. A gem that he swapped still says where its socket is. */
let old: {build: string | null; seen: Map<TabId, Map<string, Place>>} = {build: null, seen: new Map()};
export async function target(job: Pick<Job, 'steps' | 'code' | 'home' | 'opens'>, i: number): Promise<Target> {
  if (old.build !== engine().build) old = {build: engine().build, seen: new Map()};
  const known = new Map<TabId, Place[]>(); let places = async (t: TabId) => {
    if (!known.has(t)) {
      const now = await TABS[t].places(), seen = old.seen.get(t) ?? new Map<string, Place>(), names = new Set(now.map(p => p.name)), at = new Set(now.map(p => p.at));
      known.set(t, [...now, ...[...seen.values()].filter(p => !names.has(p.name) && at.has(p.at))]);
      for (const p of now) if (!seen.has(p.name)) seen.set(p.name, p); old.seen.set(t, seen);
    }
    return known.get(t)!;
  };
  let held: Place | undefined; const all = places; places = async t => (t === 'items' ? fitting(await all(t), held) : all(t));
  const strip = () => engine().side!.strip.map(s => ({name: s.name, at: 'strip'}));
  let tab: TabId | undefined, now: Target = {at: 'strip'}, control: Spot | undefined, setting: Spot | undefined;
  for (const [n, step] of job.steps.slice(0, i + 1).map(inPanel).entries()) {
    let text = step, found = false;
    if (isImport(step)) {
      const code = buildOf(step, job), cut = /^.*?\bbuilds?\b[^.,]*?(?:[.,]\s*(?:and\s+)?|\s+and\s+|$)/.exec(step)!; text = step.slice(cut[0].length);
      now = {import: code, rest: text}; if (n === i) return now; control = setting = undefined; if (!text) continue;
    }
    held = itemIn(await all('items'), step) ?? held;
    // Two tabs can name a place for one step: a box that PoB shows only after a change, and the control that makes the change.
    let own: Spot | undefined; for (const t of ids) if (!own && CONTROLS[t].steps[step]) { const p = (await places(t)).find(x => x.name === CONTROLS[t].steps[step]); if (p) own = {tab: t, ...p}; }
    if (!own && held && craft.steps[step as keyof typeof craft.steps]) own = {tab: 'items', ...held}; // the item is not open yet, so he opens it first
    if (own) { tab = own.tab; now = own; if (tab !== 'side') control = own; if (tab === 'config') setting = own; continue; }
    for (const part of sentences(text)) {
      const low = part.toLowerCase(), says = ids.find(t => CONTROLS[t].says.some(w => low.includes(w.toLowerCase()))); let hit: Spot | undefined;
      if (says && says !== 'side') tab = says;
      const look = async (t: TabId) => { const l = await places(t), p = quoted(l, part) ?? plain(l, part); return p && {tab: t, ...p}; };
      const top = plain(strip(), part);
      if (says) hit = (says === 'side' && top) || await look(says) || (says === 'side' ? undefined : {tab: says, at: `tab:${says}`});
      else if (/^Type\b/.test(part) && !/\bthe box\b/i.test(part) && control?.at.startsWith('gem:')) hit = control; // "Click the name Arc. Type Spark, and choose it."
      else if (/\b(in its row|the gem again)\b/i.test(part) && control?.at.startsWith('gem:')) hit = control; // "Remove the tick in its row, under Enabled."
      else if (DOES.test(part)) {
        // The tab where he is comes first, and then the tabs that he can change.
        if (/\bthe box\b/i.test(part) && setting && !quoted(tab ? await places(tab) : [], part)) hit = setting;
        for (const t of [tab, 'skills', 'config', 'items', 'side'] as const) if (!hit && t) hit = await look(t);
        hit ??= control;
        // "Click the group with Arc. Set its Level to 4." The level is in the row of the gem, on the page of the group.
        const group = hit?.at.startsWith('grp:') && /\b(Level|Quality)\b/.test(part) ? hit.at.slice(4) : null, gems = group ? (await places('skills')).filter(p => p.at.startsWith(`gem:${group},`)) : [], gem = plain(gems, job.steps.slice(0, n + 1).join(' ')) ?? gems[0]; if (gem) hit = {tab: 'skills', ...gem};
      } else {
        const here = tab && quoted(await places(tab), part);
        hit = here ? {tab, ...here} : top ?? (tab && await look(tab)) ?? await look('side');
        if (!hit) for (const t of ['skills', 'config', 'items'] as const) if (!hit) hit = await look(t);
        if (!hit && setting && /\bthe box\b/i.test(part)) hit = setting;
      }
      if (!hit) continue;
      if (hit.tab && hit.tab !== 'side') { tab = hit.tab; if (hit.page || hit.at !== `tab:${hit.tab}`) control = hit; if (hit.tab === 'config' && hit.page) setting = hit; }
      if (!found) { now = hit; found = true; } // the first thing that a step names is where he starts
      else if (!('import' in now) && now.at === `tab:${now.tab}` && hit.tab === now.tab) now = hit; // "Click the Skills tab. Then click the group with Arc."
    }
  }
  return 'import' in now ? {at: 'strip'} : now;
}
