// Home: Continue, what to do first, the 14 topics, the SSF section, and the tools for marking and backup. The page of the SSF section is here too.
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Heading} from '@astryxdesign/core/Heading';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Theme} from '@astryxdesign/core/theme';
import {caseItems, course, isDone, loadLesson, nextItem, path, ssfPath, starter, topicName, type Item} from './course';
import {answerOf, backup, get, restore, set, useStore, type State} from './store';
import type {Topic} from './types';
import {markBlock, report} from './copy';
import {themes} from './themes';
import {Band, Copy} from './ui';
import {checkState} from './Check';
import {CodeBox} from './Lesson';

type Mode = State['mode'];
const toggle = (key: string) => set(s => { const done = {...s.done}; if (done[key]) delete done[key]; else done[key] = Date.now(); return {done}; });
const status = (key: string) => get().codes[key] ? `Score ${get().codes[key]}` : key === 'starter' ? 'Done' : 'Done. Not marked yet';

function First({i, mode}: {i: Item; mode: Mode}) {
  const done = isDone(i.key);
  return <li><Theme theme={themes[i.topic]} mode={mode}><Card><div className="first"><div><Text type="supporting" color="accent" weight="semibold">{i.label}</Text><Heading level={3}>{i.title}</Heading><Text type="supporting" color="secondary">{done ? status(i.key) : `About ${i.minutes} minutes`}</Text></div>
    <div className="row"><Button size="sm" label={done ? 'Open again' : 'Open'} href={i.href} aria-label={`Open ${i.title}`} /><Button size="sm" variant="ghost" label={get().done[i.key] ? 'Mark as not done' : 'Mark as done'} aria-label={`${get().done[i.key] ? 'Mark as not done' : 'Mark as done'}: ${i.title}`} onClick={() => toggle(i.key)} /></div></div></Card></Theme></li>;
}

/** The big card that opens the next thing to do. */
function Continue({next, mode}: {next: Item; mode: Mode}) {
  return <Theme theme={themes[next.topic]} mode={mode}><a className="continue" href={next.href}><span>{next.label} · {topicName(next.topic)}</span><strong>{get().at[next.key] > 1 ? 'Continue' : 'Start'}: {next.title}</strong><span>About {next.minutes} minutes</span></a></Theme>;
}

/** One card for each topic, with its lessons and its check. */
function TopicCards({list, mode}: {list: Topic[]; mode: Mode}) {
  return <ul className="topics">{list.map(t => {
    const live = course.live.filter(l => l.topic === t.id), done = live.filter(l => isDone(l.id)).length;
    return <li key={t.id}><Theme theme={themes[t.id]} mode={mode}><Card><div className="topic"><span className="n" aria-hidden="true">{t.id}</span><div><Heading level={3}>{t.name}</Heading><p className="mut">“{t.outcome}”</p></div></div>
      <ProgressBar label={`${t.name}: ${done} of ${t.lessons.length} lessons done`} isLabelHidden value={done} max={t.lessons.length} />
      <Collapsible defaultIsOpen={false} trigger={<Text type="supporting">{live.length ? `${done} of ${t.lessons.length} lessons done${live.length < t.lessons.length ? `, ${live.length} live` : ''}` : `${t.lessons.length} lessons, not live yet`}</Text>}><ol className="lessons">{t.lessons.map((name, i) => {
        const id = `${t.id}.${i + 1}`, on = live.find(l => l.id === id);
        return <li key={id}><b>{id}</b> {on ? <a href={`#/lesson/${id}`}>{on.title}</a> : <span className="mut">{name}</span>}{on && isDone(id) && <span className="mut"> · {status(id)}</span>}</li>;
      })}</ol></Collapsible>{t.check && <p className="mut"><a href={`#/check/${t.id}`}>Topic check {t.id}</a> · {checkState(t)}</p>}</Card></Theme></li>;
  })}</ul>;
}

/** The SSF section: its own "Continue", then its topics. Home shows it under the 14 topics, and the page SSF opens with it. */
function SsfBlock({mode, alone}: {mode: Mode; alone?: boolean}) {
  const next = nextItem(ssfPath);
  return <section className="ssf"><Heading level={2}>{alone ? 'The six topics' : 'The SSF section'}</Heading>
    {!alone && <p className="gap">Take a character from level 1 to maps with no trade: solo self-found (SSF). New to Path of Building? Start with topic S0.</p>}
    <div className="gap">{next ? <Continue next={next} mode={mode} /> : <Card><p>{ssfPath.length ? 'Every live lesson of this section is done.' : 'No lesson of this section is live yet. The cards show what comes.'}</p></Card>}</div>
    <TopicCards list={course.ssf.topics} mode={mode} /></section>;
}

