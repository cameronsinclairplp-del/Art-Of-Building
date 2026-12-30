// A question that the page checks: a number or a choice. Lessons and warm-ups use it.
import {useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {near, read, show} from '../shared/numbers.js';
import type {Version} from './types';
import type {Answer} from './store';
import {Copy, Rich, Steps, useRich} from './ui';
import {loadBuild} from './course';
import {onSite} from '../shared/lesson.js';
import {choose, due, forPhone, importBuild, isImport, isReady, laterTabs, openPanel, showStep, stepOf, useAnswerBox, useJob, useOnPhone, usePanel, type Job} from './phone/panel';

// A step with a link sends the learner to another tool, such as Craft of Exile.
// An answer below 1, such as a chance of 0.536%, needs three decimals.
const plain = (n: number) => (Math.abs(n) < 1 ? show(n, 3) : Math.abs(n) < 10 && !Number.isInteger(n) ? show(n, 2) : show(n));
const isLink = (t: string) => t.includes('](http'), inPob = (v: Version) => !v.steps.some(isLink);
/** Some steps are on another site, and the others are in PoB. The panel does those. */
const partPob = (v: Version) => (inPob(v) && !onSite(v.steps[0] ?? '')) || v.steps.some(t => !onSite(t) && /\bPoB\b|\btab\b|\bRead (Hit|Total|Full|Combined|Effective) |^Import\b|^Hold the pointer over\b/.test(t));

/** The question in full, and what kind of answer fits. It stands above the steps, so that he knows the goal first. */
export function Ask({ask, sub, about}: {ask: string; sub?: string; about?: string}) { const {body, note} = useRich(ask); return <section className="q" aria-label="The question">
  <p className="qlabel">The question</p>
  <h2>{body}</h2>{note}
  {sub && <p><Rich>{sub}</Rich></p>}
  {about && <p className="qabout"><strong>What this asks:</strong> <Rich>{about}</Rich></p>}
</section>; }
/** The same question again, directly above the answers. */
export const Again = ({ask}: {ask: string}) => <p className="qagain"><Rich>{ask}</Rich></p>;

/** The steps for the phone panel. Each step has "Show me", which opens the panel at the right place. */
export function PanelCard({job, children}: {job: Job; children?: ReactNode}) {
  const p = usePanel(), here = p.ready && due(job, stepOf({...p, job})).includes(p.build ?? ''); useJob(job);
  return <Card><div className="panelcard">
    <Heading level={2}>Do this in Path of Building</Heading>
    {children}
    <div className="again">{p.ready && !here ? <Button label="Import the build of this question" variant="primary" onClick={importBuild} /> : <Button label="Open the panel" variant="primary" onClick={openPanel} />}
      {here && p.changed && <Button label="Import the build again" onClick={importBuild} />}</div>
    <ol className="steps show">{job.steps.map((t, i) => <li key={i} aria-current={p.open && i === stepOf(p) ? 'step' : undefined}><span><Rich>{forPhone(t)}</Rich></span>{!onSite(t) && <Button size="sm" label={isImport(t) ? 'Import' : 'Show me'} onClick={() => showStep(i)} />}</li>)}</ol>
    <button type="button" className="swap" onClick={() => choose(false)}>Use PoB on a PC</button>
  </div></Card>;
}
/** The steps of a question. lesson: its own lesson, so that the page knows if the panel can do it. */
export function Task({v, code, home = code, lesson, title = 'This question'}: {v: Version; code: string; home?: string; lesson?: string; title?: string}) {
  const phone = useOnPhone(), can = partPob(v) && isReady(lesson);
  if (!v.steps.length) return null;
  if (can && phone) return <PanelCard job={{key: `${lesson} ${v.ask}`, title, steps: v.steps, code: v.code ?? code, home, opens: v.opens, asks: `${v.ask} ${v.label ?? ''}`}} />;
  const later = laterTabs(v.steps);
  return <Card>
    <Heading level={2}>{inPob(v) ? 'Do this in PoB' : 'Do this'}</Heading>
    {phone && partPob(v) && lesson && <p className="qabout">The phone panel cannot do this lesson yet{later.length > 0 && `: it needs the ${later.join(' tab and the ')} tab`}. Use PoB on a PC for it.</p>}
    <Steps steps={v.steps} />
    {v.copy && <div className="again"><Text type="supporting" color="secondary">This text is for the tool in the steps.</Text><Copy label={v.copy.label} text={() => v.copy!.text} /></div>}
    {inPob(v) && <div className="again"><Text type="supporting" color="secondary">{v.code ? (v.steps.some(t => /“Import\.\.\.”|Compare tab/.test(t)) ? 'This code is for the Compare tab.' : 'This question uses its own build. Import it first.') : 'Did an earlier question change this build? Import it again before step 1.'}</Text><Copy label="Copy build code" text={() => loadBuild(v.code ?? code)} />{v.builds?.map(b => <Copy key={b.code} label={b.label} text={() => loadBuild(b.code)} />)}</div>}
    {can && <button type="button" className="swap" onClick={() => { choose(true); }}>Use the phone panel</button>}
  </Card>;
}

export function Checked({v, a, save}: {v: Version; a: Answer; save: (a: Partial<Answer>) => void}) {
  const [typed, setTyped] = useState(''), [odd, setOdd] = useState('');
  const isNumber = v.number !== undefined, waiting = Boolean(v.predict) && !a.predict?.trim() && !a.mark;
  const right = (t: string) => save({tries: [...a.tries, t], mark: a.tries.length ? 'H' : 'R'});
  const wrong = (t: string) => save({tries: [...a.tries, t]});
  const check = () => {
    if (waiting || a.mark) return;
    const n = read(typed);
    if (Number.isNaN(n)) { setOdd('Type a number, such as 16,174 or 16.2k.'); return; }
    setOdd('');
    if (near(n, v.number!, v.within)) right(typed.trim()); else wrong(typed.trim());
  };
  useAnswerBox((label, value) => {
    if (a.mark) return 'You have the answer already.';
    if (!isNumber) return 'This question has choices. Choose one below the steps.';
    const n = /-?\d[\d.,]*[kKmM]?%?/.exec(value)?.[0]; if (!n) return 'This is not a number.';
    setTyped(n); return waiting ? 'It is in the box. Write what you expect first.' : `In your answer: ${label} ${n}`;
  });
  const last = a.tries.at(-1);
  return <Card data-answer="">
    <Again ask={v.ask} />
    {v.predict && <div className="predict"><TextInput label="What do you expect?" description={v.predict} value={a.predict ?? ''} isReadOnly={Boolean(a.mark)} onChange={t => save({predict: t})} /></div>}
    {isNumber ? <div className="num">
      <TextInput label={v.label ? (inPob(v) ? `${v.label} in PoB` : v.label) : 'Your answer'} value={a.mark ? plain(v.number!) : typed} inputMode="decimal" autoComplete="off" isReadOnly={Boolean(a.mark)} isDisabled={waiting} disabledMessage="Write what you expect first." onChange={setTyped} onEnter={check} />
      {!a.mark && <Button label="Check" variant="primary" onClick={check} isDisabled={waiting} />}
    </div> : <div className="choices" role="group" aria-label="Choose one answer">{v.choices!.map((c, i) => {
      const out = a.tries.includes(c) && i !== v.choice, yes = Boolean(a.mark) && i === v.choice;
      return <button type="button" key={i} className={yes ? 'yes' : out ? 'no' : ''} disabled={Boolean(a.mark) || out || waiting} onClick={() => (i === v.choice ? right(c) : wrong(c))}>{c}</button>;
    })}</div>}
    <div className="result" aria-live="polite">
      {odd && <p>{odd}</p>}
      {!a.mark && last && !odd && <><p className="say no">Not yet.</p>{isNumber && <p>You typed {last}.</p>}<p><Rich>{v.hint}</Rich></p><Button label="Show the answer" onClick={() => save({mark: 'W'})} /></>}
      {a.mark && <><p className="say yes">{a.mark === 'R' ? 'Right, first try.' : a.mark === 'H' ? 'Right.' : 'Here is the answer.'}</p>
        {v.predict && a.predict && <p>You expected {a.predict}. PoB shows {isNumber ? `${v.label ? v.label + ': ' : ''}${plain(v.number!)}` : v.choices![v.choice!]}.</p>}
        <p><Rich>{v.why}</Rich></p></>}
    </div>
  </Card>;
}
