// The page's side of the engine. It starts the worker, sends the calls, and keeps what PoB answered until the build changes.
import {useEffect, useState, useSyncExternalStore} from 'react';
import pack from '../made/phone.json';
import {loadBuild} from '../course';
import {setPanel} from './panel';

/** A number at the top: now, before the changes, and the change as PoB writes it. better: the change is good for her. */
export type Strip = {label: string; name: string; text: string; now: number; was: number | null; wasText: string | null; diff?: string; better?: boolean};
/** One box of PoB, as H.box in bridge/side.lua gives it. on: PoB lets him use it. */
export type Box = {name: string; label: string; on: boolean} & ({type: 'list'; at: number; list: string[]; keys: string[]} | {type: 'number'; value?: number} | {type: 'check'; value: boolean});
/** The side bar. A row: its label, its value, the number of its page, and "minion" for a row of the minion. */
export type Side = {rows: [string?, string?, (number | false | null)?, string?][]; strip: Strip[]; level: number; class: string; ascendancy: string; second?: string; points: string; skill: string; main: Box[]; warnings: string[]};
export type Engine = {phase: 'off' | 'loading' | 'starting' | 'ready' | 'dead'; part: number; why: string; turn: number; busy: boolean; side: Side | null; build: string | null; crashed: number};
type Args = unknown[];

const CRASH = 'aob-panel-start', BUILDS = 4, at = `${import.meta.env.BASE_URL}phone/`;
const unfinished = () => { try { return Number(localStorage.getItem(CRASH)) || 0; } catch { return 0; } };
const count = (n: number) => { try { if (n) localStorage.setItem(CRASH, String(n)); else localStorage.removeItem(CRASH); } catch { /* A private window can refuse. */ } };

let state: Engine = {phase: 'off', part: 0, why: '', turn: 0, busy: false, side: null, build: null, crashed: unfinished()};
const heard = new Set<() => void>();
export const engine = () => state;
function put(x: Partial<Engine>) { state = {...state, ...x}; heard.forEach(f => f()); }
export const useEngine = () => useSyncExternalStore(f => { heard.add(f); return () => heard.delete(f); }, engine);

let worker: Worker | null = null, nth = 0, builds = 0, going: Promise<void> | null = null;
/** These calls go to PoB as a change does, but the build stays as it is: a choice in Calcs, and the item window before he saves. */
const NO_CHANGE = new Set(['pick', 'openItem', 'openUnique', 'openText', 'newItem', 'editItem', 'shutItem']);
/** The changes since the last import, so that a new worker can make them again. */
let log: [string, Args][] = [];
const wait = new Map<number, [(x: never) => void, (e: Error) => void]>();
class Broken extends Error {}
/** The phone stopped the worker, and nothing was wrong with the job. So the job can run again. */
class Gone extends Broken {}
let sign = 0; // when the worker last said something

function send<T>(name: string, args: Args): Promise<T> {
  return new Promise((ok, no) => { if (!worker) return no(new Error('The engine is not running.')); wait.set(++nth, [ok, no]); worker.postMessage({id: nth, name, args}); });
}
function end(why: string, How: typeof Broken = Broken) { worker?.terminate(); worker = null; const left = [...wait.values()]; wait.clear(); left.forEach(([, no]) => no(new How(why))); }

function boot(): Promise<void> {
  end('The engine starts again.'); builds = 0; put({phase: 'loading', part: 0, why: ''}); count(unfinished() + 1);
  worker = new Worker(at + pack.worker.file);
  worker.onerror = e => { const why = e.message || 'the worker stopped'; end(why); put({phase: 'dead', why}); };
  worker.onmessage = ({data: m}) => {
    sign = performance.now();
    if (m.kind === 'progress') put({part: m.part, phase: m.part < 1 ? 'loading' : 'starting'});
    else if (m.kind === 'note') console.warn('PoB: ' + m.s);
    else if (m.kind === 'answer') { const w = wait.get(m.id); if (!w) return; wait.delete(m.id); if (m.error) w[1](m.broken ? new Broken(m.error) : new Error(m.error)); else w[0](m.ok as never); }
  };
  return send('start', [pack]).then(() => { count(0); put({crashed: 0}); }, e => { const why = String(e.message); end(why); put({phase: 'dead', why}); throw e; });
}
/** The codes that he pasted, by the name that the panel gives them. */
const own = new Map<string, string>();
let asks: string[] = []; // the texts of the question. PoB finds the numbers that they name.
async function open(name: string) {
  const code = own.get(name) ?? await loadBuild(name);
  const once = async () => { if (!worker || ++builds > BUILDS) { await boot(); builds = 1; } await send('load', [code]); return send<Side>('watch', [asks]); };
  return once().catch(e => { if (e instanceof Gone) return once(); throw e; });
}
/** One job after the other: a start, an import or a change. */
let line: Promise<unknown> = Promise.resolve();
const inLine = <T,>(f: () => Promise<T>) => { const r = line.then(f); line = r.catch(() => {}); return r; };
const fresh = (side: Side) => { cache.clear(); put({side, turn: state.turn + 1, phase: 'ready', busy: false}); setPanel({ready: true, build: state.build, changed: log.some(([n]) => !NO_CHANGE.has(n))}); };