export function Ssf() {
  const s = useStore(), studies = ssfPath.filter(i => course.ssf.cases.some(c => c.id === i.key));
  return <><Band over="SSF section" title="Build a character with no trade"><p>Solo self-found (SSF): every item comes from a drop, a vendor, the bench or your own craft. New to Path of Building? Start with topic S0.</p></Band><main className="wrap home">
    <SsfBlock mode={s.mode} alone />
    {studies.length > 0 && <section><Heading level={2}>Case studies</Heading><ul className="firsts">{studies.map(i => <First key={i.key} i={i} mode={s.mode} />)}</ul></section>}
    <section><Card><Heading level={2}>My SSF plan</Heading><p className="gap">The reasons that you write in this section stand together on one page.</p><Button label="Open My SSF plan" href="#/guide" /></Card></section>
  </main></>;
}

function Restore() {
  const [t, setT] = useState(''), [said, say] = useState('');
  return <div className="copy"><TextArea label="Backup code" description="Paste a backup code to bring your progress back. It replaces the progress in this browser." value={t} onChange={setT} rows={2} width="100%" />
    <Button label="Restore progress" onClick={() => { if (!t.trim()) say('Paste a backup code first.'); else if (restore(t)) { setT(''); say('Your progress is back.'); } else say('This is not a backup code. It starts with AOB1.'); }} /><span role="status"><Text type="supporting">{said}</Text></span></div>;
}

export function Home() {
  const s = useStore(), next = nextItem();
  // Finished lessons that Claude has not marked, with at least one written answer. Five at most for one chat.
  const waiting = course.live.filter(l => !s.codes[l.id] && [2, 3, 4].some(i => answerOf(l.id, i).text?.trim())).slice(0, 5);
  const top = [starter, ...path.filter(i => i.key === '0.0'), ...caseItems.slice(0, 1)];
  return <main className="wrap home">
    <section className="hero"><div><h1>Art of Building</h1><p className="lead">Learn how Path of Exile 1 builds work, until you can build any skill and say why.</p></div>
      {next ? <Continue next={next} mode={s.mode} />
        : <Card><Heading level={2}>Every lesson is done</Heading><p className="gap">Two exams are left.</p><Button label="Go to the exams" variant="primary" href="#/exams" /></Card>}</section>
    <section><Heading level={2}>Start here</Heading><ul className="firsts">{top.map(i => <First key={i.key} i={i} mode={s.mode} />)}</ul></section>
    <section><Heading level={2}>The 14 topics</Heading><TopicCards list={course.topics} mode={s.mode} /></section>
    <SsfBlock mode={s.mode} />
    <section className="tools"><Card><Heading level={2}>Marking</Heading><div className="stack">
      <p>{waiting.length ? `Claude has not marked: ${waiting.map(l => l.id).join(', ')}.` : 'No lesson waits for a mark.'}</p>
      <Copy label="Copy unmarked answers" isDisabled={!waiting.length} done="Copied. Paste it into a new Claude chat with Sonnet 5.6 on Medium." text={async () => markBlock(await Promise.all(waiting.map(l => loadLesson(l.id))))} /><CodeBox /></div></Card>
      <Card><Heading level={2}>Learner report</Heading><div className="stack"><p>Copy it before the next build session. Paste it under the first line of the session. It has {s.notes.length === 1 ? '1 note' : `${s.notes.length} notes`} for the builder.</p><Copy label="Learner report" done="Copied." text={report} />
        {s.notes.length > 0 && <Collapsible defaultIsOpen={false} trigger={<Text type="supporting">Your notes</Text>}><ul className="notes">{s.notes.map((n, i) => <li key={i}><span><b>{n.lesson}, {n.screen}:</b> {n.text}</span><Button size="sm" variant="ghost" label="Delete" aria-label={`Delete note ${i + 1}`} onClick={() => set(x => ({notes: x.notes.filter((_, k) => k !== i)}))} /></li>)}</ul></Collapsible>}</div></Card>
      <Card><Heading level={2}>Backup</Heading><div className="stack"><p>Your progress stays in this browser. Keep a copy of the code in a safe place.</p><Copy label="Back up progress" done="Copied." text={backup} /><Restore /></div></Card></section>
  </main>;
}
