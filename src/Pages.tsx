// The smaller pages: Decks, Case studies, My build guide, Glossary and Sources.
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {caseLabel, isSsf} from '../shared/lesson.js';
import {allTopics, caseItems, course, isDone, topicName} from './course';
import type {TopicId} from './types';
import {get, useStore} from './store';
import {Band, Copy} from './ui';

const deckLine = (n: TopicId) => `Make the Quizlet deck for topic ${n}. Follow https://raw.githubusercontent.com/cameronsinclairplp-del/Art-Of-Building/main/docs/DECK-PROMPT.md`;
const deckText = async (file: string) => { const r = await fetch(`${import.meta.env.BASE_URL}decks/${file}`); if (!r.ok) throw new Error(file); return r.text(); };

export function Decks() {
  useStore();
  const rest = allTopics.filter(t => { const live = course.live.filter(l => l.topic === t.id); return live.length === t.lessons.length && live.every(l => isDone(l.id)) && !course.decks.some(d => d.topic === t.id); });
  return <><Band over="Decks" title="Cards that you type from memory"><p>Do a deck the day after the last lesson of its topic.</p></Band><main className="wrap play">
    {course.decks.map(d => <Card key={d.file}><Heading level={2}>{d.topic === 0 ? 'Starter deck: choose the core' : `Topic ${d.topic}: ${topicName(d.topic)}`}</Heading><p className="gap">{d.cards} cards.</p><Copy label="Copy for Quizlet" variant="primary" done={`Copied ${d.cards} cards.`} text={() => deckText(d.file)} /></Card>)}
    {rest.map(t => <Card key={t.id}><Heading level={2}>Topic {t.id}: {t.name}</Heading><p className="gap">This topic has no deck yet. Paste the line into a new Claude chat with Opus 5.6 on Medium.</p><Copy label="Copy the deck line" text={() => deckLine(t.id)} /></Card>)}
    <p className="mut">In Quizlet, make a new set, choose Import and paste. The separator is Tab.</p>
  </main></>;
}

export function Cases() {
  useStore();
  return <><Band over="Case studies" title="Take a real ladder build apart"><p>One comes after about every ten lessons.</p></Band><main className="wrap play">
    {caseItems.map(c => <Card key={c.key}><Heading level={2}>{c.label}: {c.title}</Heading><p className="gap">{isDone(c.key) ? (get().codes[c.key] ? `Score ${get().codes[c.key]}` : 'Done. Not marked yet') : `About ${c.minutes} minutes`}</p><Button label={isDone(c.key) ? 'Open again' : 'Start the case study'} variant="primary" href={c.href} /></Card>)}
  </main></>;
}

/** His reasons, in two lists: topics 1 to 14, and the SSF section. */
export function Guide() {
  const s = useStore(), all = course.live.filter(l => s.guide[l.id]?.trim());
  const list = (ssf: boolean, name: string, none: string) => { const lines = all.filter(l => isSsf(l.id) === ssf);
    return <Card><Heading level={2}>{name}</Heading>{lines.length ? <><ol className="mine gap">{lines.map(l => <li key={l.id}><p>{s.guide[l.id]}</p><p className="mut">Lesson <a href={`#/lesson/${l.id}/7`}>{l.id} {l.title}</a></p></li>)}</ol><Copy label={`Copy ${name.replace('My', 'my')}`} text={() => lines.map(l => `${l.id} ${l.title}: ${s.guide[l.id]}`).join('\n')} /></> : <p className="gap">{none}</p>}</Card>; };
  return <><Band over="My build guide" title="The reasons that you wrote"><p>Each choice for a course character adds one line here.</p></Band><main className="wrap play">
    {list(false, 'My build guide', 'No line yet. Question 3 of a lesson can ask you to choose something. Your reason goes here.')}
    {list(true, 'My SSF plan', 'No line yet. The lessons of the SSF section put your reasons here: what you craft now, what you farm first, and what you leave.')}
  </main></>;
}

export const Glossary = () => <><Band over="Glossary" title="The words of the course" /><main className="wrap play"><Card><dl className="terms">{course.terms.map(t => <div key={t.name}><dt>{t.name}</dt><dd>{t.meaning} {t.lesson ? <a href={`#/lesson/${t.lesson}`}>Lesson {t.lesson}</a> : <a href="#/ssf">SSF section</a>}</dd></div>)}</dl></Card></main></>;

export const Sources = () => <><Band over="Sources" title="Where the facts come from"><p>Every number comes from the engine of Path of Building.</p></Band><main className="wrap play"><Card><ul className="sources">{course.sources.map((x, i) => <li key={i}><a href={x.url} target="_blank" rel="noreferrer">{x.name}</a> <span className="mut">{/^S?C/.test(x.lesson) ? caseLabel(x.lesson) : `Lesson ${x.lesson}`}</span></li>)}</ul></Card></main></>;
