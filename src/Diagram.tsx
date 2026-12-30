// The interactive diagram. Each position of the controls is a real engine run, so every number is a real PoB number.
// docs/PATTERNS.md says which view each type of lesson uses.
import {useState, type CSSProperties, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Slider} from '@astryxdesign/core/Slider';
import {Switch} from '@astryxdesign/core/Switch';
import {show} from '../shared/numbers.js';
import {answers} from '../shared/cause/key.js';
import {Causes, cardsNow, moved, signed} from './Cause';
import type {Diagram as D, Minion, Sheet} from './types';
import {Rich} from './ui';

/** In per cent, with two digits, as shared/cause/common.js has it. So a tile and its card round to the same number. */
const pct = (now: number, was: number) => (was ? Math.round((now / was - 1) * 1e4) / 100 : 0);
/** How far a number moved, with an arrow, so that colour is not the only sign. */
const Delta = ({now, was, than = ''}: {now: number; was: number; than?: string}) => { const p = pct(now, was); if (p >= 1000 && than === ' from the start') return <span className="delta">▲ {Math.round(now / was)} times<span className="than"> the start</span></span>; if (!was && now) return <span className="delta">{now > 0 ? '▲' : '▼'} from 0<span className="than">{than === ' from the start' ? ' at the start' : than}</span></span>; return moved(p) ? <span className="delta">{p > 0 ? '▲' : '▼'} {signed(p)}<span className="than">{than}</span></span> : <span className="delta still">no change<span className="than">{than}</span></span>; };

/** link: the diagram shows the cause of its numbers on a card. Each tile then has a colour of its own, and “Why?” marks the parts that move its number. */
type Link = {on: boolean; focus: number; pick: (i: number) => void};
const Why = ({link, i, label, up}: {link: Link; i: number; label: string; up: boolean}) => <button type="button" className="cause" data-way={up ? 'up' : 'down'} aria-pressed={link.focus === i} aria-label={`Why did ${label.replaceAll('**', '')} move?`} onClick={() => link.pick(link.focus === i ? -1 : i)}>Why?</button>;
function Tiles({d, at, before, from = 0, link}: {d: D; at: string; before: string; from?: number; link?: Link}) {
  return <div className={`tiles${link ? ' link' : ''}${link && d.show.length - from > 3 ? ' many' : ''}`} style={link ? {'--t': Math.min(3, d.show.length - from), '--w': d.show.length - from === 4 ? 2 : 3} as CSSProperties : undefined}>{d.show.map((s, i) => {
    if (i < from) return null;
    const v = d.states[at].v[i], was = d.states[before].v[i], most = Math.max(...Object.values(d.states).map(x => x.v[i])) || 1;
    return <div className={`tile${link ? ` l${i}` : ''}${link?.focus === i ? ' lit' : ''}`} key={i}><span>{link ? <><i className="dot" /><span><Rich>{s.label}</Rich></span></> : <Rich>{s.label}</Rich>}</span><b>{show(v, s.digits)}{s.unit}</b><div className="track"><i style={{width: `${Math.max(0, v / most) * 100}%`}} /></div><Delta now={v} was={was} than={d.compare === 'last' ? ' with your last move' : ' from the start'} />
      {link?.on && (was ? moved(pct(v, was)) : v !== was) && <Why link={link} i={i} label={s.label} up={v > was} />}</div>;
  })}</div>;
}

/** Every "increased" line goes into one sum. The bar shows the sum, and the part that he added. */
function Sum({d, at, before, link}: {d: D; at: string; before: string; link?: Link}) {
  const now = d.states[at].v[0], first = d.states[d.start].v[0], most = 100 + Math.max(...Object.values(d.states).map(x => x.v[0]));
  const kept = Math.min(now, first), added = Math.max(0, now - first), w = (n: number) => `${(n / most) * 100}%`;
  return <><div className={`sum${link ? ' l0' : ''}${link?.focus === 0 ? ' lit' : ''}`}>
    <div className="sumline"><span>{link && <i className="dot" />}<Rich>{d.show[0].label}</Rich></span><b>{show(now)}%</b></div>
    <div className="sumbar"><i className="one" style={{width: w(100)}} /><i className="kept" style={{width: w(kept)}} /><i className="new" style={{width: w(added)}} /></div>
    <p className="sumtext"><span><i className="key one" />100% that she always has</span> <span><i className="key kept" />the sum of “increased” at the start</span>{d.view === 'sum' && Object.values(d.states).some(x => x.v[0] > first) && <> <span><i className="key new" />what you added</span></>}</p>
    <p className="times">100% + {show(now)}% = <b>{show((100 + now) / 100, 2)} times</b> the base damage</p>
    {link?.on && moved(pct(now, d.states[before].v[0])) && <Why link={link} i={0} label={d.show[0].label} up={now > d.states[before].v[0]} />}
  </div><Tiles d={d} at={at} before={before} from={1} link={link} /></>;
}

