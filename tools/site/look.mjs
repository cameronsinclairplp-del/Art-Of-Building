// The walks run this in the page. root: the part of the page to look at.
// Runs in the page: text contrast, text outside its box, things on top of each other, and pictures that did not load.
export const look = async (root = 'body') => {
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
  const out = [], cv = document.createElement('canvas').getContext('2d', {willReadFrequently: true});
  const rgb = c => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  const lum = c => c.slice(0, 3).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [.2126, .7152, .0722][i], 0);
  const base = document.querySelector(root); if (!base) return [`there is no ${root}`];
  const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT), boxes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode, e = n.parentElement; if (!n.data.trim() || !e.checkVisibility({opacityProperty: true, visibilityProperty: true}) || e.closest('[disabled],[aria-disabled=true],script,style')) continue;
    // A text that is scrolled out of the panel's page is not on the screen.
    const kinds = e.closest('.p-kinds'); if (kinds) { const v = kinds.getBoundingClientRect(), t = e.getBoundingClientRect(); if (t.right > v.right + 1 || t.left < v.left - 1) continue; } // a row that he moves sideways
    const view = e.closest('.p-view, .p-tabs, .p-over section, .head nav'); if (view) { const v = view.getBoundingClientRect(), t = e.getBoundingClientRect(); if (t.bottom > v.bottom + 1 || t.top < v.top - 1 || (t.right > v.right + 1 || t.left < v.left - 1) && view.matches('.p-tabs, .head nav') || e.closest('.p-wide')) continue; }
    const range = document.createRange(); range.selectNodeContents(n); const r = range.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || e.getBoundingClientRect().width < 2) continue;
    const layers = []; for (let p = e; p; p = p.parentElement) { const b = rgb(getComputedStyle(p).backgroundColor); if (b[3] > 0) { layers.push(b); if (b[3] > .99) break; } }
    let bg = [255, 255, 255]; for (const l of layers.reverse()) bg = bg.map((v, i) => v * (1 - l[3]) + l[i] * l[3]);
    const f = rgb(getComputedStyle(e).color), fg = bg.map((v, i) => v * (1 - f[3]) + f[i] * f[3]), [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x), ratio = (a + .05) / (b + .05);
    if (ratio < 4.5) out.push(`contrast ${ratio.toFixed(1)} on "${n.data.trim().slice(0, 40)}"`);
    if (r.right > innerWidth + 1 || r.left < -1) out.push(`text outside the page: "${n.data.trim().slice(0, 40)}"`);
    boxes.push([r, n.data.trim().slice(0, 30), e]);
  }
  // A word button with its full stop stands in a .nobreak of its own. The sentence is one step up.
  const sentence = e => e.parentElement?.closest(':not(.nobreak)');
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const [a, s, x] = boxes[i], [b, t, y] = boxes[j]; if (x.contains(y) || y.contains(x) || sentence(x) === sentence(y) && getComputedStyle(x).display === 'inline') continue;
    if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 3 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 5) out.push(`"${s}" lies on "${t}"`);
  }
  for (const b of document.querySelectorAll('button, input, textarea')) { const c = b.closest('.astryx-card'); if (c && b.checkVisibility() && b.getBoundingClientRect().right > c.getBoundingClientRect().right - 8) out.push(`a control runs out of its card: "${b.textContent.slice(0, 40)}"`); }
  for (const i of document.images) if (!i.naturalWidth) out.push('a picture did not load: ' + i.src);
  document.querySelectorAll('.nopic').forEach(i => out.push('a picture did not load: ' + i.getAttribute('aria-label')));
  return [...new Set(out)];
};
