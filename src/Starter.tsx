// The starter lesson, "Choose the core". Its text is in content/starter.json.
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import text from '../content/starter.json';
import {set, useStore} from './store';
import {isDone} from './course';
import {Stuck} from './Stuck';
import {Band, Rich, Steps, Words} from './ui';

const NAMES = ['Trigger', 'Damage', 'Place', 'Price'];
type Match = {checks: {say: string; why: string}[]; verdict: string};
const matches = text.matches as Record<string, Record<string, Match>>;

function Pick({label, names, value, pick}: {label: string; names: string[]; value: string; pick: (n: string) => void}) {
  return <div className="control"><span className="clabel">{label}</span><div className="choices row" role="group" aria-label={label}>{names.map(n => <button type="button" key={n} aria-pressed={n === value} className={n === value ? 'on' : ''} onClick={() => pick(n)}>{n}</button>)}</div></div>;
}

export function Starter() {
  useStore();
  const [core, setCore] = useState(text.cores[0].name), [skill, setSkill] = useState(text.skills[0]), [tries, setTries] = useState<number[][]>(text.questions.map(() => []));
  const m = matches[core][skill], coreText = text.cores.find(c => c.name === core)!.text, answered = tries.filter(t => t.length).length;
  const good = tries.filter((t, i) => t[0] === text.questions[i].choice).length;
  const stuck = (words: string) => `I am stuck in the starter lesson "Choose the core" (Path of Exile 1, patch 3.30).
What confuses me: ${words.trim() || '(not written)'}
On screen: ${core} with ${skill}.
Core text: ${coreText}
The four checks said: ${m.checks.map(c => `${c.say}: ${c.why}`).join(' ')} ${m.verdict}
My quiz answers: ${text.questions.map((q, i) => `${i + 1}. ${q.ask} -> ${tries[i].length ? `${q.choices[tries[i][0]]} (${tries[i][0] === q.choice ? 'right' : 'wrong'})` : 'not answered'}`).join(' ')}

Explain it in short, plain sentences, with one small example. If I have a question left to answer, do not give me its answer.
`;
  const finish = () => { set(s => ({done: {...s.done, starter: s.done.starter || Date.now()}})); location.hash = '#/'; };
  return <Words screen="starter"><Band over={<span><b>Starter lesson</b> · Choose the core</span>} title={text.title}><p className="where">About 10 minutes</p></Band>
    <main className="wrap play">
      <Card><div className="idea">{text.intro.map(t => <p key={t}><Rich>{t}</Rich></p>)}</div></Card>
      <Card><Heading level={2}>The four checks</Heading><Steps steps={text.checks} /><p className="told box">{text.checksNote}</p></Card>
      <Card><Heading level={2}>Test a match</Heading><div className="match">
        <div className="controls"><Pick label="Pick a core." names={text.cores.map(c => c.name)} value={core} pick={setCore} /><Pick label="Pick a skill." names={text.skills} value={skill} pick={setSkill} /><p>{coreText}</p></div>
        <div aria-live="polite"><dl className="checks">{m.checks.map((c, i) => <div key={i}><dt>{NAMES[i]}</dt><dd>{i < 3 && <strong className={/^(No|Neither)$/.test(c.say) ? 'bad' : /^(Partly|Packs)$/.test(c.say) ? 'half' : 'good'}>{c.say}. </strong>}{c.why}</dd></div>)}</dl><p className="told box">{m.verdict}</p></div></div></Card>
      <Card><Heading level={2}>Two matches, taken apart</Heading><div className="idea small">{text.examples.map(t => <p key={t}><Rich>{t}</Rich></p>)}</div></Card>
      <Card><Heading level={2}>Five questions</Heading><ol className="quiz">{text.questions.map((q, i) => { const t = tries[i], right = t.includes(q.choice);
        return <li key={q.ask}><p><strong>{i + 1}. {q.ask}</strong></p><div className="choices" role="group" aria-label={q.ask}>{q.choices.map((c, j) => <button type="button" key={c} className={right && j === q.choice ? 'yes' : t.includes(j) ? 'no' : ''} disabled={right || t.includes(j)} onClick={() => setTries(tries.map((o, k) => (k === i ? [...o, j] : o)))}>{c}</button>)}</div>
          <div className="result" aria-live="polite">{right ? <><p className="say yes">Right.</p><p>{q.why}</p></> : t.length > 0 && <><p className="say no">Not this one.</p><p>Read the text again and try once more.</p></>}</div></li>; })}</ol>
        <div aria-live="polite">{answered === text.questions.length && <p className="told box">First try: {good} out of {text.questions.length}.</p>}</div></Card>
      <Card><Heading level={2}>In your game</Heading><Steps steps={text.game} /></Card>
      <Card><Heading level={2}>Next</Heading><p className="gap"><a href="#/case/C1">Case study 1: Penance Brand</a>. {text.next}</p><Button label={isDone('starter') ? 'Back to Home' : 'Finish the lesson'} variant="primary" onClick={finish} /></Card>
      <Stuck lesson="Starter lesson" screen={`${core} with ${skill}`} text={stuck} />
      <p className="mut"><Rich>{`${text.note} Read more: ${text.sources.map(x => `[${x.name}](${x.url})`).join(', ')}.`}</Rich></p>
    </main></Words>;
}