const ROWS: [string, string, (s: Sheet) => number, number?][] = [
  ['Hit DPS', '', s => s.hitDps || s.combinedDps], ['Hits per second', 'Cast Rate in PoB', s => s.hitsPerSecond, 2], ['Critical strike chance', '', s => s.critChance, 1],
  ['Total Life', '', s => s.life], ['Effective hit pool', '', s => s.effectiveHitPool], ['Lowest maximum hit', 'without chaos', s => s.lowestMaxHit],
];
// The swap sheet of a minion build: the eight numbers of docs/SSF.md, then two rows of one minion. A run without minions counts as zero.
const NO_MINION: Minion = {combinedDps: 0, limit: 0, all: 0, poisonChance: 0, life: 0, resist: {}, lifeCostPerSecond: 0, lifeRegenPerSecond: 0};
const minion = (s: Sheet) => s.minion ?? NO_MINION;
const low = (m: Minion) => { const all = Object.values(m.resist); return all.length ? Math.min(...all) : 0; };
const MINION_ROWS: typeof ROWS = [
  ['Damage of all minions', 'Combined DPS of one × minion limit', s => minion(s).all], ['Combined DPS of one minion', '', s => minion(s).combinedDps], ['Minion limit', 'how many at one time', s => minion(s).limit],
  ['Chance to poison', 'of the minions, in per cent', s => minion(s).poisonChance], ...ROWS.slice(3),
];
const MINION_LAST: typeof ROWS = [['Life of one minion', '', s => minion(s).life]];
const ELEMENTS = [['fire', 'Fire'], ['cold', 'Cold'], ['lightning', 'Lightning'], ['chaos', 'Chaos']] as const;
const ATTRIBUTES = [['str', 'Strength'], ['dex', 'Dexterity'], ['int', 'Intelligence']] as const;

