import made from './made/course.json';
import type {Case, Course, Lesson} from './types';
import {get, getCase} from './store';

export const course = made as Course;
export const SITE = 'https://cameronsinclairplp-del.github.io/Art-Of-Building/';
const files = import.meta.glob<Lesson>('./made/lessons/*.json', {import: 'default'});
const builds = import.meta.glob<string>('./made/builds/**/*.json', {import: 'code'});
export const loadLesson = (id: string) => files[`./made/lessons/${id}.json`]?.() ?? Promise.reject(new Error(`no lesson ${id}`));
export const loadBuild = (name: string) => builds[`./made/builds/${name}.json`]();

const studies = import.meta.glob<Case>('./made/cases/*.json', {import: 'default'});
export const loadCase = (id: string) => studies[`./made/cases/${id}.json`]?.() ?? Promise.reject(new Error(`no case study ${id}`));

export const topicName = (n: number) => (n === 0 ? 'Start here' : course.topics[n - 1].name);
export type Item = {key: string; title: string; href: string; minutes: number; topic: number; label: string};
const lessonItem = (l: Course['live'][number]): Item => ({key: l.id, title: l.title, href: `#/lesson/${l.id}`, minutes: l.minutes, topic: l.topic, label: `Lesson ${l.id}`});
const caseItem = (c: Course['cases'][number]): Item => ({key: c.id, title: c.title, href: `#/case/${c.id}`, minutes: c.minutes, topic: c.topic, label: `Case study ${c.id.slice(1)}`});
export const starter: Item = {key: 'starter', title: 'Choose the core', href: '#/starter', minutes: 10, topic: 13, label: 'Starter lesson'};
export const caseItems = course.cases.map(caseItem);

/** Everything that is live, in the order that he does it: start here, part 1 with its case study, then the rest. */
export const path: Item[] = (() => {
  const at = (id: string) => course.live.filter(l => l.id === id).map(lessonItem);
  const rest = course.live.filter(l => l.id !== '0.0' && !course.part1.includes(l.id));
  const after = (k: string) => course.cases.filter(c => c.after === k).map(caseItem);
  return [starter, ...at('0.0'), ...course.part1.flatMap(at), ...after('part1'), ...course.topics.flatMap(t => [...rest.filter(l => l.topic === t.id).map(lessonItem), ...after(String(t.id))])];
})();

const caseDone = (key: string) => { const c = course.cases.find(x => x.id === key); return Boolean(c) && Object.keys(getCase(c!.store).done).length >= c!.count; };
export const isDone = (key: string) => Boolean(get().done[key] || get().codes[key]) || caseDone(key);
export const nextItem = () => path.find(i => !isDone(i.key));
