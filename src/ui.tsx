// Small parts that every page uses.
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import type {Picture} from './types';

/** Text with **bold** words and [links](https://…). A link opens in a new tab, so the lesson stays open. */
export const Rich = ({children}: {children: string}) => <>{children.split(/(\*\*.+?\*\*|\[[^\]]+\]\((?:https:|#\/)[^)\s]+\))/).map((s, i) => {
  const link = /^\[([^\]]+)\]\(((?:https:|#\/)[^)\s]+)\)$/.exec(s);
  return link ? <a key={i} href={link[2]} {...(link[2].startsWith('#') ? {} : {target: '_blank', rel: 'noreferrer'})}>{link[1]}</a> : s.startsWith('**') && s.endsWith('**') && s.length > 4 ? <strong key={i}>{s.slice(2, -2)}</strong> : s;
})}</>;

/** A button that copies text. If the browser refuses, it shows the text so that he can copy it himself. */
export function Copy({label, text, variant = 'secondary', done = 'Copied.', isDisabled}: {label: string; text: () => string | Promise<string>; variant?: 'primary' | 'secondary'; done?: string; isDisabled?: boolean}) {
  const [said, say] = useState(''), [manual, setManual] = useState('');
  const copy = async () => {
    let t = '';
    try { t = await text(); } catch { say('This did not load. Reload the page and try again.'); return; }
    try { await navigator.clipboard.writeText(t); setManual(''); say(done); } catch { setManual(t); say('Click the text, press Ctrl+A, then Ctrl+C.'); }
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

/** The bar at the top of a page, in the topic colour. */
export function Band({over, title: text, children, focus}: {over: ReactNode; title: string; children?: ReactNode; focus?: string}) {
  const title = text.replaceAll('**', '');
  const h = useRef<HTMLHeadingElement>(null), first = useRef(true);
  useEffect(() => {
    document.title = `${title} · Art of Building`;
    if (first.current) { first.current = false; return; }
    scrollTo({top: 0}); h.current?.focus({preventScroll: true});
  }, [focus, title]);
  return <div className="band"><div className="wrap"><div className="over">{over}</div><h1 tabIndex={-1} ref={h}>{title}</h1>{children}</div></div>;
}
