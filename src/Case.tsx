// The case study player: a start, ten or eleven questions with a build map, and the results with two written answers.
import {useEffect, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Theme} from '@astryxdesign/core/theme';
import {caseLabel} from '../shared/lesson.js';
import {near, read, show} from '../shared/numbers.js';
import type {Bars as B, Block, Case as C, CaseQuestion} from './types';
import {emptyCase, getCase, setCase, useCase, useStore} from './store';
import {loadBuild, loadCase, topicName} from './course';
import {caseMark, caseStuck} from './copy';
import {themes} from './themes';
import {CodeBox} from './Lesson';
import {Stuck} from './Stuck';
import {Band, Copy, Rich, Steps, Words} from './ui';
import {Again, Ask} from './Question';

const RESULTS = 14; // the topic colour of the results: "Build any skill"
// PoB shows millions, so 5.9 passes for 5.9 million.
const close = (v: number, a: number, within?: number) => near(v, a, within) || (v < 1000 && (near(v * 1e3, a) || near(v * 1e6, a)));

const Bars = ({b}: {b: B}) => <div className="barlist"><p><strong>{b.title}</strong></p>
  {b.rows.map(r => <div key={r.label} className={r.main ? 'bar main' : 'bar'}><span>{r.label}{r.note && <small>{r.note}</small>}</span><b>{r.value}</b><div className="track"><i style={{width: `${r.width}%`}} /></div></div>)}</div>;

const Why = ({blocks}: {blocks: Block[]}) => <div className="why">{blocks.map((b, i) => b.text ? <p key={i}><Rich>{b.text}</Rich></p> : b.bars ? <Bars key={i} b={b.bars} />
  : b.mix ? <div key={i} className="mix"><div className="sumbar">{b.mix.map(m => <i key={m.label} style={{width: `${m.width}%`, background: m.colour}} />)}</div><p className="sumtext">{b.mix.map(m => <span key={m.label}><i className="key" style={{background: m.colour}} />{m.label} {m.value}</span>)}</p></div>
  : <ul key={i} className="shares">{b.list!.map(x => <li key={x.name}><b>{x.big}</b><span><strong>{x.name}.</strong> <Rich>{x.text}</Rich></span></li>)}</ul>)}</div>;

function BuildMap({c, now, go}: {c: C; now?: string; go: (n: number) => void}) {
  const s = useCase(c.store);
  const box = (k: string) => { const b = c.boxes[k], i = c.questions.findIndex(q => q.box === k), w = c.written.findIndex(x => x.box === k), on = w < 0 ? Boolean(s.done[i]) : Boolean(s.w[w]?.trim());
    return <li key={k}><button type="button" className={`mapbox${on ? ' on' : ''}${k === now ? ' here' : ''}`} aria-current={k === now ? 'step' : undefined} onClick={() => go(w < 0 ? i + 1 : c.questions.length + 1)}>
      {b.picture && (on || !b.secret) ? <img src={b.picture.src} alt="" width={40} height={40} /> : <i aria-hidden="true">{on ? '!' : '?'}</i>}
      <span><b>{on ? b.name : b.until ?? b.name}</b><span>{on ? b.value : w < 0 ? `Question ${i + 1}` : `Written answer ${w + 1}`}</span></span></button></li>; };
  const lane = (k: keyof C['map'], name?: string) => <div className="lane">{name && <h3>{name}</h3>}<ul>{c.map[k].map(box)}</ul></div>;
  return <section className="map" aria-label="Build map">{lane('top')}{lane('damage', 'Damage')}{lane('defence', 'Staying alive')}{lane('foot')}</section>;
}

