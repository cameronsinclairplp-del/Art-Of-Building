// Small parts that every page uses.
import {createContext, Fragment, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {finder} from '../shared/words.js';
import {course} from './course';
import type {Picture} from './types';

const find = finder(course.terms, course.names), meaning = new Map(course.terms.map(t => [t.name, t.meaning]));
type Screen = {taught: Set<string>; owner: Map<string, string>; free: () => void};
const Here = createContext<Screen | null>(null);
/** A page with word buttons. A word of the Glossary is a button at its first use on a screen. taught: the words that this page explains itself, so they are none. */
export function Words({screen, taught = [], children}: {screen: string; taught?: string[]; children: ReactNode}) {
  const [turn, setTurn] = useState(0), key = taught.join('|').toLowerCase(), owner = useMemo(() => new Map<string, string>(), [screen]);
  // A new value draws every text again, so that a word goes to the next text when its own text leaves.
  const here = useMemo(() => ({taught: new Set(key.split('|')), owner, free: () => setTurn(n => n + 1)}), [turn, key, owner]);
  return <Here value={here}>{children}</Here>;
}

const PARTS = /(\*\*.+?\*\*|\[[^\]]+\]\((?:https:|#\/)[^)\s]+\))/;
/** A text with **bold** words, [links](https://…) and word buttons. note is the meaning that he opened. It stands under the text, so a heading can keep it outside. */
export function useRich(text: string): {body: ReactNode; note: ReactNode} {
  const here = useContext(Here), id = useId(), [opened, setOpened] = useState({text, name: ''}), open = opened.text === text ? opened.name : '';
  // The first text that draws a word owns it. The texts draw from the top of the screen to the bottom.
  const mine = new Map<string, number>();
  if (here) for (const w of find(text)) if (!here.taught.has(w.name.toLowerCase()) && !mine.has(w.name) && (here.owner.get(w.name) ?? id) === id) { here.owner.set(w.name, id); mine.set(w.name, w.at); }
  const names = [...mine.keys()].join('|');
  useLayoutEffect(() => {
    if (!here || !names) return;
    const own = names.split('|'); own.forEach(n => here.owner.has(n) || here.owner.set(n, id));
    return () => { const left = own.filter(n => here.owner.get(n) === id); left.forEach(n => here.owner.delete(n)); if (left.length) here.free(); };
  }, [here?.owner, id, names]);
  const starts = new Map([...mine].map(([name, at]) => [at, name])), found = here ? find(text).filter(w => starts.get(w.at) === w.name) : [];
  const plain = (s: string, from: number): ReactNode => {
    const out: ReactNode[] = []; let at = 0;
    for (const w of found) if (w.at >= from + at && w.end <= from + s.length) {
      // A comma or a full stop stays on the line of its word.
      const mark = /^[,.;:!?)”]+/.exec(s.slice(w.end - from))?.[0] ?? '', button = <button type="button" className="word" key={w.at} aria-expanded={open === w.name} aria-controls={open === w.name ? `${id}-note` : undefined} onClick={() => setOpened({text, name: open === w.name ? '' : w.name})}>{s.slice(w.at - from, w.end - from)}</button>;
      out.push(s.slice(at, w.at - from), mark ? <span className="nobreak" key={w.at}>{button}{mark}</span> : button);
      at = w.end - from + mark.length;
    }
    return out.length ? [...out, s.slice(at)] : s;
  };
  let from = 0;
  const body = text.split(PARTS).map((s, i) => {
    const at = from; from += s.length;
    const link = /^\[([^\]]+)\]\(((?:https:|#\/)[^)\s]+)\)$/.exec(s);
    return link ? <a key={i} href={link[2]} {...(link[2].startsWith('#') ? {} : {target: '_blank', rel: 'noreferrer'})}>{link[1]}</a> : s.startsWith('**') && s.endsWith('**') && s.length > 4 ? <strong key={i}>{plain(s.slice(2, -2), at + 2)}</strong> : <Fragment key={i}>{plain(s, at)}</Fragment>;
  });
  return {body, note: mine.has(open) ? <span className="meaning" role="note" id={`${id}-note`}><b>{open}:</b> {meaning.get(open)}</span> : null};
}
export const Rich = ({children}: {children: string}) => { const {body, note} = useRich(children); return <>{body}{note}</>; };

/** A button that copies text. If the browser refuses, it shows the text so that he can copy it himself. */
export function Copy({label, text, variant = 'secondary', done = 'Copied.', isDisabled}: {label: string; text: () => string | Promise<string>; variant?: 'primary' | 'secondary'; done?: string; isDisabled?: boolean}) {
  const [said, say] = useState(''), [manual, setManual] = useState('');
  const copy = async () => {
    let t = '';
    try { t = await text(); } catch { say('This did not load. Reload the page and try again.'); return; }
    try { await navigator.clipboard.writeText(t); setManual(''); say(done); } catch { setManual(t); say(matchMedia('(pointer: coarse)').matches ? 'Hold a finger on the text, tap “Select All”, then “Copy”.' : 'Click the text, press Ctrl+A, then Ctrl+C.'); }
  };
  return <div className="copy">
    <Button label={label} variant={variant} onClick={copy} isDisabled={isDisabled} />
    <span role="status"><Text type="supporting" color="secondary">{said}</Text></span>
    {manual && <TextArea label="Text to copy" value={manual} isReadOnly rows={4} width="100%" />}
  </div>;
}

function Pic({p}: {p: Picture}) {
  const [bad, setBad] = useState(false);
  return <li className="pic">{bad ? <span className="nopic" role="img" aria-label={p.alt}>{p.name[0]}</span> : <img src={p.src} alt={p.alt} width={44} height={44} onError={() => setBad(true)} />}<span>{p.name}</span></li>;
}
/** The picture of every item and gem that this text names. */
export function Pictures({all, text}: {all: Picture[]; text: string}) {
  // Longest name first, and each one leaves the text: “Arcane Surge” must not show Arc too.
  let rest = text; const found = new Set([...all].sort((a, b) => b.name.length - a.name.length).filter(p => { const had = rest.includes(p.name); rest = rest.split(p.name).join('·'); return had; }));
  const here = all.filter(p => found.has(p));
  return here.length ? <ul className="pics" aria-label="Pictures">{here.map(p => <Pic key={p.name} p={p} />)}</ul> : null;
}

export const Steps = ({steps}: {steps: string[]}) => steps.length ? <ol className="steps">{steps.map((s, i) => <li key={i}><span><Rich>{s}</Rich></span></li>)}</ol> : null;

/** The bar at the top of a page, in the topic colour. words: the title is a sentence that teaches, so its words are buttons too. */
export function Band({over, title: text, children, focus, words}: {over: ReactNode; title: string; children?: ReactNode; focus?: string; words?: boolean}) {
  const title = text.replaceAll('**', ''), {body, note} = useRich(words ? title : '');
  const h = useRef<HTMLHeadingElement>(null), first = useRef(true);
  useEffect(() => {
    document.title = `${title} · Art of Building`;
    if (first.current) { first.current = false; return; }
    scrollTo({top: 0}); h.current?.focus({preventScroll: true});
  }, [focus, title]);
  return <div className="band"><div className="wrap"><div className="over">{over}</div><h1 tabIndex={-1} ref={h}>{words ? body : title}</h1>{note}{children}</div></div>;
}