/** A swap sheet: the eight numbers before and after (minion rows in the SSF section), then what he gains, loses and must repair. The page works out all three lists. */
function SwapSheet({d, at}: {d: D; at: string}) {
  const a = d.states[d.start].sheet!, b = d.states[at].sheet!, same = at === d.start;
  const gain: string[] = [], lose: string[] = [], repair: string[] = [];
  const put = (name: string, now: number, was: number, lowIsGood = false, unit = '', digits?: number) => {
    const p = pct(now, was); if (!moved(p) && now === was) return;
    if (!moved(p)) return;
    ((p > 0) !== lowIsGood ? gain : lose).push(`${name}: ${show(was, digits)}${unit} to ${show(now, digits)}${unit}, ${signed(p)}`);
  };
  const minions = Boolean(a.minion || b.minion), rows = minions ? MINION_ROWS : ROWS, last = minions ? MINION_LAST : [], ma = minion(a), mb = minion(b);
  for (const [name, , get, digits] of [...rows, ...last]) put(name, get(b), get(a), false, '', digits);
  if (minions && low(ma) !== low(mb)) (low(mb) > low(ma) ? gain : lose).push(`Lowest resistance of a minion: ${low(ma)}% to ${low(mb)}%`);
  // With Blood Magic, life pays for the skill.
  if (mb.lifeCostPerSecond > mb.lifeRegenPerSecond) repair.push(`The skill costs ${show(mb.lifeCostPerSecond)} life each second, and she regenerates ${show(mb.lifeRegenPerSecond)}.`);
  for (const [k, name] of ELEMENTS) if (b.resist[k] !== a.resist[k]) (b.resist[k] > a.resist[k] ? gain : lose).push(`${name} Resistance: ${a.resist[k]}% to ${b.resist[k]}%`);
  put('Mana cost each second', b.manaCostPerSecond, a.manaCostPerSecond, true); put('Mana regeneration each second', b.manaRegenPerSecond, a.manaRegenPerSecond);
  for (const [k, name] of ATTRIBUTES) {
    if (b[k] !== a[k]) (b[k] > a[k] ? gain : lose).push(`${name}: ${a[k]} to ${b[k]}`);
    if (b[k] < b[`${k}Needed`]) repair.push(`${name} is ${b[k]}, and her gems and items need ${b[`${k}Needed`]}. PoB still counts them. The game does not.`);
  }
  for (const [k, name] of ELEMENTS.slice(0, 3)) if (b.resist[k] < b.resistCap[k]) repair.push(`${name} Resistance is ${b.resist[k]}%, below the cap of ${b.resistCap[k]}%.`);
  if (b.manaCostPerSecond > b.manaRegenPerSecond) repair.push(`The skill costs ${show(b.manaCostPerSecond)} mana each second, and she regenerates ${show(b.manaRegenPerSecond)}.`);
  if (b.manaUnreserved < 0) repair.push(`Unreserved mana is ${show(b.manaUnreserved)}. The game does not let her use all of these auras.`);
  if (b.lifeUnreserved < 0) repair.push(`Unreserved life is ${show(b.lifeUnreserved)}. The game does not let her use all of these auras.`);
  if (b.itemLevelNeeded > b.level) repair.push(`One item needs level ${b.itemLevelNeeded}, and she is level ${b.level}. PoB still counts it. She must wait.`);
  const res = (s: Sheet) => ELEMENTS.map(([k]) => s.resist[k]).join(' / '), life = minions && (ma.lifeCostPerSecond > 0 || mb.lifeCostPerSecond > 0),
    mana = (s: Sheet) => life ? `${show(minion(s).lifeCostPerSecond, 1)} / ${show(minion(s).lifeRegenPerSecond, 1)}` : `${show(s.manaCostPerSecond, 1)} / ${show(s.manaRegenPerSecond, 1)}`;
  // long: four numbers in one cell. On a phone, Before and After then stand on two lines.
  const row = (name: string, sub: string, x: ReactNode, y: ReactNode, z: ReactNode, long = false) => <tr key={name} className={long ? 'long' : undefined}><th scope="row">{name}{sub && <small>{sub}</small>}</th><td data-when="Before">{x}</td><td data-when="After">{y}</td><td>{z}</td></tr>;
  const list = (title: string, items: string[], none: string, cls: string) => <div className={`side ${cls}`}><h3>{title}</h3>{items.length ? <ul>{items.map(t => <li key={t}>{t}</li>)}</ul> : <p>{none}</p>}</div>;
  return <div className="sheet">
    <table><thead><tr><th scope="col">{minions ? 'A minion build' : 'The eight numbers'}</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th></tr></thead><tbody>
      {rows.map(([name, sub, get, digits]) => row(name, sub, show(get(a), digits), show(get(b), digits), <Delta now={get(b)} was={get(a)} />))}
      {row('Resistances', 'fire / cold / lightning / chaos', res(a), res(b), <span className={`delta${res(a) === res(b) ? ' still' : ''}`}>{res(a) === res(b) ? 'no change' : 'changed'}</span>, true)}
      {row(`${life ? 'Life' : 'Mana'} cost and regeneration`, 'each second', mana(a), mana(b), <span className={`delta${mana(a) === mana(b) ? ' still' : ''}`}>{mana(a) === mana(b) ? 'no change' : 'changed'}</span>, true)}
      {last.map(([name, sub, get]) => row(name, sub, show(get(a)), show(get(b)), <Delta now={get(b)} was={get(a)} />))}
      {minions && row('Lowest resistance of a minion', '', `${low(ma)}%`, `${low(mb)}%`, <span className={`delta${low(ma) === low(mb) ? ' still' : ''}`}>{low(ma) === low(mb) ? 'no change' : 'changed'}</span>)}
    </tbody></table>
    {same ? <p className="mut">Choose a swap. The sheet then fills in three lists.</p> : <div className="sides">
      {list('You gain', gain, 'Nothing.', 'gain')}{list('You lose', lose, 'Nothing.', 'lose')}{list('You must repair', repair, 'Nothing. The sheet found no broken requirement.', 'repair')}</div>}
  </div>;
}