function Answer({c, q, i, next}: {c: C; q: CaseQuestion; i: number; next: () => void}) {
  const s = useCase(c.store), done = Boolean(s.done[i]), first = s.first[i], tried = s.tried[i] ?? [];
  const [typed, setTyped] = useState<string[]>(() => (q.numbers ?? []).map((_, j) => String(tried[j] ?? ''))), [odd, setOdd] = useState('');
  const solve = (how: true | 'shown') => setCase(c.store, {done: {...s.done, [i]: 1}, first: {...s.first, [i]: how === 'shown' ? how : first ?? true}});
  const miss = (all: (number | string)[]) => setCase(c.store, {tried: {...s.tried, [i]: all}, first: {...s.first, [i]: false}});
  const check = () => {
    const n = typed.map(read);
    if (n.some(Number.isNaN)) { setOdd(typed.length > 1 ? 'Type both numbers, such as 16,174 or 16.2k.' : 'Type a number, such as 16,174 or 16.2k.'); return; }
    setOdd('');
    if (q.numbers!.every((x, j) => close(n[j], x.number, x.within))) { setCase(c.store, {tried: {...s.tried, [i]: typed}}); solve(true); } else miss(typed);
  };
  return <Card><Again ask={q.ask} /><div className="answer">
    {q.numbers ? <div className="num">{q.numbers.map((x, j) => <TextInput key={x.label} label={x.label} value={done ? show(x.number) : typed[j]} inputMode="decimal" autoComplete="off" isReadOnly={done} onChange={t => setTyped(typed.map((o, k) => (k === j ? t : o)))} onEnter={check} />)}{!done && <Button label="Check" variant="primary" onClick={check} />}</div>
      : <div className="choices" role="group" aria-label="Choose one answer">{q.choices!.map((t, j) => <button type="button" key={t} className={done && j === q.choice ? 'yes' : tried.includes(j) ? 'no' : ''} disabled={done || tried.includes(j)} onClick={() => (j === q.choice ? solve(true) : miss([...tried, j]))}>{t}</button>)}</div>}
    <div className="result" aria-live="polite">
      {odd && <p>{odd}</p>}
      {!done && first === false && !odd && <><p className="say no">Not yet.</p><p><Rich>{q.hint}</Rich></p><Button label="Show the answer" onClick={() => solve('shown')} /></>}
      {done && <><p className="say yes">{first === true ? 'Right, first try.' : first === 'shown' ? 'Here is the answer.' : 'Right.'}</p><Why blocks={q.why} /><Button label={i + 1 < c.questions.length ? 'Next question' : 'See your results'} variant="primary" onClick={next} /></>}
    </div></div></Card>;
}

function Reset({c, go}: {c: C; go: (n: number) => void}) {
  const [sure, setSure] = useState(false);
  return <div><Button label={sure ? 'Click again to clear everything' : 'Clear my answers and start again'} onClick={() => { if (!sure) { setSure(true); return; } setCase(c.store, emptyCase); go(0); }} /></div>;
}

