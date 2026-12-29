// The phone panel: Path of Building beside the question, over half the screen or all of it. main.tsx loads it when he opens it.
import {Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import './phone.css';
import {isOwn, load, restart, useEngine, watch} from './engine';
import {target, type Target} from './find';
import {due, forPhone, goStep, panel, putAnswer, setPanel, showStep, startOf, stepOf, usePanel, type Mode} from './panel';
import {OverTile, type Go, type Over, type Page} from './parts';
import {TABS, type TabId} from './tabs';

type Open = Page & {top?: number};
let asked = 0, shown = 0; // the last import and the last "Show me" that the panel did. They stay when the card and the panel go away.
const MODES: [Mode, string][] = [['lesson', 'Lesson'], ['half', 'Half and half'], ['pob', 'Path of Building']];
const showAnswer = () => { if (panel().mode === 'pob') setPanel({mode: 'half'}); requestAnimationFrame(() => document.querySelector('[data-answer]')?.scrollIntoView({block: 'start'})); };

/** The half screen shows the steps, or it would show the top of the lesson. */
const setMode = (mode: Mode) => { setPanel({mode}); if (mode === 'half') requestAnimationFrame(() => { const li = document.querySelector('.steps.show [aria-current]') ?? document.querySelector('.steps.show li'), y = li?.getBoundingClientRect(); if (y && (y.top < 0 || y.bottom > innerHeight * .46)) li!.scrollIntoView({block: 'center'}); if (y && li!.getBoundingClientRect().bottom > innerHeight * .46) scrollBy(0, li!.getBoundingClientRect().top - innerHeight * .2); }); };

/** In full screen the step of the question stands at the top. */
function Now() {
  const p = usePanel(), job = p.job; if (!job?.steps.length) return null;
  const i = stepOf(p), last = i === job.steps.length - 1;
  return <div className="p-now"><button type="button" aria-label="Step before" disabled={!i} onClick={() => goStep(i - 1)}>‹</button>
    <button type="button" className="p-say" onClick={() => showStep(i)}><small>{job.title}, step {i + 1} of {job.steps.length}</small>{forPhone(job.steps[i]).replace(/\[([^\]]*)\]\(http[^)]*\)/g, '$1')}</button>
    {last ? <button type="button" className="p-ans" onClick={job.last ? () => setPanel({mode: 'lesson'}) : showAnswer}>{job.last ?? 'Answer'}</button> : <button type="button" aria-label="Next step" onClick={() => goStep(i + 1)}>›</button>}</div>;
}
/** The numbers that the question names, three or four. After a change, the number before it and the change stand below. */
function Strip({use}: {use: Go['use']}) {
  const {side, busy} = useEngine(); if (!side) return null;
  return <div className={`p-strip n${side.strip.length}${busy ? ' busy' : ''}`} data-at="strip" aria-label="The main numbers" role="group">{side.strip.map(s => <button type="button" key={s.label} disabled={busy} onClick={() => use(s.label, s.text)}><span>{s.label}</span><b>{s.text}</b><i>{s.diff && <><small>was {s.wasText}</small> <em className={s.better ? 'up' : 'down'}>{s.diff}</em></>}</i></button>)}</div>;
}
function Boot() {
  const e = useEngine(), p = usePanel(), pct = Math.round(e.part * 100);
  if (e.phase === 'dead') return <div className="p-boot"><p><strong>Path of Building stopped on this device.</strong></p><p>Close other tabs and apps first. Then start it again.</p><button type="button" className="p-go" onClick={() => void (e.build ? restart() : p.job && load(startOf(p.job)).catch(() => {}))}>Start it again</button><p className="p-lead">What it said: {e.why.slice(0, 300)}</p></div>;
  return <div className="p-boot" role="status"><p><strong>{e.phase === 'starting' ? 'Starting Path of Building' : e.phase === 'ready' ? 'Opening the build' : 'Fetching Path of Building'}</strong></p>
    <div className="p-bar"><i style={{width: `${pct}%`}} /></div><p className="p-lead">{e.phase === 'starting' ? 'This is the slow part. Keep this page in front.' : 'It is about 6 MB, and your phone keeps it. Keep this page in front.'}</p>
    {e.crashed > 1 && <p className="p-bad">Last time it did not finish. Close other tabs and apps first.</p>}</div>;
}