/** The modifiers that can come, one block for each, as wide as its weight. The modifier that he wants has the topic colour. */
function Pool({d, at, before}: {d: D; at: string; before: string}) {
  const p = d.states[at].pool!, total = p.weights.reduce((x, y) => x + y, 0);
  // The tile with the share or the weight of one modifier names the bright block, because a lesson can follow a modifier that nobody wants, such as the weakest life tier.
  const mine = d.bright ?? 'the modifier that you want';
  return <><div className="pool" role="img" aria-label={p.at ? `${p.weights.length} modifiers. The bright block, ${mine}, is number ${p.at} by weight.` : `${p.weights.length} modifiers. ${d.bright ? `None of them is ${mine}.` : 'Each one is a block, as wide as its weight.'}`}>{p.weights.map((w, i) => <i key={i} className={i + 1 === p.at ? 'mine' : ''} style={{flexGrow: w / total * 1000}} />)}</div>
    <p className="sumtext">{(p.at > 0 || d.bright) && <><span><i className="key new" />{mine}{!p.at && ' (not in this list)'}</span> </>}<span><i className="key kept" />{p.at > 0 ? 'every other modifier that can come' : 'every modifier that can come'}</span> <span>A wider block has more weight.</span></p>
    <Tiles d={d} at={at} before={before} /></>;
}

// An example pack: 40 enemies at fixed places around the middle of the pulse, up to 7 metres away. They are not engine numbers, and the page says so.
const PACK = Array.from({length: 40}, (_, i) => { const r = 7 * Math.sqrt((i + 0.5) / 40), a = i * 2.39996; return {x: r * Math.cos(a), y: r * Math.sin(a), r}; });

/** The area of one pulse, drawn to scale. The first number of `show` is its radius in metres. The dashed ring is the radius at the start. */
function Circle({d, at, before}: {d: D; at: string; before: string}) {
  const now = d.states[at].v[0], first = d.states[d.start].v[0];
  return <><div className="area">
    <svg viewBox="-7.4 -7.4 14.8 14.8" role="img" aria-label={`A circle with a radius of ${show(now, 1)} metres. The larger the circle, the more enemies of the pack it reaches.`}>
      <circle className="reach" r={now} /><circle className="first" r={first} />
      {PACK.map((e, i) => <circle key={i} className={e.r <= now ? 'hit' : 'miss'} cx={e.x} cy={e.y} r={0.22} />)}
    </svg>
    <p className="sumtext"><span><i className="key new" />enemies that the pulse reaches</span> <span><i className="key kept" />enemies that it misses</span> <span>The pack is an example. The circle is to scale.</span></p>
  </div><Tiles d={d} at={at} before={before} /></>;
}

/** The pictures of a control stand in one row on a phone, five at most. A word such as “Lightning” does not fit in a fifth of the row, so then it is three at most, and four stand as two and two. “Weapon” is wide too, so then it is four.
 * On a wide page two stand in a row, and one when a word is longer still, such as “Windscream”. */
const columns = (labels: string[]) => { const n = labels.length, long = labels.some(t => /\S{9}/.test(t)); return {'--n': long && n === 4 ? 2 : Math.min(long ? 3 : labels.some(t => /Weapon/.test(t)) ? 4 : 5, n), '--w': labels.some(t => /\S{10}/.test(t)) ? 1 : 2} as CSSProperties; };