/** Opens a build of the course. It starts the engine first when that is needed. */
export const load = (name: string) => inLine(async () => {
  put({busy: true});
  try { const side = await open(name); log = []; last.clear(); state = {...state, build: name}; fresh(side); } catch (e) {
    // A bad code that stopped PoB halfway: the build that was open comes back, with its changes.
    const why = String((e as Error).message), lost = state.phase !== 'ready' || /\^1Error|stack traceback/.test(why);
    if (lost && state.build && !(e instanceof Broken)) await revive(); else put({busy: false, ...(lost || e instanceof Broken ? {phase: 'dead', why} : {})}); throw e;
  }
});
/** Opens a code that he pasted. PoB's error comes back when it is not a build. */
export const loadCode = (code: string) => { const name = `pasted ${own.size + 1}`; own.set(name, code.trim()); return load(name); };
export const isOwn = (name: string | null) => Boolean(name && own.has(name));
/** The numbers of the question stay at the top of the panel. It changes nothing in the build. */
export const watch = (texts: string[]) => inLine(async () => { if (JSON.stringify(texts) === JSON.stringify(asks)) return; asks = texts; if (worker && state.phase === 'ready' && state.side) put({side: await send<Side>('watch', [texts])}); });
/** The worker is gone or out of memory: start a new one, open the build and make the changes again. */
const revive = () => going ??= (async () => { try { const b = state.build; if (!b) return; end('The engine starts again.'); let side = await open(b); for (const [n, a] of log) side = await send<Side>(n, a); fresh(side); } catch (e) { put({phase: 'dead', why: String((e as Error).message)}); } finally { going = null; } })();

/** Reads something from PoB. It changes nothing in the build. */
export async function ask<T>(name: string, ...args: Args): Promise<T> {
  const key = JSON.stringify([name, args]), had = cache.get(key); if (had) return had as Promise<T>;
  const p = send<T>(name, args); cache.set(key, p);
  try { const x = await p; last.set(key, x); return x; } catch (e) { cache.delete(key); if (e instanceof Broken && worker && state.phase === 'ready') void inLine(revive); throw e; }
}
/** Changes the build. Every change gives the new side bar back. */
export const act = (name: string, ...args: Args) => inLine(async () => {
  put({busy: true});
  const make = async () => { const side = await send<Side>(name, args); log.push([name, args]); fresh(side); };
  try { await make(); } catch (e) {
    if (e instanceof Broken) await revive();
    if (e instanceof Gone && worker) { put({busy: true}); try { await make(); return; } catch (x) { put({busy: false}); throw x; } }
    put({busy: false}); throw e;
  }
});
export const restart = () => state.build ? inLine(revive) : Promise.resolve();

const cache = new Map<string, Promise<unknown>>(), last = new Map<string, unknown>();
/** What PoB answers, and again after each change. The old answer stays until the new one is there, so that no page jumps. */
export function useAsk<T>(name: string, ...args: Args): {data?: T; error?: string; old?: boolean} {
  const {turn, phase} = useEngine(), key = JSON.stringify([name, args]), [got, set] = useState<{key: string; turn: number; data?: T; error?: string}>();
  useEffect(() => { if (phase !== 'ready') return; let on = true; ask<T>(name, ...args).then(data => on && set({key, turn, data}), e => on && set({key, turn, error: String(e.message)})); return () => { on = false; }; }, [key, turn, phase]);
  if (got?.key === key && (got.turn === turn || !last.has(key))) return got;
  return {data: last.get(key) as T | undefined, old: true};
}

// A phone can stop the worker while the page is in the background, and it says nothing about it. So the page listens when it returns.
// An idle worker answers at once. One that is at work can need longer, but it is gone when it says nothing for half a minute.
let guard = 0;
addEventListener('visibilitychange', () => {
  clearInterval(guard); if (document.visibilityState !== 'visible' || !worker || state.phase === 'dead') return;
  const w = worker, from = performance.now(); let alive = false; send('ping', []).then(() => { alive = true; }, () => {});
  guard = window.setInterval(() => {
    if (alive || worker !== w) return clearInterval(guard);
    const idle = state.phase === 'ready' && !state.busy;
    if (performance.now() - Math.max(from, sign) < (idle ? 6000 : 30000)) return;
    clearInterval(guard); end('The phone stopped it.', Gone); if (idle) void inLine(revive);
  }, 1000);
});