function Player({c, screen}: {c: C; screen?: number}) {
  const s = useCase(c.store), {mode, codes} = useStore(), last = c.questions.length + 1;
  const n = Math.min(last, Math.max(0, screen ?? getCase(c.store).at + 1)), q = c.questions[n - 1], count = Object.keys(s.done).length, all = count >= c.questions.length;
  useEffect(() => { if (getCase(c.store).at !== n - 1) setCase(c.store, {at: n - 1}); }, [c.store, n]);
  const go = (k: number) => { location.hash = `#/case/${c.id}/${k}`; };
  const waiting = c.questions.findIndex((_, i) => !s.done[i]), next = waiting < 0 ? last : waiting + 1;
  const topic = q?.topic ?? (n ? RESULTS : c.topic), good = c.questions.filter((_, i) => s.first[i] === true).length;
  const weak = [...new Set(c.questions.filter((x, i) => s.done[i] && s.first[i] !== true).map(x => topicName(x.topic)))];
  const over = <><span><b>{caseLabel(c.id)}</b> · {n === 0 ? 'A real ladder build' : topicName(topic)}</span><nav className="prog" aria-label="Questions">{c.questions.map((_, i) => <button type="button" key={i} aria-label={`Question ${i + 1}${s.done[i] ? ', done' : ''}`} aria-current={i === n - 1 ? 'step' : undefined} className={i === n - 1 ? 'now' : s.done[i] ? 'past' : ''} onClick={() => go(i + 1)} />)}<span className="count">{count} of {c.questions.length}</span></nav></>;
  const title = q ? `Question ${n} of ${c.questions.length}` : (n === 0 ? c.title : all ? `You got ${good} of ${c.questions.length} on the first try` : 'Finish the questions to fill the map');
  const under = q ? <p className="where">{c.title}</p> : n === 0 ? <p><Rich>{c.lead}</Rich></p> : <p>{weak.length ? `Look at these topics again: ${weak.join(', ')}.` : all ? 'Every topic held. Now use what you found.' : `${count} of ${c.questions.length} done.`}</p>;
  const code = () => loadBuild(c.code), empty = [0, 1].filter(i => !s.w[i]?.trim());
  return <Theme theme={themes[topic]} mode={mode}><Words screen={`${c.id}/${n}`}>
    <Band over={over} title={title} focus={`${c.id}/${n}`}>{under}</Band>
    <main className="wrap play case" key={n}>
      <div className="casework">
        {q ? <><Ask ask={q.ask} sub={q.sub} about={q.about} /><Card><Heading level={2}>Do this in PoB</Heading><Steps steps={q.steps} /><div className="again"><Text type="supporting" color="secondary">Did an earlier question change this build? Import it again before step 1.</Text><Copy label="Copy build code" text={code} /></div></Card><Answer key={n} c={c} q={q} i={n - 1} next={() => go(n + 1)} /></>
        : n === 0 ? <Card><Heading level={2}>Open the build</Heading><dl className="see casefacts">{c.see.map(x => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}<div><dt>easy to hard</dt><dd>{c.questions.length} questions</dd></div></dl>
          <Copy label="Copy build code" text={code} /><Steps steps={c.steps} /><Button label={all ? 'See your results' : count ? `Continue with question ${next}` : 'Start question 1'} variant="primary" onClick={() => go(next)} /></Card>
        : <><Card><Heading level={2}>What each piece is worth</Heading><div className="worth">{c.worth.map(b => <Bars key={b.title} b={b} />)}</div></Card>
          <Card><Heading level={2}>Now you choose</Heading><div className="stack"><p>These two answers need a reason, so Claude marks them.</p>
            {c.written.map((w, i) => <div key={i} className="written"><p><strong>{i + 1}. <Rich>{w.ask}</Rich></strong></p>{w.about && <p className="qabout"><strong>What this asks:</strong> <Rich>{w.about}</Rich></p>}<TextArea label={`Your answer ${i + 1}`} value={s.w[i] ?? ''} onChange={t => setCase(c.store, {w: s.w.map((o, k) => (k === i ? t : o))})} rows={4} width="100%" /></div>)}
            {empty.length > 0 && <p>Still empty: {empty.map(i => `answer ${i + 1}`).join(', ')}. You can copy anyway.</p>}
            <Copy label="Copy answers for Claude" variant="primary" done="Copied. Paste it into a new chat with Sonnet 5.6 on Medium." text={() => caseMark(c)} /><CodeBox />
            <p><strong>{codes[c.id] ? `Your score: ${c.id}-${codes[c.id]}` : 'Not marked yet.'}</strong></p></div></Card><Reset c={c} go={go} /></>}
        <Stuck lesson={caseLabel(c.id)} screen={q ? `question ${n}` : n ? 'results' : 'start'} text={words => caseStuck(c, n - 1, words)} />
        {!q && <p className="mut"><Rich>{`${c.note} Read more: ${c.sources.map(x => `[${x.name}](${x.url})`).join(', ')}.`}</Rich></p>}
      </div>
      <BuildMap c={c} now={q?.box} go={go} />
    </main></Words></Theme>;
}

export function Case({id, screen}: {id: string; screen?: number}) {
  const [c, setC] = useState<C | null>(null), [bad, setBad] = useState(false);
  useEffect(() => { let on = true; setC(null); setBad(false); loadCase(id).then(x => { if (on) { setC(x); void loadBuild(x.code); } }, () => on && setBad(true)); return () => { on = false; }; }, [id]);
  if (bad) return <Band over="Case study" title="This case study is not live"><p><a href="#/cases">Go to Case studies</a></p></Band>;
  return c ? <Player c={c} screen={screen} /> : <Band over="Case study" title="Loading…" />;
}
