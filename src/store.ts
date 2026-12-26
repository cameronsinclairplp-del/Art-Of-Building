// His progress. It stays in this browser, and the backup code holds all of it.
import {useSyncExternalStore} from 'react';

export type Mark = 'R' | 'H' | 'W';
export type Answer = {tries: string[]; mark?: Mark; predict?: string; text?: string};
export type Note = {lesson: string; screen: string; text: string};
export type State = {
  answers: Record<string, Answer[]>; codes: Record<string, string>; done: Record<string, number>; at: Record<string, number>;
  notes: Note[]; warm: Record<string, {when: number; mark: Mark}>; guide: Record<string, string>; checks: Record<string, Answer[]>; exams: Record<string, Record<string, string>>; mode: 'system' | 'light' | 'dark';
};
const KEY = 'art-of-building', empty: State = {answers: {}, codes: {}, done: {}, at: {}, notes: [], warm: {}, guide: {}, checks: {}, exams: {}, mode: 'system'};
const isState = (x: unknown): x is Partial<State> => typeof x === 'object' && x !== null && !Array.isArray(x);
const read = (): State => { try { const x = JSON.parse(localStorage.getItem(KEY) || '{}'); return {...empty, ...(isState(x) ? x : {})}; } catch { return empty; } };
let state = read();
const heard = new Set<() => void>();
const tell = () => heard.forEach(f => f());
// Two tabs can be open, so take what the other one saved.
addEventListener('storage', e => { if (e.key === KEY) { state = read(); tell(); } });

export const get = () => state;
export function set(change: (s: State) => Partial<State>) {
  state = {...state, ...change(state)};
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* A private window can refuse. The page still works. */ }
  tell();
}
export const useStore = () => useSyncExternalStore(f => { heard.add(f); return () => heard.delete(f); }, get);

export const answerOf = (id: string, i: number): Answer => state.answers[id]?.[i] ?? {tries: []};
export const setAnswer = (id: string, i: number, a: Partial<Answer>) => set(s => {
  const all = Array.from({length: 5}, (_, k) => s.answers[id]?.[k] ?? {tries: []});
  all[i] = {...all[i], ...a};
  return {answers: {...s.answers, [id]: all}};
});

// A case study keeps its answers under its own key. Case study 1 was a page of its own first, and his answers from it still work.
export type CaseState = {at: number; done: Record<string, 1>; first: Record<string, true | false | 'shown'>; tried: Record<string, (number | string)[]>; w: string[]};
export const emptyCase: CaseState = {at: -1, done: {}, first: {}, tried: {}, w: ['', '']};
const cases = new Map<string, CaseState>();
export function getCase(key: string): CaseState {
  if (!cases.has(key)) { let x: unknown; try { x = JSON.parse(localStorage.getItem(key) || '{}'); } catch { x = {}; } cases.set(key, {...emptyCase, ...(isState(x) ? (x as Partial<CaseState>) : {})}); }
  return cases.get(key)!;
}
export function setCase(key: string, change: Partial<CaseState>) {
  const next = {...getCase(key), ...change}; cases.set(key, next);
  try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* A private window can refuse. The page still works. */ }
  tell();
}
export const useCase = (key: string) => useSyncExternalStore(f => { heard.add(f); return () => heard.delete(f); }, () => getCase(key));
addEventListener('storage', e => { if (e.key?.startsWith('case-')) { cases.delete(e.key); tell(); } });
const savedCases = () => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('case-')).map(k => [k, getCase(k)]));

// Letters outside English must survive, so go through bytes.
export const backup = () => 'AOB1-' + btoa(Array.from(new TextEncoder().encode(JSON.stringify({...state, cases: savedCases()})), b => String.fromCharCode(b)).join(''));
export function restore(code: string) {
  const m = /^AOB1-([A-Za-z0-9+/=]+)$/.exec(code.replace(/\s/g, ''));
  if (!m) return false;
  try {
    const x = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]), c => c.charCodeAt(0))));
    if (!isState(x)) return false;
    const {cases: old, ...rest} = x as Partial<State> & {cases?: Record<string, CaseState>};
    set(() => ({...empty, ...rest})); for (const [k, v] of Object.entries(old ?? {})) if (k.startsWith('case-')) setCase(k, {...emptyCase, ...v});
    return true;
  } catch { return false; }
}

/** Reads one or more score codes, such as "3.2-RHR S1.1-RRR" or "C1-RH". */
export function saveCodes(text: string, known: string[]) {
  const good: string[] = [], bad: string[] = [];
  for (const c of text.toUpperCase().split(/[\s,;]+/).filter(Boolean)) {
    const m = /^(S?\d+\.\d+-[RHW]{3}|S?C\d+-[RHW]{2})$/.test(c) ? c.split('-') : null;
    if (m && known.includes(m[0])) { good.push(c); set(s => ({codes: {...s.codes, [m[0]]: m[1]}, done: {...s.done, [m[0]]: s.done[m[0]] || Date.now()}})); } else bad.push(c);
  }
  return {good, bad};
}
