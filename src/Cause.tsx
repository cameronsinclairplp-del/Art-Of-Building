// The cause of a number: one card for the thing that a control changes. docs/PATTERNS.md, "A cause card". shared/cause/ makes the cards, and every kind has this one form.
import {useState} from 'react';
import {show} from '../shared/numbers.js';
import {causeKey} from '../shared/cause/key.js';
import type {CauseCard as C, CauseRow, Diagram as D} from './types';
import {Rich, useRich} from './ui';

export const signed = (p: number) => `${p > 0 ? '+' : '−'}${show(Math.abs(p), Math.abs(p) < 9.95 ? 1 : 0)}%`;
export const moved = (p: number) => Math.abs(p) >= 0.05;

/** One card of the diagram as it stands now: the control that it belongs to, and the card. off: a switch that is off now. */
export type Shown = {n: number; id: string; card: C; say?: string; off: boolean};
/** What else is in the numbers of an open card: the other controls that are not at their start, and the other things of the same step. Without it, one line shows two per cents on two screens, and nothing says why. */
function counts(d: D, at: number[], cards: Shown[], open: Shown): string {
  const first = d.start.split('-').map(Number), others = d.cards![causeKey(d.controls, open.n, at[open.n], Number(open.id.split('-')[1]), at)] ? d.controls.map((c, n) => n !== open.n && at[n] !== first[n] ? `${c.label}, ${c.options[at[n]].label}` : '').filter(Boolean) : [], step = cards.filter(c => c.n === open.n && c.id !== open.id).map(c => c.card.name);
  return [others.length ? `This card counts your other change${others.length > 1 ? 's' : ''} too: ${others.join('; ')}.` : '', step.length ? `This card counts the whole step, so also ${step.join(' and ')}.` : '', others.length || step.length ? 'The small buttons open the other cards.' : ''].filter(Boolean).join(' ');
}
/** Every card that belongs to the positions of the controls. */
export function cardsNow(d: D, at: number[]): Shown[] {
  if (!d.cards) return [];
  return d.controls.flatMap((c, n) => { const o = c.options[at[n]];
    return Array.from({length: o.causes ?? 0}, (_, k) => { const card = d.cards![causeKey(d.controls, n, at[n], k, at)] ?? d.cards![causeKey(d.controls, n, at[n], k, d.start.split('-').map(Number))]; return {n, id: `${n}-${k}`, card, say: o.say, off: c.kind === 'switch' && at[n] === 0}; }).filter(x => x.card); });
}

const amount = (a: CauseRow, v: number) => `${a.signed && v > 0 ? '+' : ''}${show(v, a.digits).replace('-', '−')}${a.unit ?? ''}`;
/** The facts under the name. The word between [[ and ]] is a word button, and no other word of that line is. */
function useFacts(text = '') { const [before, word = '', after = ''] = text.split(/\[\[|\]\]/), w = useRich(word); return {body: <>{before}{w.body}{after}</>, note: w.note}; }

/** One card: the head, the parts, and the note. The engine took each part off alone, so every bar is a real PoB number.
 * A bar has the colour of the tile that it moves. focus: the tile whose “Why?” he pressed. The parts that do not move that number go pale.
 * Every fixed text is a Rich text: a lesson can come before the one that teaches “prefix” or “item level”, and such a word is then a word button.
 * A card with more than eight parts shows the six largest first, and a button shows the others. A part that the control changes always shows, and “Why?” shows every part. */
