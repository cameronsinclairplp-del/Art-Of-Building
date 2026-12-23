// The interactive diagram. Each position is a real engine run, so every number is a real PoB number.
import {useState} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Slider} from '@astryxdesign/core/Slider';
import {show} from '../shared/numbers.js';
import type {Lesson} from './types';
import {Rich} from './ui';

export function Diagram({d}: {d: Lesson['diagram']}) {
  const [at, setAt] = useState(0), o = d.options[at];
  return <Card>
    <Heading level={2}>{d.title}</Heading>
    <p className="gap"><Rich>{d.intro}</Rich></p>
    {d.kind === 'choose'
      ? <div className="choices row" role="group" aria-label={d.control}>{d.options.map((x, i) => <button type="button" key={i} aria-pressed={i === at} className={i === at ? 'on' : ''} onClick={() => setAt(i)}>{x.label}</button>)}</div>
      : <Slider label={d.control} value={at} min={0} max={d.options.length - 1} step={1} formatValue={i => d.options[i]?.label ?? ''} valueDisplay="text" onChange={(i: number) => setAt(i)} />}
    <div className="bars" role="group" aria-label={d.alt}>{d.show.map((s, i) => {
      const most = Math.max(...d.options.map(x => x.values[i])) || 1;
      return <div className="bar" key={i}><span>{s.label}</span><b>{show(o.values[i])}</b><div><i style={{width: `${(o.values[i] / most) * 100}%`}} /></div></div>;
    })}</div>
    <p className="told" aria-live="polite"><Rich>{o.say}</Rich></p>
  </Card>;
}
