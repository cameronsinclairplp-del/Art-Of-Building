// The shape of the files that tools/site/pack.mjs makes.
export type Version = {ask: string; about?: string; steps: string[]; predict?: string; label?: string; number?: number; within?: number; choice?: number; choices?: string[]; hint: string; why: string; key?: string; code?: string; copy?: {label: string; text: string}; builds?: {label: string; code: string}[]; /** Every build that the question names. */ opens?: {label: string; code: string}[]};
export type Question = {kind: 'find' | 'change' | 'compare' | 'explain' | 'transfer'; guide?: string; versions: Version[]};
export type Picture = {name: string; src: string; alt: string};
export type Sheet = {hitDps: number; combinedDps: number; hitsPerSecond: number; critChance: number; life: number; energyShield: number; effectiveHitPool: number; lowestMaxHit: number;
  resist: Record<string, number>; resistCap: Record<string, number>; manaCostPerSecond: number; manaRegenPerSecond: number; str: number; strNeeded: number; dex: number; dexNeeded: number; int: number; intNeeded: number;
  level: number; itemLevelNeeded: number; manaUnreserved: number; lifeUnreserved: number; minion?: Minion};
/** One minion of the main skill. Only a lesson of the SSF section has it. */
export type Minion = {combinedDps: number; limit: number; all: number; poisonChance: number; life: number; resist: Record<string, number>; lifeCostPerSecond: number; lifeRegenPerSecond: number};
/** One part of an item: a modifier, or the base type. d: how far each tile moves without it, in per cent. also: the other numbers that it moves. sockets: the base type holds gems. */
export type ItemPart = {text: string; kind: 'base' | 'implicit' | 'prefix' | 'suffix' | 'bench' | 'modifier'; key?: boolean; facts?: string[]; sockets?: boolean; d: number[];
  also: {label: string; from: number; to: number; unit?: string; digits?: number; signed?: boolean; need?: number}[];
  /** Only the base type has this: what it gives her, as amounts. */
  gives?: {label: string; value: number; unit?: string; digits?: number}[]};
/** The item of one option of a diagram, part by part. The part with the biggest move comes first. shared/lesson.js makes it from the reading "item". */
export type Item = {slot: string; name: string; base: string; rarity: string; itemLevel: number; needs: string; picture?: string;
  source?: 'Drop' | 'Vendor' | 'Vendor recipe' | 'Quest' | 'Crafting bench' | 'Craft'; from?: string; how?: string; parts: ItemPart[]};
export type Diagram = {
  view: 'tiles' | 'sum' | 'sheet' | 'pool' | 'circle'; compare: 'start' | 'last'; title: string; intro: string; alt: string; start: string;
  controls: {kind: 'choose' | 'switch' | 'slide'; label: string; options: {label: string; say?: string; item?: Item}[]}[];
  show: {label: string; unit?: string; digits?: number}[];
  states: Record<string, {v: number[]; sheet?: Sheet; pool?: {weights: number[]; at: number}}>;
};
/** 1 to 14, or S0 to S5 for the SSF section. 0 is "Start here". */
export type TopicId = number | string;
export type Lesson = {
  id: string; topic: TopicId; title: string; minutes: number;
  idea: {sentence: string; more: string[]};
  diagram: Diagram;
  example: {title: string; lines: string[]; result: string};
  build: {name: string; steps: string[]; code: string; see: {label: string; value: string}[]};
  questions: Question[];
  game: {task: string; rule: string};
  pictures: Picture[];
  /** The words that it explains: new ones, and words of topics 1 to 14 that it explains again. */
  terms: {name: string; meaning: string}[]; again?: string[];
};
export type Topic = {id: TopicId; name: string; outcome: string; lessons: string[]; check?: {from: string; question: 1 | 2; lessons: string[]}[]};
export type CaseEntry = {id: string; title: string; minutes: number; after: string; topic: TopicId; store: string; count: number};
export type Course = {
  part1: string[]; cases: CaseEntry[]; topics: Topic[]; ssf: {topics: Topic[]; cases: CaseEntry[]};
  decks: {file: string; topic: TopicId; cards: number}[];
  live: {id: string; topic: TopicId; title: string; minutes: number}[];
  terms: {name: string; meaning: string; lesson?: string}[]; sources: {name: string; url: string; lesson: string}[];
  /** Names of gems and items that hold a word of the Glossary, such as Chance to Poison. No word button stands inside them. */
  names: string[];
};

export type Bars = {title: string; rows: {label: string; value: string; width: number; main?: boolean; note?: string}[]};
export type Block = {text?: string; bars?: Bars; mix?: {label: string; colour: string; width: number; value: string}[]; list?: {big: string; name: string; text: string}[]};
export type CaseQuestion = {topic: TopicId; box: string; ask: string; sub?: string; about?: string; steps: string[]; hint: string; why: Block[]; numbers?: {label: string; number: number; within?: number}[]; choices?: string[]; choice?: number};
export type Box = {name: string; value: string; until?: string; secret?: boolean; picture?: {src: string; alt: string}};
export type Case = {
  id: string; title: string; store: string; topic: TopicId; lead: string; code: string; see: {label: string; value: string}[]; steps: string[];
  questions: CaseQuestion[]; map: Record<'top' | 'damage' | 'defence' | 'foot', string[]>; boxes: Record<string, Box>; worth: Bars[]; written: {ask: string; about?: string; topic?: TopicId; box?: string}[];
  marking: {build: string; rules: string[]; facts: string[]}; note: string; sources: {name: string; url: string}[];
};
