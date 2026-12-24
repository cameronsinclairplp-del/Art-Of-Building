// The two exams: the marks, the rules, and the boxes that go to the marker. docs/EXAMS.md tells the marker what to do.
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import made from '../content/exams.json';
import {isDone} from './course';
import {examBlock, examStart, type ExamText} from './copy';
import {get, set, useStore} from './store';
import {Band, Copy, Steps} from './ui';

const exams = made.exams as ExamText[], CHAT = 'Copied. Paste it into a new Claude Code session with this course’s repo, with Opus 5.6 on High.';
const text = (key: string, box: string) => get().exams[key]?.[box] ?? '';
const write = (key: string, box: string, t: string) => set(s => ({exams: {...s.exams, [key]: {...s.exams[key], [box]: t}}}));

export const Exams = () => { useStore(); return <><Band over="Exams" title="Build alone, with no guide"><p>Do them after topic 14. Together they show that you can build any skill and say why.</p></Band><main className="wrap play">
  {exams.map(e => <Card key={e.id}><Heading level={2}>Exam {e.id}: {e.title}</Heading><p className="gap">{isDone(e.key) ? 'Passed' : e.lead}</p><Button label={`Open exam ${e.id}`} variant="primary" href={`#/exam/${e.id}`} /></Card>)}
</main></>; };

export function Exam({id}: {id: string}) {
  useStore();
  const e = exams.find(x => x.id === id);
  if (!e) return <Band over="Exams" title="This exam does not exist"><p><a href="#/exams">Go to Exams</a></p></Band>;
  const done = Boolean(get().done[e.key]), empty = e.boxes.filter(([b]) => !text(e.key, b).trim());
  const pass = () => set(s => { const d = {...s.done}; if (d[e.key]) delete d[e.key]; else d[e.key] = Date.now(); return {done: d}; });
  return <><Band over={<span><b>Exam {e.id}</b> · about {e.minutes / 60} hours</span>} title={e.title}><p>{e.lead}</p></Band>
    <main className="wrap play">
      <Card><Heading level={2}>Reach these marks</Heading><dl className="see gap">{e.marks.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p>The damage counts against a Pinnacle boss.</p></Card>
      <Card><Heading level={2}>The rules</Heading><ul className="rules gap">{made.rules.map(r => <li key={r}>{r}</li>)}</ul></Card>
      {e.first && <Card><Heading level={2}>Before you start</Heading><div className="stack"><p>{e.first.text}</p><TextInput label={e.first.label} value={text(e.key, 'skill')} onChange={t => write(e.key, 'skill', t)} autoComplete="off" /><Copy label="Copy the skill for Claude" done={CHAT} isDisabled={!text(e.key, 'skill').trim()} text={() => examStart(e)} /></div></Card>}
      <Card><Heading level={2}>Do the exam</Heading><Steps steps={e.steps} /></Card>
      <Card><Heading level={2}>Hand it in</Heading><div className="stack">
        {e.boxes.map(([b, label, help]) => <TextArea key={b} label={label} description={help} value={text(e.key, b)} onChange={t => write(e.key, b, t)} rows={b === 'code' ? 3 : 6} width="100%" />)}
        {empty.length > 0 && <p>Still empty: {empty.map(([, label]) => `“${label}”`).join(', ')}.</p>}
        <Copy label="Copy the exam for Claude" variant="primary" done={CHAT} isDisabled={!text(e.key, 'code').trim()} text={() => examBlock(e, made.rules)} />
        <p>{made.after}</p><div><Button label={done ? `Exam ${e.id} is not passed` : `I passed exam ${e.id}`} onClick={pass} /></div></div></Card>
    </main></>;
}
