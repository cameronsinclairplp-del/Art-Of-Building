// What the lesson and the phone panel know about each other. The page loads this file always, and the panel itself only when he opens it.
import {useEffect, useSyncExternalStore} from 'react';
import ready from './ready.json';
import words from './controls/words.json';

export type Mode = 'lesson' | 'half' | 'pob';
/** The steps of the question on the screen. code: the build of this question. last: what the button at the last step says when there is no answer to give. */
export type Job = {key: string; title: string; steps: string[]; code: string; last?: string};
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
export const importBuild = () => setPanel({open: true, mode: state.open && state.mode !== 'lesson' ? state.mode : 'pob', ask: {import: state.ask.import + 1}});

/** The card of the question gives its steps to the panel while it is on the screen. */
export function useJob(job: Job | null) {
  const key = job && JSON.stringify(job);
  useEffect(() => { if (!key) return; const j = JSON.parse(key) as Job; setPanel({job: j}); return () => { if (state.job === j) setPanel({job: null, mode: 'lesson'}); }; }, [key]);
}
/** A step for a finger: "Click" becomes "Tap", and the left side of PoB is the side bar. The lesson files stay as they are. */
export const forPhone = (step: string) => (words as [string, string][]).reduce((t, [from, to]) => t.replace(new RegExp(from, 'g'), to), step);

/** The answer box of the question. "Use in answer" puts a number in it. It gives back what to say. */
type Box = (label: string, value: string) => string;
let box: Box | null = null;
export function useAnswerBox(put: Box) { useEffect(() => { box = put; return () => { if (box === put) box = null; }; }); }
export const putAnswer = (label: string, value: string) => (box ? box(label, value) : 'This screen has no answer box.');
