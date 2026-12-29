// What the lesson and the phone panel know about each other. The page loads this file always, and the panel itself only when he opens it.
import {useEffect, useSyncExternalStore} from 'react';
import ready from './ready.json';
import words from './controls/words.json';
import imports from './controls/import.json';

export type Mode = 'lesson' | 'half' | 'pob';
/** The steps of the question on the screen. code: the build of this question. last: what the button at the last step says when there is no answer to give. */
/** home: the build of the lesson. opens: every build that the question names. asks: the question and the name of its answer, so that the panel knows which numbers to keep in sight. */
export type Job = {key: string; title: string; steps: string[]; code: string; last?: string; home?: string; opens?: {label: string; code: string}[]; asks?: string};
type Panel = {
  open: boolean; mode: Mode; job: Job | null; at: Record<string, number>;
  /** "Show me": the step that he asked for. n grows with each tap, so that a second tap works too. */
  show: {i: number; n: number}; ask: {import: number};
  /** What the engine has now. The panel writes it. */
  build: string | null; changed: boolean; ready: boolean;
  /** true: the card uses the panel. false: PoB on a PC. null: he did not choose, so a phone gets the panel. */
  want: boolean | null;
};
const KEY = 'aob-panel', phone = matchMedia('(pointer: coarse) and (max-width: 700px), (pointer: coarse) and (max-height: 500px)'); // upright, and on its side
const kept = () => { try { const x = localStorage.getItem(KEY); return x === null ? null : x === '1'; } catch { return null; } };
let state: Panel = {open: false, mode: 'lesson', job: null, at: {}, show: {i: 0, n: 0}, ask: {import: 0}, build: null, changed: false, ready: false, want: kept()};
const heard = new Set<() => void>();
export const panel = () => state;
export function setPanel(x: Partial<Panel>) { state = {...state, ...x}; heard.forEach(f => f()); }
const listen = (f: () => void) => { heard.add(f); phone.addEventListener('change', f); return () => { heard.delete(f); phone.removeEventListener('change', f); }; };
export const usePanel = () => useSyncExternalStore(listen, panel);
export const useOnPhone = () => useSyncExternalStore(listen, () => state.want ?? phone.matches);
export const usePhone = () => useSyncExternalStore(listen, () => phone.matches);

export function choose(want: boolean) { try { localStorage.setItem(KEY, want ? '1' : '0'); } catch { /* A private window can refuse. The page still works. */ } setPanel({want, ...(want ? {} : {mode: 'lesson', open: false})}); }
/** The lessons that the panel can do. A lesson joins this list when it passes the phone walk. */
export const isReady = (lesson?: string) => Boolean(lesson) && (ready as string[]).includes(lesson!);
export const openPanel = () => setPanel({open: true, mode: 'pob'});
export const stepOf = (p: Panel) => (p.job ? Math.min(p.at[p.job.key] ?? 0, p.job.steps.length - 1) : 0);
export const goStep = (i: number) => state.job && setPanel({at: {...state.at, [state.job.key]: i}});
export function showStep(i: number) { goStep(i); setPanel({open: true, mode: state.open && state.mode !== 'lesson' ? state.mode : 'pob', show: {i, n: state.show.n + 1}}); }
/** Which build a step means: "Import the level 97 build", "Import the build of this lesson again". With no name it is the build of the question. */
export function buildOf(step: string, job: Pick<Job, 'code' | 'home' | 'opens'>) {
  const named = (imports.steps as Record<string, string>)[step]?.toLowerCase(), its = named && job.opens?.find(b => b.label.toLowerCase() === named)?.code; if (its) return its;
  const t = (/\bimport\b.*/i.exec(step)?.[0] ?? '').split(/\.\s/)[0].toLowerCase(), all = job.opens ?? [], level = /\blevel (\d+)\b/.exec(t)?.[1], study = /\bcase (?:build|study) (\d+)\b/.exec(t)?.[1];
  const pc = /elementalist|\bher level/.test(t), pick = (f: (code: string) => boolean) => all.find(b => f(b.code))?.code;
  if (level) return (pc ? undefined : pick(c => c === `ssf/ssf-${level}`)) ?? pick(c => c.endsWith(`level-${level}`)) ?? job.code;
  if (study) return pick(c => new RegExp(`cases/0*${study}-`).test(c)) ?? job.code;
  if (/this lesson/.test(t)) return job.home ?? job.code;
  if (/other build/.test(t)) return pick(c => c !== (job.home ?? job.code)) ?? job.code;
  return all.find(b => t.includes(b.label.toLowerCase()))?.code ?? job.code;
}
/** The names of the tabs that the panel does not have yet, for a question that needs one. */
const LATER: [RegExp, string][] = [[/\bItems tab\b/, 'Items'], [/\bTree tab\b/, 'Tree'], [/\bCompare\b.*\b(tab|Import)/, 'Compare']];
export const laterTabs = (steps: string[]) => LATER.filter(([w]) => steps.some(t => w.test(t))).map(([, n]) => n);
/** The copy button is for PoB on a PC. The panel opens the same build itself. */
export const inPanel = (step: string) => step.replace(/^Press “Copy build code” on this card, and import that build/, 'Import the build of this question');
export const isImport = (step: string) => /^Import\b.*\bbuilds?\b/.test(inPanel(step));
/** The build that a question starts with. It is the one of the lesson when the build of the question comes in a later step. */
export function startOf(job: Pick<Job, 'steps' | 'code' | 'home' | 'opens'>) {
  const k = job.steps.findIndex(isImport); return k > 0 && !/\bagain\b/.test(job.steps[k]) && buildOf(job.steps[k], job) === job.code ? job.home ?? job.code : job.code;
}
/** The builds that can stand open at a step, the first one to import when none of them does. A step that imports a build has the one before it too. */
export function due(job: Pick<Job, 'steps' | 'code' | 'home' | 'opens'>, i: number) {
  let l = [startOf(job)];
  job.steps.slice(0, i + 1).forEach((t, k) => { const c = buildOf(t, job); if (isImport(t)) l = k < i ? [c] : [...new Set([...l, c])]; else l = [...new Set([...l, ...(/\bimport\b.*\bbuild\b/i.test(t) ? [c] : []), ...(job.opens ?? []).filter(b => /\b(both|each) builds?\b/i.test(t) || t.toLowerCase().includes(b.label.toLowerCase())).map(b => b.code)])]; });
  return l;
}
export const importBuild = () => setPanel({open: true, mode: state.open && state.mode !== 'lesson' ? state.mode : 'pob', ask: {import: state.ask.import + 1}});

/** The card of the question gives its steps to the panel while it is on the screen. */
export function useJob(job: Job | null) {
  const key = job && JSON.stringify(job);
  useEffect(() => { if (!key) return; const j = JSON.parse(key) as Job; setPanel({job: j}); return () => { if (state.job === j) setPanel({job: null, mode: 'lesson'}); }; }, [key]);
}
/** A step for a finger: "Click" becomes "Tap", and the left side of PoB is the side bar. The lesson files stay as they are. */
export const forPhone = (step: string) => (words as [string, string][]).reduce((t, [from, to]) => t.replace(new RegExp(from, 'g'), to), inPanel(step));

/** The answer box of the question. "Use in answer" puts a number in it. It gives back what to say. */
type Box = (label: string, value: string) => string;
let box: Box | null = null;
export function useAnswerBox(put: Box) { useEffect(() => { box = put; return () => { if (box === put) box = null; }; }); }
export const putAnswer = (label: string, value: string) => (box ? box(label, value) : 'This screen has no answer box.');
