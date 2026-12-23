// Improvements to ordinary guide pages: sortable tables, glossary pop-ups, zoomable figures, flowcharts.
import { base, glossary, h } from './ui.js';

const content = () => document.querySelector('.sl-markdown-content');
const isGuide = () => location.pathname.includes('/guide/');

const LAST = 'mv-last-page';
/** Remembers the last guide page in this browser and offers it on the home page. */
export function resume() {
  try {
    if (isGuide()) localStorage.setItem(LAST, JSON.stringify({ url: location.pathname, title: document.querySelector('h1').textContent.trim() }));
    else if (location.pathname === `${base}/`) {
      const last = JSON.parse(localStorage.getItem(LAST));
      if (last?.url.startsWith(`${base}/guide/`)) content()?.prepend(h('p', { class: 'mv-resume' }, 'Continue reading: ', h('a', { href: last.url }, last.title)));
    }
  } catch { /* Storage can be blocked. The page works without it. */ }
}

/** Says so when a table has columns out of sight. */
function wideTables() {
  const watch = new ResizeObserver((entries) => { for (const { target: t } of entries) t.mvHint.hidden = t.scrollWidth <= t.clientWidth + 1; });
  for (const t of content()?.querySelectorAll('table') ?? []) {
    if (t.closest('mv-tool')) continue;
    t.mvHint = h('p', { class: 'mv-small mv-hint', hidden: true }, 'Scroll the table sideways for more columns →');
    t.before(t.mvHint);
    t.classList.add('mv-wide');
    watch.observe(t);
  }
}

export function tables() {
  if (!isGuide()) return;
  wideTables();
  for (const t of content()?.querySelectorAll('table') ?? []) {
    const rows = [...t.tBodies[0]?.rows ?? []];
    if (rows.length < 7) continue;
    const empty = h('p', { class: 'mv-small', role: 'status' });
    const search = h('input', { type: 'search', placeholder: 'Filter this table', 'aria-label': 'Filter this table', oninput: () => {
      const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const r of rows) { const ok = words.every((w) => r.textContent.toLowerCase().includes(w)); r.hidden = !ok; shown += ok; }
      empty.textContent = !words.length ? '' : shown ? `${shown} of ${rows.length} rows` : 'No rows match. Try fewer words.';
    } });
    t.before(h('div', { class: 'mv-filter' }, search, empty));
    const heads = [...t.tHead.rows[0].cells];
    heads.forEach((th, i) => {
      if (!th.textContent.trim()) return;
      const button = h('button', { type: 'button', class: 'mv-sort', title: 'Sort', onclick: () => {
        const stars = rows.some((r) => /●/.test(r.cells[i]?.textContent));
        const state = th.getAttribute('aria-sort');
        const first = stars ? 'descending' : 'ascending', second = stars ? 'ascending' : 'descending';
        const dir = state === first ? second : state === second ? null : first;
        heads.forEach((x) => x.removeAttribute('aria-sort'));
        if (dir) th.setAttribute('aria-sort', dir);
        const value = (r) => { const s = r.cells[i]?.textContent.trim() ?? ''; return stars ? (s.match(/●/g) ?? []).length : s; };
        const sorted = !dir ? rows : [...rows].sort((a, b) => {
          const x = value(a), y = value(b);
          return (stars ? x - y : x.localeCompare(y, 'en-GB', { numeric: true })) * (dir === 'ascending' ? 1 : -1);
        });
        t.tBodies[0].append(...sorted);
      } }, ...th.childNodes);
      th.append(button);
    });
  }
}

export function glossaryTips() {
  const root = content();
  if (!root || !isGuide() || location.pathname.endsWith('/glossary-and-abbreviations/')) return;
  const terms = new Map();
  for (const [key, meaning] of Object.entries(glossary)) {
    const names = key.split(' / ');
    const meanings = meaning.split(' / ');
    // "PAUT" stays exact; ordinary words also match in lower case.
    names.forEach((raw, i) => {
      const name = raw.replace(/ \(.*\)$/, '');
      if (name.length < 2) return;
      const text = names.length === meanings.length ? meanings[i] : meaning;
      terms.set(name, text);
      if (/^[A-Z][a-z]+( [a-z]+)*$/.test(name)) terms.set(name.toLowerCase(), text);
    });
  }
  const escaped = [...terms.keys()].sort((a, b) => b.length - a.length).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}-])(${escaped.join('|')})(?![\\p{L}\\p{N}-])`, 'gu');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) =>
    n.parentElement.closest('a, button, code, pre, h1, h2, h3, h4, h5, th, summary, mv-tool, script, style, .mv-filter') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  const tip = h('div', { class: 'mv-tip', role: 'tooltip', id: 'mv-tip', hidden: true });
  document.body.append(tip);
  const show = (el) => {
    tip.textContent = terms.get(el.textContent);
    tip.hidden = false;
    el.setAttribute('aria-describedby', 'mv-tip');
    const r = el.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
    tip.style.top = r.top > tip.offsetHeight + 12 ? `${r.top - tip.offsetHeight - 8}px` : `${r.bottom + 8}px`;
  };
  const hide = () => { tip.hidden = true; };
  const seen = new Set();
  for (const node of nodes) {
    const parts = [];
    let last = 0;
    for (const m of node.data.matchAll(pattern)) {
      const k = m[1].toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      parts.push(node.data.slice(last, m.index), h('span', { class: 'mv-term', tabindex: '0', onmouseenter: (e) => show(e.target), onmouseleave: hide, onfocus: (e) => show(e.target), onblur: hide, onclick: (e) => show(e.target) }, m[1]));
      last = m.index + m[1].length;
    }
    if (parts.length) node.replaceWith(...parts, node.data.slice(last));
  }
  addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  addEventListener('scroll', hide, { passive: true, capture: true });
}

export function zoom() {
  for (const img of content()?.querySelectorAll('img[src*="/images/"]') ?? []) {
    const button = h('button', { type: 'button', class: 'mv-zoom', 'aria-label': `Enlarge figure: ${img.alt}`, onclick: () => {
      const d = h('dialog', { class: 'mv-dialog', 'aria-label': 'Enlarged figure', onclick: () => d.close(), onclose: () => { d.remove(); button.focus(); } }, h('button', { type: 'button' }, 'Close'), h('img', { src: img.src, alt: img.alt }));
      document.body.append(d);
      d.showModal();
    } });
    img.replaceWith(button);
    button.append(img);
  }
}

export async function flowcharts() {
  const blocks = [...document.querySelectorAll('pre.mv-mermaid')];
  if (!blocks.length) return;
  const { default: mermaid } = await import('mermaid');
  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
  for (const [i, pre] of blocks.entries()) {
    try {
      const { svg } = await mermaid.render(`mv-flow-${i}`, pre.textContent);
      const box = h('div', { class: 'mv-flow', tabindex: '0', role: 'img', 'aria-label': 'Flowchart. A text version follows.' });
      box.innerHTML = svg;
      pre.replaceWith(box);
    } catch (e) { console.error(e); pre.classList.add('mv-failed'); }
  }
}
