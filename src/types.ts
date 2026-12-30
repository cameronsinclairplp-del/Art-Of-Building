// The shape of the files that tools/site/pack.mjs makes.
export type Version = {ask: string; about?: string; steps: string[]; predict?: string; label?: string; number?: number; within?: number; choice?: number; choices?: string[]; hint: string; why: string; key?: string; code?: string; copy?: {label: string; text: string}; builds?: {label: string; code: string}[]; /** Every build that the question names. */ opens?: {label: string; code: string}[]};
export type Question = {kind: 'find' | 'change' | 'compare' | 'explain' | 'transfer'; guide?: string; versions: Version[]};
export type Picture = {name: string; src: string; alt: string};
export type Sheet = {hitDps: number; combinedDps: number; hitsPerSecond: number; critChance: number; life: number; energyShield: number; effectiveHitPool: number; lowestMaxHit: number;
  resist: Record<string, number>; resistCap: Record<string, number>; manaCostPerSecond: number; manaRegenPerSecond: number; str: number; strNeeded: number; dex: number; dexNeeded: number; int: number; intNeeded: number;
  level: number; itemLevelNeeded: number; manaUnreserved: number; lifeUnreserved: number; minion?: Minion};
/** One minion of the main skill. Only a lesson of the SSF section has it. */
export type Minion = {combinedDps: number; limit: number; all: number; poisonChance: number; life: number; resist: Record<string, number>; lifeCostPerSecond: number; lifeRegenPerSecond: number};
/** A grey row of a card: "Life of one minion: 6,190 to 5,870", or one amount. need: what her gems and items need, when she has less. */
export type CauseRow = {label: string; unit?: string; digits?: number; signed?: boolean};
/** One part of a cause. text: the line as PoB writes it. d: how far each tile moves by it, in per cent. also: the other numbers that it moves. chosen: a mark in the topic colour. tone: a class for a part that is new, that leaves with an old thing (gone), or that is not there now (absent). An absent part has no bars. lines: the own lines of the part, when the part is a whole gem or a whole item. */
export type CausePart = {text: string; sub?: string; lines?: string[]; picture?: string; chosen?: string; tone?: 'new' | 'gone' | 'absent'; d: number[]; also: (CauseRow & {from: number; to: number; need?: number})[];
  gives?: {title: string; rows: (CauseRow & {value: number})[]; foot?: string}; notes?: string[]};
/** The card of one cause: the thing that a control changes, part by part. The part with the biggest move comes first. shared/cause/ makes it, with one file for each kind. facts can hold one word button: "Rare Bone Circlet, [[item level]] 45". from: the thing that this one takes the place of. pick: the text of its small button, when more than one card has the same name. */
export type CauseCard = {kind: string; name: string; picture?: string; facts?: string; needs?: string; from?: {name: string; picture?: string; facts?: string}; pick?: string; tag?: string; title: string; lead: string; parts: CausePart[]; note: string; /** The bars are shares, so they have no plus. */ plain?: boolean; where?: [string, string][]};
export type Diagram = {
  view: 'tiles' | 'sum' | 'sheet' | 'pool' | 'circle'; compare: 'start' | 'last'; /** The name of the bright block of a pool, when it is not the modifier that he wants. */ bright?: string; title: string; intro: string; alt: string; start: string;
  controls: {kind: 'choose' | 'switch' | 'slide'; label: string; options: {label: string; say?: string; picture?: string; /** How many cards this option has. */ causes?: number}[]}[];
  /** Every cause card, by the name that shared/cause/key.js gives it. */
  cards?: Record<string, CauseCard>;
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
