// A topic check: five questions with new numbers. Five right on the first try skip the topic. Fewer show which lessons to do.
import {useEffect, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Theme} from '@astryxdesign/core/theme';
import {versionText} from '../shared/lesson.js';
import type {Lesson, Topic, Version} from './types';
import {allTopics, course, homeOf, isDone, loadLesson} from './course';
import {stuckBlock} from './copy';
import {get, set, useStore, type Answer} from './store';
import {themes} from './themes';
import {Band, Pictures, Steps, Words} from './ui';
import {Ask, Checked, Task} from './Question';
import {Stuck} from './Stuck';

type Part = {l: Lesson; v: Version; code: string; lessons: string[]};
export const checked = allTopics.filter(t => t.check);
const mine = (t: Topic): Answer[] => t.check!.map((_, i) => get().checks[t.id]?.[i] ?? {tries: []});
const right = (t: Topic) => mine(t).filter(a => a.mark === 'R').length;
/** One short line on where he is with the check of a topic. */
export const checkState = (t: Topic) => { const a = mine(t), n = a.filter(x => x.mark).length; return !n ? 'Five questions, about 20 minutes' : n < a.length ? `${n} of ${a.length} questions done` : `${right(t)} of ${a.length} right on the first try`; };

function Results({t}: {t: Topic}) {
  const a = mine(t), n = right(t), open = t.check!.flatMap((c, i) => a[i].mark ? [] : [i + 1]), todo = t.check!.flatMap((c, i) => a[i].mark === 'R' ? [] : c.lessons);
  const list = course.live.filter(l => todo.includes(l.id)), again = () => { set(s => ({checks: {...s.checks, [t.id]: []}})); location.hash = `#/check/${t.id}/1`; };
  const skip = () => { set(s => ({done: {...s.done, ...Object.fromEntries(course.live.filter(l => l.topic === t.id && !s.done[l.id]).map(l => [l.id, Date.now()]))}})); location.hash = homeOf(t.id); };
  if (open.length) return <Card><Heading level={2}>Not finished yet</Heading><p className="gap">Still open: question {open.join(', ')}.</p><Button label={`Go to question ${open[0]}`} variant="primary" href={`#/check/${t.id}/${open[0]}`} /></Card>;
  return n === a.length ? <Card><Heading level={2}>You can skip this topic</Heading><p className="gap">All its lessons then count as done. You can still open each one.</p><Button label="Skip the topic" variant="primary" onClick={skip} /></Card>
    : <Card><Heading level={2}>Do these lessons</Heading><ul className="lessons gap">{list.map(l => <li key={l.id}><b>{l.id}</b> <a href={`#/lesson/${l.id}`}>{l.title}</a>{isDone(l.id) && <span className="mut"> · Done before</span>}</li>)}</ul>{list.length < t.lessons.length && <p className="gap">You know the other lessons of this topic. You can leave them out.</p>}<Button label="Do the check again" onClick={again} /></Card>;
}

export function Check({id, screen}: {id: string; screen?: number}) {
  useStore();
  const t = checked.find(x => String(x.id) === id), [parts, setParts] = useState<Part[] | null>(null), [bad, setBad] = useState(false);
  useEffect(() => { let on = true; setParts(null); setBad(false); if (t) Promise.all(t.check!.map(async c => { const l = await loadLesson(c.from), v = l.questions[c.question - 1].versions[1]; return {l, v, code: v.code ?? l.build.code, lessons: c.lessons}; })).then(p => on && setParts(p), () => on && setBad(true)); return () => { on = false; }; }, [t]);
  if (!t || bad) return <Band over="Topic check" title="This topic check is not live"><p><a href="#/">Go to Home</a></p></Band>;
  if (!parts) return <Band over="Topic check" title="Loading…" />;
  const last = parts.length + 1, n = Math.min(last, Math.max(0, screen ?? 0)), p = parts[n - 1], a = mine(t), go = (k: number) => { location.hash = `#/check/${t.id}/${k}`; };
  const save = (x: Partial<Answer>) => set(s => { const all = mine(t); all[n - 1] = {...all[n - 1], ...x}; return {checks: {...s.checks, [t.id]: all}}; });
  const over = <><span><b>Topic check {t.id}</b> · {t.name}</span><nav className="prog" aria-label="Screens">{Array.from({length: last + 1}, (_, i) => <button type="button" key={i} aria-label={i === 0 ? 'Start' : i === last ? 'Results' : `Question ${i}`} aria-current={i === n ? 'step' : undefined} className={i === n ? 'now' : i < n ? 'past' : ''} onClick={() => go(i)} />)}</nav></>;
  return <Words screen={`${id}/${n}`}>
    <Band over={over} title={n === 0 ? `Do you know this topic already?` : n === last ? `You got ${right(t)} of ${parts.length} on the first try` : `Question ${n} of ${parts.length}`} focus={`${id}/${n}`}><p className="where">{n === 0 ? `“${t.outcome}”` : n === last ? 'Results' : 'Only the first try counts'}</p></Band>
    <main className="wrap play" key={`${id}/${n}`}>
      {p && <Pictures all={p.l.pictures} text={versionText(p.v)} />}
      {n === 0 ? <Card><Steps steps={['Do five questions in PoB. The page checks each one.', 'Five right on the first try: you can skip the topic.', 'Fewer than five: the page shows which lessons to do.']} /></Card>
        : p ? <div className="ask two"><Ask ask={p.v.ask} about={p.v.about} /><Task v={{...p.v, code: p.code}} code={p.code} /><Checked v={p.v} a={a[n - 1]} save={save} /></div> : <Results t={t} />}
      <div className="nav"><Button label="Back" onClick={() => go(n - 1)} isDisabled={n === 0} />{n < last && <Button label={n === 0 ? 'Start the check' : n === parts.length ? 'See your results' : 'Next'} variant="primary" onClick={() => go(n + 1)} />}</div>
      {p && <Stuck lesson={p.l.id} screen="Topic check" text={words => stuckBlock(p.l, 0, words, {from: p.l.id, v: p.v})} />}
    </main>
  </Words>;
}

export const Checks = () => { const s = useStore(); return <><Band over="Topic checks" title="Skip a topic that you know"><p>Five questions for each topic. A check comes when all lessons of its topic are live.</p></Band><main className="wrap play">
  {checked.map(t => <Theme key={t.id} theme={themes[t.id]} mode={s.mode}><Card><Heading level={2}>Topic {t.id}: {t.name}</Heading><p className="gap">{checkState(t)}</p><Button label="Open the check" aria-label={`Open the check of topic ${t.id}`} variant="primary" href={`#/check/${t.id}`} /></Card></Theme>)}
</main></>; };
