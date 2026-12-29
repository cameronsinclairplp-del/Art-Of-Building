// The lesson player: a warm-up, then screens 1 to 11.
import {useEffect, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {KIND_NAMES, SCREENS, isSsf, screenText, versionText} from '../shared/lesson.js';
import type {Lesson as L, Version} from './types';
import {answerOf, get, saveCodes, set, setAnswer, useStore, type Answer} from './store';
import {allCases, course, homeOf, isDone, loadBuild, loadLesson, topicName} from './course';
import {markBlock, stuckBlock} from './copy';
import {Band, Copy, Pictures, Rich, Steps, Words} from './ui';
import {Again, Ask, Checked, PanelCard, Task} from './Question';
import {isReady, useAnswerBox, useOnPhone} from './phone/panel';
import {Stuck} from './Stuck';
import {Diagram} from './Diagram';

export type Warm = {key: string; from: string; v: Version; code: string; pictures: L['pictures']};

/** One old question with new numbers: first the ones that he missed, then the oldest. The SSF section and topics 1 to 14 each use their own lessons. */
export async function pickWarm(now: string): Promise<Warm | null> {
  const s = get(), old: {key: string; id: string; i: number; missed: boolean; when: number}[] = [];
  for (const {id} of course.live) if (id !== now && isSsf(id) === isSsf(now) && isDone(id)) for (const i of [0, 1]) {
    const key = `${id}/${i}`, w = s.warm[key], mark = w?.mark ?? answerOf(id, i).mark;
    old.push({key, id, i, missed: mark === 'H' || mark === 'W', when: w?.when ?? s.done[id] ?? 0});
  }
  const best = old.sort((a, b) => Number(b.missed) - Number(a.missed) || a.when - b.when)[0];
  if (!best) return null;
  const l = await loadLesson(best.id), v = l.questions[best.i].versions[1];
  return {key: best.key, from: best.id, v, code: v.code ?? l.build.code, pictures: l.pictures};
}

function WarmUp({w}: {w: Warm}) {
  const [a, setA] = useState<Answer>({tries: []});
  const save = (x: Partial<Answer>) => {
    const next = {...a, ...x}; setA(next);
    if (next.mark && !a.mark) set(s => ({warm: {...s.warm, [w.key]: {when: Date.now(), mark: next.mark!}}}));
  };
  return <><Pictures all={w.pictures} text={versionText(w.v)} /><div className="ask two"><Ask ask={w.v.ask} about={w.v.about} /><Task v={{...w.v, code: w.code}} code={w.code} lesson={w.from} title="Warm-up" /><Checked v={w.v} a={a} save={save} /></div></>;
}

function Written({l, i}: {l: L; i: number}) {
  const q = l.questions[i], v = q.versions[0], a = answerOf(l.id, i), s = useStore();
  useAnswerBox((label, value) => { const t = a.text?.trimEnd(); setAnswer(l.id, i, {text: `${t ? t + '\n' : ''}${label}: ${value}`}); return `In your answer: ${label} ${value}`; });
  return <div className={v.steps.length ? 'ask two' : 'ask'}><Ask ask={v.ask} about={v.about} /><Task v={v} code={l.build.code} lesson={l.id} title={`Question ${i + 1}`} /><Card data-answer="">
    <Again ask={v.ask} />
    <TextArea label="Your answer" description="Claude marks this answer at the end of the lesson. Give your reason." value={a.text ?? ''} onChange={text => setAnswer(l.id, i, {text})} rows={5} width="100%" />
    {q.guide && <div className="guide"><TextInput label={`One line for ${isSsf(l.id) ? 'My SSF plan' : 'My build guide'}`} description={q.guide} isOptional value={s.guide[l.id] ?? ''} onChange={t => set(x => ({guide: {...x.guide, [l.id]: t}}))} width="100%" /></div>}
  </Card></div>;
}

export function CodeBox() {
  const [t, setT] = useState(''), [said, say] = useState('');
  const save = () => {
    const {good, bad} = saveCodes(t, [...course.live.map(x => x.id), ...allCases.map(c => c.id)]);
    if (good.length) setT(bad.join(' '));
    say([good.length && `Saved ${good.join(', ')}.`, bad.length && `This is not a score code: ${bad.join(', ')}. A code looks like 3.2-RHR.`, !good.length && !bad.length && 'Paste a score code first.'].filter(Boolean).join(' '));
  };
  return <div className="copy"><div className="num"><TextInput label="Score code from Claude" description="You can paste more than one code." value={t} onChange={setT} onEnter={save} autoComplete="off" /><Button label="Save the code" onClick={save} /></div><span role="status"><Text type="supporting">{said}</Text></span></div>;
}

function Marking({l}: {l: L}) {
  const s = useStore(), empty = [2, 3, 4].filter(i => !answerOf(l.id, i).text?.trim());
  return <Card>
    <Steps steps={['Press “Copy answers for Claude”.', 'Open a new Claude chat. Choose Sonnet 5.6 on Medium.', 'Paste the text and send it. Answer the hints.', 'Copy the score code from the chat, and paste it here.']} />
    <div className="stack">
      {empty.length > 0 && <p>Still empty: {empty.map(i => `question ${i + 1}`).join(', ')}. You can copy anyway.</p>}
      <Copy label="Copy answers for Claude" variant="primary" done="Copied. Paste it into a new Claude chat." text={() => markBlock([l])} />
      <CodeBox />
      <p><strong>{s.codes[l.id] ? `Your score: ${l.id}-${s.codes[l.id]}` : 'Not marked yet.'}</strong> The next lesson is open in both cases.</p>
    </div>
  </Card>;
}

/** The practice build. The panel opens it with one tap, so it needs only the steps after the import. */
function OpenBuild({l}: {l: L}) {
  const phone = useOnPhone(), see = <dl className="see">{l.build.see.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>, after = l.build.steps.findIndex(t => /click Import\.$|import it to a new build\.$/.test(t)) + 1;
  if (phone && isReady(l.id) && after) return <PanelCard job={{key: `${l.id} build`, title: 'The practice build', steps: l.build.steps.slice(after), code: l.build.code, last: 'Done'}}>{see}</PanelCard>;
  return <Card><Copy label="Copy build code" variant="primary" text={() => loadBuild(l.build.code)} /><Steps steps={l.build.steps} />{see}</Card>;
}

function Screen({l, n, warm}: {l: L; n: number; warm: Warm | null}) {
  if (n === 0) return warm ? <WarmUp w={warm} /> : null;
  if (n === 1) return <Card><div className="idea">{l.idea.more.map((t, i) => <p key={i}><Rich>{t}</Rich></p>)}</div></Card>;
  if (n === 2) return <Diagram d={l.diagram} />;
  if (n === 3) return <Card><Steps steps={l.example.lines} /><p className="told box"><Rich>{l.example.result}</Rich></p></Card>;
  if (n === 4) return <OpenBuild l={l} />;
  if (n === 5 || n === 6) { const v = l.questions[n - 5].versions[0]; return <div className="ask two"><Ask ask={v.ask} about={v.about} /><Task v={v} code={l.build.code} lesson={l.id} title={`Question ${n - 4}`} /><Checked v={v} a={answerOf(l.id, n - 5)} save={a => setAnswer(l.id, n - 5, a)} /></div>; }
  if (n <= 9) return <Written l={l} i={n - 5} />;
  if (n === 10) return <Marking l={l} />;
  return <Card><Heading level={2}>Your task</Heading><p className="gap"><Rich>{l.game.task}</Rich></p><Heading level={2}>The rule</Heading><p className="told box"><Rich>{l.game.rule}</Rich></p><p className="mut">This task has no score. You can skip it.</p></Card>;
}

const titleOf = (l: L, n: number, w: Warm | null) => n === 0 ? 'Warm-up' : n === 1 ? l.idea.sentence : n === 2 ? l.title : n === 3 ? l.example.title : n === 4 ? `Open the practice build: ${l.build.name}` : n <= 9 ? `Question ${n - 4} of 5: ${KIND_NAMES[l.questions[n - 5].kind]}` : n === 10 ? 'Let Claude mark your reasons' : 'In your game';

export function Lesson({id, screen}: {id: string; screen?: number}) {
  useStore();
  const [got, setGot] = useState<{l: L; warm: Warm | null} | null>(null), [bad, setBad] = useState(false);
  useEffect(() => { let on = true; setGot(null); setBad(false); Promise.all([loadLesson(id), pickWarm(id)]).then(([l, warm]) => on && setGot({l, warm}), () => on && setBad(true)); return () => { on = false; }; }, [id]);
  const low = got?.warm ? 0 : 1, n = Math.min(11, Math.max(low, screen ?? get().at[id] ?? low));
  useEffect(() => { if (got) { set(s => ({at: {...s.at, [id]: n}})); void loadBuild(got.l.build.code); } }, [got, id, n]);
  if (bad) return <Band over="Lesson" title="This lesson is not live"><p><a href="#/">Go to Home</a></p></Band>;
  if (!got) return <Band over="Lesson" title="Loading…" />;
  const {l, warm} = got, go = (k: number) => { location.hash = `#/lesson/${id}/${k}`; };
  const finish = () => { set(s => ({done: {...s.done, [id]: s.done[id] || Date.now()}, at: {...s.at, [id]: low}})); location.hash = homeOf(id); };
  const text = n === 0 && warm ? '' : screenText(l, n) + (n === 5 || n === 6 ? '' : n === 1 ? l.title : '');
  const over = <><span><b>Lesson {l.id}</b> · {topicName(l.topic)}</span><nav className="prog" aria-label="Screens">{SCREENS.map((s, i) => i >= low && <button type="button" key={i} aria-label={s} aria-current={i === n ? 'step' : undefined} className={i === n ? 'now' : i < n ? 'past' : ''} onClick={() => go(i)} />)}<span className="count">{n === 0 ? 'Warm-up' : `${n} of 11`}</span></nav></>;
  const kind = l.questions[n - 5]?.kind;
  // The warm-up is a question of another lesson, so this lesson explains no word of it.
  return <Words screen={`${id}/${n}`} taught={n === 0 ? [] : [...l.terms.map(t => t.name), ...(l.again ?? [])]}>
    <Band over={over} title={titleOf(l, n, warm)} focus={`${id}/${n}`} words={n === 1}><p className="where">{kind ? l.title : n === 0 ? `One question from lesson ${warm!.from}, with new numbers` : n === 1 ? `${l.title}. About ${l.minutes} minutes` : n === 11 ? 'Optional, no score' : SCREENS[n]}</p></Band>
    <main className="wrap play" key={`${id}/${n}`}>
      <Pictures all={l.pictures} text={text} />
      <Screen l={l} n={n} warm={warm} />
      <div className="nav"><Button label="Back" onClick={() => go(n - 1)} isDisabled={n === low} />
        {n === 0 && <Button label="Skip the warm-up" onClick={() => go(1)} />}
        {n < 11 ? <Button label="Next" variant="primary" onClick={() => go(n + 1)} /> : <Button label="Finish the lesson" variant="primary" onClick={finish} />}</div>
      <Stuck lesson={l.id} screen={SCREENS[n]} text={words => stuckBlock(l, n, words, n === 0 && warm ? warm : undefined)} />
    </main>
  </Words>;
}
