// The shape of the files that tools/site/pack.mjs makes.
export type Version = {ask: string; steps: string[]; predict?: string; label?: string; number?: number; choice?: number; choices?: string[]; hint: string; why: string; key?: string; code?: string; copy?: {label: string; text: string}};
export type Question = {kind: 'find' | 'change' | 'compare' | 'explain' | 'transfer'; guide?: string; versions: Version[]};
export type Picture = {name: string; src: string; alt: string};
export type Sheet = {hitDps: number; combinedDps: number; hitsPerSecond: number; critChance: number; life: number; energyShield: number; effectiveHitPool: number; lowestMaxHit: number;
  resist: Record<string, number>; resistCap: Record<string, number>; manaCostPerSecond: number; manaRegenPerSecond: number; str: number; strNeeded: number; dex: number; dexNeeded: number; int: number; intNeeded: number};
export type Diagram = {
  view: 'tiles' | 'sum' | 'sheet' | 'pool'; compare: 'start' | 'last'; title: string; intro: string; alt: string; start: string;
  controls: {kind: 'choose' | 'switch' | 'slide'; label: string; options: {label: string; say?: string}[]}[];
  show: {label: string; unit?: string; digits?: number}[];
  states: Record<string, {v: number[]; sheet?: Sheet; pool?: {weights: number[]; at: number}}>;
};
export type Lesson = {
  id: string; topic: number; title: string; minutes: number;
  idea: {sentence: string; more: string[]};
  diagram: Diagram;
  example: {title: string; lines: string[]; result: string};
  build: {name: string; steps: string[]; code: string; see: {label: string; value: string}[]};
  questions: Question[];
  game: {task: string; rule: string};
  pictures: Picture[];
};
export type Topic = {id: number; name: string; outcome: string; lessons: string[]};
export type Course = {
  part1: string[]; cases: {id: string; title: string; href: string; minutes: number; after: string}[]; topics: Topic[];
  decks: {file: string; topic: number; cards: number}[];
  live: {id: string; topic: number; title: string; minutes: number}[];
  terms: {name: string; meaning: string; lesson: string}[]; sources: {name: string; url: string; lesson: string}[];
};
