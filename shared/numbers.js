// Numbers in lesson text. An author writes {base.hitDps}, and the engine's number takes its place.
// {a.hitDps % b.hitDps} is how far a is from b, in per cent and without a sign. + - * / also work.
// After a line: {a.hitDps|1} one decimal, {a.hitDps|k} thousands, {a.hitDps|M} millions.
// Short forms for bars and maps: |K is 135k, |m is 5.49M. {a.x / b.x|p} is a share in per cent: 71%.
export const PLACE = /\{([^{}]+)\}/g;

export function show(n, f) {
  if (f === 'k') return show(n / 1e3, 1) + 'k';
  if (f === 'M') return show(n / 1e6, 2) + ' million';
  if (f === 'K') return show(n / 1e3, 0) + 'k';
  if (f === 'm') return n === 0 ? '0' : show(n / 1e6, 2) + 'M';
  if (f === 'p') return show(n * 100, 0) + '%';
  // marking/ keeps six figures, so 5578230 with one decimal must not become "5,578,230.0". PoB shows 5,578,231.5 there.
  const known = Math.max(0, 5 - Math.floor(Math.log10(Math.abs(n) || 1)));
  const digits = f !== undefined ? Math.min(Number(f), known) : Math.abs(n) >= 100 ? 0 : 1;
  return n.toLocaleString('en-AU', {maximumFractionDigits: digits, minimumFractionDigits: f !== undefined ? digits : 0});
}

/** @param {string} path @param {Record<string, any>} runs @returns {number} */
export function look(path, runs) {
  if (/^-?[\d.]+$/.test(path)) return Number(path);
  let v = runs;
  for (const p of path.split('.')) v = v?.[p];
  if (typeof v !== 'number') throw new Error(`no number for "${path}"`);
  return v;
}

// A sum uses the numbers as the learner sees them, so that he can check it by hand. "|1" shows them with one decimal.
const seen = (n, f) => { const d = Math.max(Math.abs(n) >= 100 ? 0 : 1, Number(f) || 0); return Math.round(n * 10 ** d) / 10 ** d; };

export function work(expr, runs) {
  const [sum, f] = expr.split('|').map(s => s.trim());
  const m = /^(\S+)\s+([-+*/%])\s+(\S+)$/.exec(sum);
  if (!m) return show(look(sum, runs), f);
  const a = look(m[1], runs), b = look(m[3], runs);
  if (m[2] === '%') { const p = Math.abs(a / b - 1) * 100; return show(p, f ?? (p < 9.95 ? undefined : 0)) + '%'; }
  return show({'+': seen(a, f) + seen(b, f), '-': seen(a, f) - seen(b, f), '*': a * b, '/': a / b}[m[2]], f);
}

export const fill = (text, runs) => text.replace(PLACE, (_, e) => work(e, runs));

// What the learner types: 16,174 or 16.2k or 6.8M or 75%.
export function read(s) {
  const m = /^(-?[\d.]+)([km]?)%?$/.exec(String(s).replace(/[,\s]/g, '').toLowerCase());
  return m ? parseFloat(m[1]) * ({k: 1e3, m: 1e6}[m[2]] || 1) : NaN;
}
// PoB numbers pass within 2%. A zero must be a zero.
export const near = (v, answer) => (answer === 0 ? v === 0 : Math.abs(v / answer - 1) <= 0.02);