export function Diagram({d}: {d: D}) {
  const first = d.start.split('-').map(Number), [at, setAt] = useState(first), [prev, setPrev] = useState(first), [last, setLast] = useState(-1), [focus, setFocus] = useState(-1), [picked, setPicked] = useState('');
  const key = at.join('-'), before = d.compare === 'last' ? prev.join('-') : d.start;
  const move = (c: number, i: number) => { if (at[c] === i) return; setPrev(at); setAt(at.map((x, k) => (k === c ? i : x))); setLast(c); setFocus(-1); setPicked(''); };
  const said = last >= 0 ? d.controls[last].options[at[last]].say : undefined;
  // The card of the control that he touched last is open, until he opens another one. Its sentence stands in the card.
  const cards = last >= 0 ? cardsNow(d, at) : [], open = cards.find(c => c.id === picked) ?? cards.find(c => c.n === last) ?? cards[0];
  // “Why?” opens the card that answers it, with the largest bar that goes the same way as the number. The control of that card is not at its start, because a control at its start moved nothing.
  const why = (i: number) => { setFocus(i); if (i < 0 || !open) return; const up = d.states[key].v[i] > d.states[before].v[i], from = d.compare === 'last' ? prev : first, away = (c: typeof open) => at[c.n] !== from[c.n], says = (c: typeof open) => answers(c.card, i, up); const best = (list: typeof cards) => list.reduce((a, c) => says(c) > says(a) ? c : a, list.includes(open) ? open : list[0]), moving = cards.filter(c => away(c) && says(c)); setPicked((moving.length ? best(moving) : best(cards)).id); };
  const link = d.cards ? {on: Boolean(open), focus: open ? focus : -1, pick: why} : undefined, take = d.cards && d.controls[0].kind === 'choose' && Object.values(d.cards).every(c => c.kind === 'item');
  return <Card><div className="dia">
    <Heading level={2}>{d.title}</Heading>
    <p className="gap"><Rich>{d.intro}</Rich></p>
    <div className="diagrid">
      <div className="controls">{d.controls.map((c, n) => c.kind === 'choose'
        ? <div className="control" key={n}><span className="clabel" id={`c${n}`}>{c.label}</span><div className={c.options.some(o => o.picture) ? 'choices slots' : 'choices row'} style={columns(c.options.filter(o => o.picture).map(o => o.label))} role="group" aria-labelledby={`c${n}`}>{c.options.map((x, i) => <button type="button" key={i} aria-pressed={i === at[n]} className={i === at[n] ? 'on' : ''} onClick={() => move(n, i)}>{x.picture && <img src={x.picture} alt="" width={40} height={40} />}{x.label}</button>)}</div></div>
        : c.kind === 'switch' ? <div className="control" key={n}><Switch label={c.label} description={c.options[at[n]].label} value={at[n] === 1} onChange={v => move(n, v ? 1 : 0)} /></div>
        : <div className="control" key={n}><Slider label={c.label} value={at[n]} min={0} max={c.options.length - 1} step={1} formatValue={i => c.options[i]?.label ?? ''} valueDisplay="text" onChange={(i: number) => move(n, i)} /></div>)}
        {key !== d.start && <button type="button" className="reset" onClick={() => { setPrev(at); setAt(first); setLast(-1); setFocus(-1); setPicked(''); }}>Back to the start</button>}
      </div>
      <div className="view" role="group" aria-label={d.alt}>
        {d.view === 'sheet' ? link && d.show.length > 0 && <Tiles d={d} at={key} before={before} link={link} /> : d.view === 'sum' ? <Sum d={d} at={key} before={before} link={link} /> : d.view === 'pool' ? <Pool d={d} at={key} before={before} /> : d.view === 'circle' ? <Circle d={d} at={key} before={before} />
          : <Tiles d={d} at={key} before={before} link={link} />}
        {open ? <Causes d={d} at={at} why={d.show.some((_, i) => { const [v, was] = [d.states[key].v[i], d.states[before].v[i]]; return was ? moved(pct(v, was)) : v !== was; })} cards={cards} open={open} pick={setPicked} focus={focus} /> : link && <p className="item none">{take ? 'Take one item off. Its parts then show here, each with the numbers that it moves.' : 'Move a control. The thing that it changes then shows here, with the numbers that each part moves.'}</p>}
        {d.view === 'sheet' && <SwapSheet d={d} at={key} />}
      </div>
    </div>
    <p className="told" aria-live="polite">{open && open.say === said ? '' : said ? <Rich>{said}</Rich> : d.view === 'sheet' || link ? '' : 'Move a control, and watch the numbers.'}</p>
  </div></Card>;
}