const MOST = 8, FIRST = 6;
export function CauseCard({d, card, say, off, focus, counted, why}: {d: D; card: C; say?: string; off?: boolean; focus: number; counted?: string; why?: boolean}) {
  const most = Math.max(1, ...card.parts.flatMap(p => p.d.map(Math.abs))), facts = useFacts(card.facts), was = useFacts(card.from?.facts), [all, setAll] = useState(false);
  const small = card.parts.length > MOST ? card.parts.filter((p, i) => i >= FIRST && !p.chosen).length : 0, short = small > 0 && !all && focus < 0, bars = card.parts.flatMap(p => p.d).filter(moved).length;
  return <section className="item" aria-label={card.name} data-kind={card.plain ? 'plain' : card.kind}>
    <header className="ihead">
      {card.picture && <img src={card.picture} alt="" width={56} height={56} />}
      <div className={card.picture ? undefined : 'noimg'}><b>{card.name}</b>{card.facts && <span>{facts.body}</span>}{card.needs && <span>{card.needs}</span>}</div>
      {(card.tag || off) && <span className="itags">{off && <span className="isource ioff">Off now</span>}{card.tag && <span className="isource">{card.tag}</span>}</span>}
    </header>
    {facts.note}
    {card.from && <p className="ifrom">{card.from.picture && <img src={card.from.picture} alt="" width={32} height={32} />}<span>In place of: <b>{card.from.name}</b>{card.from.facts && <small>{was.body}</small>}</span></p>}
    {was.note}
    {say && <p className="told" aria-live="polite"><Rich>{say}</Rich></p>}
    {(off || counted) && <p className="counts">{[off && 'This switch is off now. The numbers of this card are for the switch turned on.', counted].filter(Boolean).join(' ')}</p>}
    <div className="ititle"><h3>{card.title}</h3><span><Rich>{why ? card.lead : card.lead.replace(/ Press “Why\?”.*$/, '')}</Rich></span></div>
    <ol className="parts">{card.parts.map((p, i) => {
      if (short && i >= FIRST && !p.chosen) return null;
      const moves = p.d.map((x, t) => [x, t] as const).filter(([x]) => moved(x));
      return <li key={i + p.text} className={`part${i === 0 ? ' biggest' : ''}${p.chosen ? ' chosen' : ''}${p.tone ? ` ${p.tone}` : ''}${focus >= 0 && !moved(p.d[focus]) ? ' pale' : ''}`}>
        <span className="rank">{i + 1}</span>
        <div className="pwhat">{p.picture && <img src={p.picture} alt="" width={32} height={32} />}<b>{p.text}</b>{p.sub && <small><Rich>{p.sub}</Rich></small>}{p.chosen && <small className="chose">{p.chosen}</small>}</div>
        {!!p.lines?.length && <ul className="plines">{p.lines.map(t => <li key={t}><Rich>{t}</Rich></li>)}</ul>}
        <ul className="moves">{moves.map(([x, t]) => <li key={t} className={`l${t}`}><i className="dot" /><span>{d.show[t].label.replaceAll('**', '')}</span><b>{card.plain ? signed(x).slice(1) : signed(x)}</b><div className="track"><i style={{width: `${Math.abs(x) / most * 100}%`}} /></div></li>)}
          {!moves.length && p.tone !== 'absent' && <li className="nomove">It moves none of the numbers above.</li>}</ul>
        {(p.also.length > 0 || !!p.notes?.length || !!p.gives) && <ul className="also">{p.also.map(a => <li key={a.label}><Rich>{`${a.label}: ${amount(a, a.from)} to ${amount(a, a.to)}${a.need ? `. Her gems and items need ${a.need}.` : ''}`}</Rich></li>)}
          {p.gives && <li className="gives"><span>{p.gives.title}</span><ul>{p.gives.rows.map(g => <li key={g.label}><Rich>{`${g.label}: ${amount(g, g.value)}`}</Rich></li>)}</ul>
            {p.gives.foot && <span>{p.gives.foot}</span>}</li>}
          {p.notes?.map(t => <li key={t}><Rich>{t}</Rich></li>)}</ul>}
      </li>; })}</ol>
    {small > 0 && focus < 0 && <button type="button" className="more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? `Hide ${small} part${small === 1 ? '' : 's'}` : `Show ${small} more part${small === 1 ? '' : 's'}`}</button>}
    <p className="mut">{card.note}{bars > 1 && ' The longest bar is the biggest move on this card.'}</p>
    {card.where && <div className="iwhere"><h3>Where it comes from</h3>
      <dl>{card.where.map(([name, text]) => <div key={name}><dt>{name}</dt><dd><Rich>{text}</Rich></dd></div>)}</dl></div>}
  </section>;
}

/** The cards of the diagram: one is open, and a row of small buttons opens the others. */
export function Causes({d, at, cards, open, pick, focus, why}: {d: D; at: number[]; cards: Shown[]; open: Shown; pick: (id: string) => void; focus: number; why: boolean}) {
  return <>{cards.length > 1 && <div className="picks" role="group" aria-label="Which card is open?">{cards.map(c => <button type="button" key={c.id} aria-pressed={c.id === open.id} aria-label={`Show ${c.card.pick ?? c.card.name}`} onClick={() => pick(c.id)}>{c.card.picture && <img src={c.card.picture} alt="" width={32} height={32} />}<span>{c.card.pick ?? c.card.name}</span></button>)}</div>}
    <CauseCard key={open.id + open.card.name} d={d} card={open.card} say={open.say} off={open.off} focus={focus} counted={counts(d, at, cards, open)} why={why} /></>;
}
