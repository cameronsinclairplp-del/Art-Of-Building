import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource-variable/inter';
import './site.css';
import {lazy, StrictMode, Suspense, useEffect, useRef, useSyncExternalStore} from 'react';
import {createRoot} from 'react-dom/client';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {Theme} from '@astryxdesign/core/theme';
import {allCases, allTopics, course} from './course';
import {set, useStore, type State} from './store';
import {themes} from './themes';
import {Home, Ssf} from './Home';
import {Lesson} from './Lesson';
import {Case} from './Case';
import {Starter} from './Starter';
import {Check, Checks} from './Check';
import {Exam, Exams} from './Exam';
import {Cases, Decks, Glossary, Guide, Sources} from './Pages';
import {usePanel, usePhone} from './phone/panel';

const Panel = lazy(() => import('./phone/Panel'));

const PAGES = [['', 'Home'], ['ssf', 'SSF'], ['decks', 'Decks'], ['cases', 'Case studies'], ['checks', 'Topic checks'], ['exams', 'Exams'], ['guide', 'My build guide'], ['glossary', 'Glossary'], ['sources', 'Sources']] as const;
const hash = () => location.hash.replace(/^#\/?/, '');

function App() {
  const s = useStore(), panel = usePanel(), [page, id, screen] = useSyncExternalStore(f => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, hash).split('/');
  const topic = page === 'lesson' ? course.live.find(l => l.id === id)?.topic ?? 0 : page === 'cases' ? 3 : page === 'check' ? allTopics.find(t => String(t.id) === id)?.id ?? 0 : page === 'exams' || page === 'exam' ? 14 : page === 'decks' || page === 'starter' ? 13 : page === 'case' ? allCases.find(c => c.id === id)?.topic ?? 3 : page === 'ssf' ? 'S1' : 0;
  useEffect(() => { document.documentElement.style.colorScheme = s.mode === 'system' ? 'light dark' : s.mode; }, [s.mode]);
  useEffect(() => { if (!page) document.title = 'Art of Building'; }, [page]);
  // On a phone the menu is one row that he moves with a finger, and the page that he reads stands in it. The colours are at the foot.
  const phone = usePhone(), menu = useRef<HTMLElement>(null), colours = <SegmentedControl size={phone ? 'lg' : 'sm'} label="Colours" value={s.mode} onChange={m => set(() => ({mode: m as State['mode']}))}><SegmentedControlItem value="system" label="Auto" /><SegmentedControlItem value="light" label="Light" /><SegmentedControlItem value="dark" label="Dark" /></SegmentedControl>;
  useEffect(() => { const n = menu.current, a = n?.querySelector<HTMLElement>('[aria-current]'); if (n && a) n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }, [page, phone]);
  return <Theme theme={themes[topic]} mode={s.mode}><div className="page">
    <header className="wrap head"><nav aria-label="Pages" ref={menu}>{PAGES.map(([p, name]) => <a key={p} href={`#/${p}`} aria-current={p === page || (p === 'cases' && page === 'case') || (p === 'checks' && page === 'check') || (p === 'exams' && page === 'exam') ? 'page' : undefined}>{name}</a>)}</nav>
      {!phone && colours}</header>
    {page === 'lesson' && id ? <Lesson id={id} screen={/^\d+$/.test(screen ?? '') ? Number(screen) : undefined} /> : page === 'case' && id ? <Case id={id} screen={/^\d+$/.test(screen ?? '') ? Number(screen) : undefined} /> : page === 'exam' && id ? <Exam key={id} id={id} /> : page === 'exams' ? <Exams /> : page === 'check' && id ? <Check id={id} screen={/^\d+$/.test(screen ?? '') ? Number(screen) : undefined} /> : page === 'checks' ? <Checks /> : page === 'ssf' ? <Ssf /> : page === 'starter' ? <Starter /> : page === 'decks' ? <Decks /> : page === 'cases' ? <Cases /> : page === 'guide' ? <Guide /> : page === 'glossary' ? <Glossary /> : page === 'sources' ? <Sources /> : <Home />}
    <footer className="wrap foot">{phone && colours}<p>Game art belongs to Grinding Gear Games. Wiki content is CC BY-NC-SA 3.0. This site is not affiliated with Grinding Gear Games.</p></footer>
  </div>{panel.open && <Suspense fallback={null}><Panel /></Suspense>}</Theme>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
