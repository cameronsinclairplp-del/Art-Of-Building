// The interactive diagram. Each position of the controls is a real engine run, so every number is a real PoB number.
// docs/PATTERNS.md says which view each type of lesson uses.
import {useState, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {Slider} from '@astryxdesign/core/Slider';
import {Switch} from '@astryxdesign/core/Switch';
import {show} from '../shared/numbers.js';
import type {Diagram as D, Item, ItemPart, Minion, Sheet} from './types';
import {Rich, useRich} from './ui';

const pct = (now: number, was: number) => (was ? (now / was - 1) * 100 : 0);
const signed = (p: number) => `${p > 0 ? '+' : '−'}${show(Math.abs(p), Math.abs(p) < 9.95 ? 1 : 0)}%`;
const moved = (p: number) => Math.abs(p) >= 0.05;
/** How far a number moved, with an arrow, so that colour is not the only sign. */
const Delta = ({now, was, than = ''}: {now: number; was: number; than?: string}) => { const p = pct(now, was); if (p >= 1000 && than === ' from the start') return <span className="delta">▲ {Math.round(now / was)} times the start</span>; return moved(p) ? <span className="delta">{p > 0 ? '▲' : '▼'} {signed(p)}<span className="than">{than}</span></span> : <span className="delta still">no change<span className="than">{than}</span></span>; };

/** link: the diagram shows an item part by part. Each tile then has a colour of its own, and “Why?” marks the parts that move its number. */
type Link = {on: boolean; focus: number; pick: (i: number) => void};
function Tiles({d, at, before, from = 0, link}: {d: D; at: string; before: string; from?: number; link?: Link}) {
  return <div className={`tiles${link ? ' link' : ''}`}>{d.show.map((s, i) => {
    if (i < from) return null;
    const v = d.states[at].v[i], was = d.states[before].v[i], most = Math.max(...Object.values(d.states).map(x => x.v[i])) || 1;
    return <div className={`tile${link ? ` l${i}` : ''}${link?.focus === i ? ' lit' : ''}`} key={i}><span>{link ? <><i className="dot" /><span><Rich>{s.label}</Rich></span></> : <Rich>{s.label}</Rich>}</span><b>{show(v, s.digits)}{s.unit}</b><div className="track"><i style={{width: `${Math.max(0, v / most) * 100}%`}} /></div><Delta now={v} was={was} than={d.compare === 'last' ? ' with your last move' : ' from the start'} />
      {link?.on && moved(pct(v, was)) && <button type="button" className="cause" aria-pressed={link.focus === i} aria-label={`Why did ${s.label.replaceAll('**', '')} move?`} onClick={() => link.pick(link.focus === i ? -1 : i)}>Why?</button>}</div>;
  })}</div>;
}

const KIND: Record<ItemPart['kind'], string> = {base: 'Base type', implicit: 'Implicit modifier: it comes with the base type', prefix: 'Prefix', suffix: 'Suffix', bench: 'Crafting bench', modifier: 'Modifier'};
const also = (a: {unit?: string; digits?: number; signed?: boolean}, v: number) => `${a.signed && v > 0 ? '+' : ''}${show(v, a.digits).replace('-', '−')}${a.unit ?? ''}`;
/** One item, part by part: its modifiers and its base type. The engine took each part off alone, so every bar is a real PoB number.
 * A bar has the colour of the tile that it moves. focus: the tile whose “Why?” he pressed. The parts that do not move that number go pale.
 * Every fixed text is a Rich text: a lesson can come before the one that teaches “prefix” or “item level”, and such a word is then a word button.
 * A lesson about where items come from gives a source and two texts for it. Another lesson gives none, and the card ends after the parts. */
function ItemCard({d, item, say, focus}: {d: D; item: Item; say?: string; focus: number}) {
  const most = Math.max(1, ...item.parts.flatMap(p => p.d.map(Math.abs))), level = useRich('item level');
  return <section className="item" aria-label={`${item.name}, ${item.base}`}>
    <header className="ihead">
      {item.picture && <img src={item.picture} alt="" width={56} height={56} />}
      <div><b>{item.name}</b><span>{item.rarity[0].toUpperCase() + item.rarity.slice(1)} {item.base}, {level.body} {item.itemLevel}</span>{item.needs && <span>Needs {item.needs}</span>}</div>
      {item.source && <span className="isource">{item.source}</span>}
    </header>
    {level.note}
    {say && <p className="told" aria-live="polite"><Rich>{say}</Rich></p>}
    <div className="ititle"><h3>What each part gives her</h3><span>The part with the biggest change comes first. Press “Why?” on a number to see only its parts.</span></div>
    <ol className="parts">{item.parts.map((p, i) => {
      const moves = p.d.map((x, t) => [x, t] as const).filter(([x]) => moved(x));
      return <li key={p.kind + p.text} className={`part${i === 0 ? ' biggest' : ''}${p.key ? ' chosen' : ''}${focus >= 0 && !moved(p.d[focus]) ? ' pale' : ''}`}>
        <span className="rank">{i + 1}</span>
        <div className="pwhat"><b>{p.text}</b><small><Rich>{`${KIND[p.kind]}${p.facts?.length ? `: ${p.facts.join(', ')}` : ''}`}</Rich></small>{p.key && <small className="chose">She chose this line</small>}</div>
        <ul className="moves">{moves.map(([x, t]) => <li key={t} className={`l${t}`}><i className="dot" /><span>{d.show[t].label.replaceAll('**', '')}</span><b>{signed(x)}</b><div className="track"><i style={{width: `${Math.abs(x) / most * 100}%`}} /></div></li>)}
          {!moves.length && <li className="nomove">It moves none of the numbers above.</li>}</ul>
        {(p.also.length > 0 || p.sockets || !!p.gives?.length) && <ul className="also">{p.also.map(a => <li key={a.label}><Rich>{`${a.label}: ${also(a, a.from)} to ${also(a, a.to)}${a.need ? `. Her gems and items need ${a.need}.` : ''}`}</Rich></li>)}
          {!!p.gives?.length && <li className="gives"><span>For her, this base type gives:</span><ul>{p.gives.map(g => <li key={g.label}><Rich>{`${g.label}: ${also(g, g.value)}`}</Rich></li>)}</ul>
            <span>These are her numbers, so they can differ from the text of the item.</span></li>}
          {p.sockets && <li><Rich>A gem in a socket of its own colour has more quality. PoB keeps the gems of an empty slot, so they lose only that quality. In the game, these gems stop.</Rich></li>}</ul>}
      </li>; })}</ol>
    <p className="mut">PoB took each part off alone. So the parts do not add up exactly to the whole item.</p>
    {item.from && item.how && <div className="iwhere"><h3>Where it comes from</h3>
      <dl><div><dt>Its base type</dt><dd><Rich>{item.from}</Rich></dd></div><div><dt>Its lines</dt><dd><Rich>{item.how}</Rich></dd></div></dl></div>}
  </section>;
}

/** Every "increased" line goes into one sum. The bar shows the sum, and the part that he added. */
function Sum({d, at, before}: {d: D; at: string; before: string}) {
  const now = d.states[at].v[0], first = d.states[d.start].v[0], most = 100 + Math.max(...Object.values(d.states).map(x => x.v[0]));
  const kept = Math.min(now, first), added = Math.max(0, now - first), w = (n: number) => `${(n / most) * 100}%`;
  return <><div className="sum">
    <div className="sumline"><span><Rich>{d.show[0].label}</Rich></span><b>{show(now)}%</b></div>
    <div className="sumbar"><i className="one" style={{width: w(100)}} /><i className="kept" style={{width: w(kept)}} /><i className="new" style={{width: w(added)}} /></div>
    <p className="sumtext"><span><i className="key one" />100% that she always has</span> <span><i className="key kept" />the sum of “increased” at the start</span> <span><i className="key new" />what you added</span></p>
    <p className="times">100% + {show(now)}% = <b>{show((100 + now) / 100, 2)} times</b> the base damage</p>
  </div><Tiles d={d} at={at} before={before} from={1} /></>;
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
  const row = (name: string, sub: string, x: ReactNode, y: ReactNode, z: ReactNode) => <tr key={name}><th scope="row">{name}{sub && <small>{sub}</small>}</th><td>{x}</td><td>{y}</td><td>{z}</td></tr>;
  const list = (title: string, items: string[], none: string, cls: string) => <div className={`side ${cls}`}><h3>{title}</h3>{items.length ? <ul>{items.map(t => <li key={t}>{t}</li>)}</ul> : <p>{none}</p>}</div>;
  return <div className="sheet">
    <table><thead><tr><th scope="col">{minions ? 'A minion build' : 'The eight numbers'}</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th></tr></thead><tbody>
      {rows.map(([name, sub, get, digits]) => row(name, sub, show(get(a), digits), show(get(b), digits), <Delta now={get(b)} was={get(a)} />))}
      {row('Resistances', 'fire / cold / lightning / chaos', res(a), res(b), <span className={`delta${res(a) === res(b) ? ' still' : ''}`}>{res(a) === res(b) ? 'no change' : 'changed'}</span>)}
      {row(`${life ? 'Life' : 'Mana'} cost and regeneration`, 'each second', mana(a), mana(b), <span className={`delta${mana(a) === mana(b) ? ' still' : ''}`}>{mana(a) === mana(b) ? 'no change' : 'changed'}</span>)}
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
  return <><div className="pool" role="img" aria-label={`${p.weights.length} modifiers. The modifier that you want is number ${p.at} by weight.`}>{p.weights.map((w, i) => <i key={i} className={i + 1 === p.at ? 'mine' : ''} style={{flexGrow: w / total * 1000}} />)}</div>
    <p className="sumtext"><span><i className="key new" />the modifier that you want</span> <span><i className="key kept" />every other modifier that can come</span> <span>A wider block has more weight.</span></p>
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

export function Diagram({d}: {d: D}) {
  const first = d.start.split('-').map(Number), [at, setAt] = useState(first), [prev, setPrev] = useState(first), [last, setLast] = useState(-1), [focus, setFocus] = useState(-1);
  const key = at.join('-'), before = d.compare === 'last' ? prev.join('-') : d.start;
  const move = (c: number, i: number) => { if (at[c] === i) return; setPrev(at); setAt(at.map((x, k) => (k === c ? i : x))); setLast(c); };
  const said = last >= 0 ? d.controls[last].options[at[last]].say : undefined;
  // A diagram with items shows the item of the option that he chose, part by part. The sentence of that option then stands in the item card.
  const items = d.controls.some(c => c.options.some(o => o.item)), chosen = d.controls.map((c, n) => c.options[at[n]]).find(o => o.item), item = chosen?.item;
  return <Card><div className="dia">
    <Heading level={2}>{d.title}</Heading>
    <p className="gap"><Rich>{d.intro}</Rich></p>
    <div className="diagrid">
      <div className="controls">{d.controls.map((c, n) => c.kind === 'choose'
        ? <div className="control" key={n}><span className="clabel" id={`c${n}`}>{c.label}</span><div className={c.options.some(o => o.item) ? 'choices slots' : 'choices row'} role="group" aria-labelledby={`c${n}`}>{c.options.map((x, i) => <button type="button" key={i} aria-pressed={i === at[n]} className={i === at[n] ? 'on' : ''} onClick={() => move(n, i)}>{x.item?.picture && <img src={x.item.picture} alt="" width={40} height={40} />}{x.label}</button>)}</div></div>
        : c.kind === 'switch' ? <div className="control" key={n}><Switch label={c.label} description={c.options[at[n]].label} value={at[n] === 1} onChange={v => move(n, v ? 1 : 0)} /></div>
        : <div className="control" key={n}><Slider label={c.label} value={at[n]} min={0} max={c.options.length - 1} step={1} formatValue={i => c.options[i]?.label ?? ''} valueDisplay="text" onChange={(i: number) => move(n, i)} /></div>)}
        {key !== d.start && <button type="button" className="reset" onClick={() => { setPrev(at); setAt(first); setLast(-1); setFocus(-1); }}>Back to the start</button>}
      </div>
      <div className="view" role="group" aria-label={d.alt}>
        {d.view === 'sheet' ? <SwapSheet d={d} at={key} /> : d.view === 'sum' ? <Sum d={d} at={key} before={before} /> : d.view === 'pool' ? <Pool d={d} at={key} before={before} /> : d.view === 'circle' ? <Circle d={d} at={key} before={before} />
          : <Tiles d={d} at={key} before={before} link={items ? {on: Boolean(item), focus: item ? focus : -1, pick: setFocus} : undefined} />}
        {item ? <ItemCard d={d} item={item} say={chosen.say} focus={focus} /> : items && <p className="item none">Take one item off. Its parts then show here, each with the numbers that it moves.</p>}
      </div>
    </div>
    <p className="told" aria-live="polite">{item ? '' : said ? <Rich>{said}</Rich> : d.view === 'sheet' || items ? '' : 'Move a control, and watch the numbers.'}</p>
  </div></Card>;
}
