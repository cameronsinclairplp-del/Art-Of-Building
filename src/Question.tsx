// A question that the page checks: a number or a choice. Lessons and warm-ups use it.
import {useState} from 'react';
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

// A step with a link sends the learner to another tool, such as Craft of Exile.
// An answer below 1, such as a chance of 0.536%, needs three decimals.
const plain = (n: number) => (Math.abs(n) < 1 ? show(n, 3) : Math.abs(n) < 10 && !Number.isInteger(n) ? show(n, 2) : show(n));
const inPob = (v: Version) => !v.steps.some(t => t.includes('](http'));

/** The question in full, and what kind of answer fits. It stands above the steps, so that he knows the goal first. */
export function Ask({ask, sub, about}: {ask: string; sub?: string; about?: string}) { const {body, note} = useRich(ask); return <section className="q" aria-label="The question">
  <p className="qlabel">The question</p>
  <h2>{body}</h2>{note}
  {sub && <p><Rich>{sub}</Rich></p>}
  {about && <p className="qabout"><strong>What this asks:</strong> <Rich>{about}</Rich></p>}
</section>; }
/** The same question again, directly above the answers. */
export const Again = ({ask}: {ask: string}) => <p className="qagain"><Rich>{ask}</Rich></p>;

export const Task = ({v, code}: {v: Version; code: string}) => v.steps.length ? <Card>
  <Heading level={2}>{inPob(v) ? 'Do this in PoB' : 'Do this'}</Heading>
  <Steps steps={v.steps} />
  {v.copy && <div className="again"><Text type="supporting" color="secondary">This text is for the tool in the steps.</Text><Copy label={v.copy.label} text={() => v.copy!.text} /></div>}
  {inPob(v) && <div className="again"><Text type="supporting" color="secondary">{v.code ? (v.steps.some(t => /“Import\.\.\.”|Compare tab/.test(t)) ? 'This code is for the Compare tab.' : 'This question uses its own build. Import it first.') : 'Did an earlier question change this build? Import it again before step 1.'}</Text><Copy label="Copy build code" text={() => loadBuild(v.code ?? code)} />{v.builds?.map(b => <Copy key={b.code} label={b.label} text={() => loadBuild(b.code)} />)}</div>}
</Card> : null;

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
  const last = a.tries.at(-1);
  return <Card>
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
