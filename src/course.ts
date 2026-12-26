import made from './made/course.json';
import {caseLabel, isSsf} from '../shared/lesson.js';
import type {Case, CaseEntry, Course, Lesson, Topic, TopicId} from './types';
import {get, getCase} from './store';

export const course = made as Course;
export const SITE = 'https://cameronsinclairplp-del.github.io/Art-Of-Building/';
const files = import.meta.glob<Lesson>('./made/lessons/*.json', {import: 'default'});
const builds = import.meta.glob<string>('./made/builds/**/*.json', {import: 'code'});
export const loadLesson = (id: string) => files[`./made/lessons/${id}.json`]?.() ?? Promise.reject(new Error(`no lesson ${id}`));
export const loadBuild = (name: string) => builds[`./made/builds/${name}.json`]();

const studies = import.meta.glob<Case>('./made/cases/*.json', {import: 'default'});
export const loadCase = (id: string) => studies[`./made/cases/${id}.json`]?.() ?? Promise.reject(new Error(`no case study ${id}`));

/** Topics 1 to 14 and the SSF section have their own lists. These two hold everything. */
export const allTopics: Topic[] = [...course.topics, ...course.ssf.topics];
export const allCases: CaseEntry[] = [...course.cases, ...course.ssf.cases];
export const topicName = (id: TopicId) => (id === 0 ? 'Start here' : allTopics.find(t => t.id === id)!.name);
/** The page that lists this lesson, case study or topic. */
export const homeOf = (id: TopicId) => (isSsf(id) ? '#/ssf' : '#/');
export type Item = {key: string; title: string; href: string; minutes: number; topic: TopicId; label: string};
const lessonItem = (l: Course['live'][number]): Item => ({key: l.id, title: l.title, href: `#/lesson/${l.id}`, minutes: l.minutes, topic: l.topic, label: `Lesson ${l.id}`});
const caseItem = (c: CaseEntry): Item => ({key: c.id, title: c.title, href: `#/case/${c.id}`, minutes: c.minutes, topic: c.topic, label: caseLabel(c.id)});
export const starter: Item = {key: 'starter', title: 'Choose the core', href: '#/starter', minutes: 10, topic: 13, label: 'Starter lesson'};
export const caseItems = allCases.map(caseItem);

/** Everything of topics 1 to 14 that is live, in the order that he does it: start here, part 1 with its case study, then the rest. */
export const path: Item[] = (() => {
  const at = (id: string) => course.live.filter(l => l.id === id).map(lessonItem);
  const rest = course.live.filter(l => l.id !== '0.0' && !course.part1.includes(l.id));
  const after = (k: string) => course.cases.filter(c => c.after === k).map(caseItem);
  return [starter, ...at('0.0'), ...course.part1.flatMap(at), ...after('part1'), ...course.topics.flatMap(t => [...rest.filter(l => l.topic === t.id).map(lessonItem), ...after(String(t.id))])];
})();

/** The SSF section has its own order, and its own "Continue". */
export const ssfPath: Item[] = course.ssf.topics.flatMap(t => [...course.live.filter(l => l.topic === t.id).map(lessonItem), ...course.ssf.cases.filter(c => c.after === t.id).map(caseItem)]);

const caseDone = (key: string) => { const c = allCases.find(x => x.id === key); return Boolean(c) && Object.keys(getCase(c!.store).done).length >= c!.count; };
export const isDone = (key: string) => Boolean(get().done[key] || get().codes[key]) || caseDone(key);
export const nextItem = (list = path) => list.find(i => !isDone(i.key));