export default function Panel() {
  const p = usePanel(), e = useEngine(), job = p.job, [tab, setTab] = useState<TabId>('side'), [pages, setPages] = useState<Open[]>([]), [over, setOver] = useState<Over | null>(null), [said, say] = useState(''), [cleared, setCleared] = useState(0);
  const view = useRef<HTMLDivElement>(null), box = useRef<HTMLDivElement>(null), tops = useRef<Partial<Record<TabId, number>>>({}), timer = useRef(0);
  const page = pages.at(-1), up = pages.at(-2)?.title ?? TABS[tab].name, on = Boolean(job);
  const toast = useCallback((t: string) => { say(t); clearTimeout(timer.current); timer.current = window.setTimeout(() => say(''), 2600); }, []);
  const leave = () => { const y = view.current?.scrollTop ?? 0; if (page) page.top = y; else tops.current[tab] = y; };
  const go: Go = {
    open: x => { leave(); setPages(l => [...l, x]); }, back: () => setPages(l => l.slice(0, -1)),
    use: (label, value) => toast(putAnswer(label, value)), over: setOver, toast,
  };
  const goTab = (t: TabId) => { leave(); setPages([]); setTab(t); setOver(null); };
  const doImport = useCallback((code: string) => { setPages([]); setOver(null); tops.current = {}; return load(code).then(() => true, x => { toast(String(x.message).slice(0, 140)); return false; }); }, [toast]);

  // The first build is the one of the question on the screen.
  useEffect(() => { if (job && !e.build && e.phase === 'off') void doImport(startOf(job)); }, [job, e.build, e.phase, doImport]);
  // The numbers that the question names stay in sight.
  useEffect(() => { if (job) void watch([...job.steps, job.asks ?? '']); }, [job]);
  const turn = useRef(0), ring = useRef(0);
  useEffect(() => { if (p.ask.import !== asked && job) { asked = p.ask.import; if (e.build) void doImport(due(job, stepOf(panel()))[0]); } }, [p.ask.import, job, doImport, e.build]);
  // "Show me" goes to the tab and the page, and puts a yellow ring on the place. While PoB starts, it waits.
  useEffect(() => {
    if (!p.show.n || p.show.n === shown || e.phase !== 'ready' || !job || !e.side) return;
    shown = p.show.n; const mine = ++turn.current, late = () => turn.current !== mine; // a newer tap wins
    const go = (t: Target) => {
      if (late()) return;
      setOver(null);
      if ('import' in t) { void doImport(t.import).then(ok => { if (!ok || late()) return; toast('The build is open.'); if (t.rest) void target({...job, steps: [t.rest]}, 0).then(go); }); return; }
      if (t.tab) { if (TABS[t.tab].clear?.()) setCleared(n => n + 1); setTab(t.tab); setPages(t.page ? [t.page] : []); }
      const t0 = performance.now(), seek = () => {
        if (late()) return;
        const el = [...(box.current?.querySelectorAll<HTMLElement>('[data-at]') ?? [])].find(x => x.dataset.at === t.at && x.offsetParent);
        if (!el) { if (performance.now() - t0 < 4000) setTimeout(seek, 60); return; }
        const v = view.current; if (v?.contains(el)) v.scrollTop += el.getBoundingClientRect().top - v.getBoundingClientRect().top - Math.max(12, (v.clientHeight - el.offsetHeight) / 3);
        box.current!.querySelectorAll('[data-ring]').forEach(x => x.removeAttribute('data-ring')); el.dataset.ring = ''; clearTimeout(ring.current); ring.current = window.setTimeout(() => el.removeAttribute('data-ring'), 2800);
      };
      setTimeout(seek, 60);
    };
    void target(job, p.show.i).then(go, x => toast(String(x.message).slice(0, 140)));
  }, [p.show, e.phase, e.side, job, doImport, toast]);
  // A page opens at its top, and "back" returns to the place that he left.
  useLayoutEffect(() => { if (view.current) view.current.scrollTop = (page ? page.top : tops.current[tab]) ?? 0; }, [page, tab]);
  useEffect(() => { const h = document.documentElement; if (on) h.dataset.pob = p.mode; else delete h.dataset.pob; return () => { delete h.dataset.pob; }; }, [on, p.mode]);
  useEffect(() => say(''), [p.mode, over, job]); // an old message must not lie over the next screen
  if (!on) return null;

  const T = TABS[tab], ready = e.side && (e.phase === 'ready' || e.phase === 'off'), other = ready && !due(job!, stepOf(p)).includes(e.build ?? '');
  return <>
    <section className="pob" ref={box} data-build={e.build ?? ''} aria-label="Path of Building" hidden={p.mode === 'lesson'} onKeyDown={x => { if (x.key === 'Escape') { if (over) setOver(null); else if (pages.length) go.back(); } }}>
      {p.mode === 'pob' && <Now />}
      <button type="button" className="p-shut" onClick={() => setPanel({mode: 'lesson'})}>Close the panel</button>
      {ready && <Strip use={go.use} />}
      {other && <div className="p-other"><p>{isOwn(e.build) ? 'This is your own build. The question uses another one.' : 'This question uses another build.'}</p><button type="button" className="p-go" onClick={() => void doImport(due(job!, stepOf(p))[0])}>Import it</button></div>}
      <div className={page ? 'p-tabs in' : 'p-tabs'} role="tablist" aria-label="Path of Building">{(Object.keys(TABS) as TabId[]).map(t => <button type="button" role="tab" key={t} data-at={`tab:${t}`} aria-selected={t === tab} disabled={!ready} onClick={() => goTab(t)}>{TABS[t].name}</button>)}</div>
      {ready && page && <header className="p-head"><button type="button" className="p-back" onClick={go.back}>{up}</button><h2>{page.title}</h2></header>}
      <div className="p-view" ref={view} tabIndex={-1}><div>{!ready ? <Boot /> : <Fragment key={`${e.build} ${tab} ${page?.id ?? ''} ${cleared}`}>{page ? <T.Page go={go} page={page} /> : <T.Home go={go} />}</Fragment>}</div></div>
      {over && <OverTile o={over} shut={() => setOver(null)} />}
    </section>
    <div className="p-modes" role="group" aria-label="Screen">{MODES.map(([m, name]) => <button type="button" key={m} aria-pressed={p.mode === m} onClick={() => setMode(m)}>{name}</button>)}</div>
    <div className="p-toast" role="status">{said && <span>{said}</span>}</div>
  </>;
}
