// "I'm stuck": a block for a new Claude chat, and a note for the builder. Every lesson, the starter lesson and every case study has it.
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {set} from './store';
import {Copy} from './ui';

export function Stuck({lesson, screen, text}: {lesson: string; screen: string; text: (words: string) => string | Promise<string>}) {
  const [words, setWords] = useState(''), [said, say] = useState('');
  const keep = () => {
    if (!words.trim()) { say('Type what confuses you first.'); return; }
    set(s => ({notes: [...s.notes, {lesson, screen, text: words.trim()}]})); setWords(''); say('Saved for the learner report.');
  };
  return <Card><Collapsible trigger={<b>I’m stuck</b>} defaultIsOpen={false}><div className="stuck">
    <TextArea label="What confuses you?" value={words} onChange={setWords} rows={3} width="100%" />
    <div className="row"><Copy label="Copy for Claude" done="Copied. Paste it into a new Claude chat." text={() => text(words)} />
      <div className="copy"><Button label="Save for the builder" onClick={keep} /><span role="status"><Text type="supporting" color="secondary">{said}</Text></span></div></div>
  </div></Collapsible></Card>;
}
