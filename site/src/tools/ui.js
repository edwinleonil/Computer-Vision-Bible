import generated from '../generated/data.json';

export const { base, links, data, glossary } = generated;

/** Address of a guide heading. Throws in development if the guide heading is renamed. */
export function link(slug) {
  if (!links[slug]) console.error(`Unknown guide heading: ${slug}`);
  return links[slug] ?? `${base}/`;
}

/** Small element builder: h('p', { class: 'x' }, 'text', child). Text is never parsed as HTML. */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  el.append(...children.flat().filter((c) => c != null && c !== false));
  return el;
}

/** A button that copies an address. If copying is blocked, the address bar shows it instead. */
export function copyLink(getUrl, label = 'Copy link') {
  const button = h('button', { type: 'button', class: 'mv-link', 'aria-live': 'polite', onclick: async () => {
    const url = new URL(getUrl(), location.href).href;
    try { await navigator.clipboard.writeText(url); button.textContent = 'Link copied'; }
    catch { history.replaceState(null, '', url); button.textContent = 'Link is in the address bar'; }
    setTimeout(() => { button.textContent = label; }, 2500);
  } }, label);
  return button;
}

/** "Question 2 of 5" with a bar. Leave total out while it is not known. */
export const progress = (now, total) => h('div', { class: 'mv-progress' }, h('span', {}, `Question ${now}${total ? ` of ${total}` : ''}`),
  h('progress', { value: now - 1, max: total ?? 5, 'aria-hidden': 'true' }));

let n = 0;
export const uid = (p = 'mv') => `${p}-${++n}`;

/** Three significant figures, without exponents in the normal range. */
export function fmt(x, digits = 3) {
  if (x === Infinity) return '∞';
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 10 ** digits) return Math.round(x).toLocaleString('en-GB');
  return String(Number(x.toPrecision(digits)));
}
/** Length in mm shown in the most readable unit. */
export function length(mm) {
  if (!Number.isFinite(mm)) return fmt(mm);
  const a = Math.abs(mm);
  if (a >= 1000) return `${fmt(mm / 1000)} m`;
  if (a < 0.1) return `${fmt(mm * 1000)} µm`;
  return `${fmt(mm)} mm`;
}

/**
 * A labelled number box with a matching slider, or a list of choices.
 * Invalid entries are flagged and never reach the calculation.
 */
export function field(def, onChange) {
  const id = uid('f');
  if (def.options) {
    const select = h('select', { id, onchange: () => onChange() },
      def.options.map(([value, label]) => h('option', { value, selected: value === def.value }, label)));
    return { el: h('div', { class: 'mv-field' }, h('label', { for: id }, def.label), select), get: () => select.value, set: (v) => { select.value = v; }, accepts: (v) => def.options.some(([value]) => value === v) };
  }
  const log = def.log ?? false;
  const toSlider = (v) => (log ? Math.log10(v) : v);
  const number = h('input', { id, type: 'number', min: def.min, max: def.max, step: 'any', value: def.value, inputmode: 'decimal' });
  const slider = h('input', { type: 'range', min: toSlider(def.min), max: toSlider(def.max), step: log ? 0.01 : def.step ?? 'any', value: toSlider(def.value), 'aria-label': `${def.label} slider` });
  const error = h('span', { class: 'mv-error', id: `${id}-e` });
  number.setAttribute('aria-describedby', error.id);
  const valid = () => number.value !== '' && +number.value >= def.min && +number.value <= def.max;
  number.addEventListener('input', () => {
    const ok = valid();
    number.setAttribute('aria-invalid', String(!ok));
    error.textContent = ok ? '' : `Enter ${def.min} to ${def.max}`;
    if (ok) slider.value = toSlider(+number.value);
    onChange();
  });
  slider.addEventListener('input', () => {
    number.value = log ? Number((10 ** +slider.value).toPrecision(3)) : Number((+slider.value).toPrecision(6));
    number.setAttribute('aria-invalid', 'false');
    error.textContent = '';
    onChange();
  });
  return {
    el: h('div', { class: 'mv-field' }, h('label', { for: id }, def.label, def.unit && h('span', { class: 'mv-unit' }, ` (${def.unit})`)),
      h('div', { class: 'mv-pair' }, slider, number), error),
    get: () => (valid() ? +number.value : NaN),
    set: (v) => { number.value = v; slider.value = toSlider(v); number.setAttribute('aria-invalid', 'false'); error.textContent = ''; },
    accepts: (v) => v.trim() !== '' && +v >= def.min && +v <= def.max,
  };
}

/** Results listed before the rest move into "More figures". */
const SHOWN = 6;

/**
 * The shared frame for every tool: title, inputs, results and picture.
 * A field with when(values) is shown, and checked, only while that returns true.
 */
export function frame(host, { title, intro, fields: defs = [], formula, note }, render) {
  const results = h('dl', { class: 'mv-results' });
  const more = h('dl', { class: 'mv-results' });
  const details = h('details', { class: 'mv-more', hidden: true }, h('summary', {}, 'More figures'), more);
  // Repeats the main result above the inputs on narrow screens, where the full results are out of sight.
  const summary = h('div', { class: 'mv-live', 'aria-hidden': 'true' });
  const name = host.getAttribute('name');
  const message = h('div', { class: 'mv-message', 'aria-live': 'polite' });
  const picture = h('div', { class: 'mv-picture' });
  const fields = {};
  const update = () => {
    const v = Object.fromEntries(Object.entries(fields).map(([k, f]) => [k, f.get()]));
    for (const d of defs) if (d.when) {
      const on = d.when(v);
      fields[d.id].el.hidden = !on;
      if (!on) v[d.id] = d.value;
    }
    if (Object.values(v).some((x) => typeof x === 'number' && Number.isNaN(x))) {
      message.replaceChildren(h('p', { class: 'mv-warn' }, 'Correct the highlighted value to see a result.'));
      results.replaceChildren(); picture.replaceChildren(); details.hidden = true;
      summary.replaceChildren('Correct the highlighted value');
      return;
    }
    const r = render(v, picture) ?? {};
    const all = r.results ?? [];
    const row = ([label, value, main]) => h('div', { class: main ? 'mv-main' : '' }, h('dt', {}, label), h('dd', {}, value));
    results.replaceChildren(...all.slice(0, SHOWN).map(row));
    more.replaceChildren(...all.slice(SHOWN).map(row));
    details.hidden = all.length <= SHOWN;
    const main = all.filter(([, , m]) => m);
    summary.replaceChildren(...(main.length ? main.map(([label, value]) => h('span', {}, `${label} `, h('strong', {}, value))) : ['No result: see the note below']),
      ...((r.warn ?? []).some(Boolean) ? [h('span', { class: 'mv-flag' }, '⚠')] : []));
    message.replaceChildren(...(r.warn ?? []).filter(Boolean).map((w) => h('p', { class: 'mv-warn' }, `⚠ ${w}`)), ...(r.ok ?? []).filter(Boolean).map((w) => h('p', { class: 'mv-ok' }, `✓ ${w}`)));
    if (r.svg) picture.innerHTML = r.svg;
  };
  for (const d of defs) fields[d.id] = field(d, update);
  const reset = h('button', { type: 'button', class: 'mv-link', onclick: () => { defs.forEach((d) => fields[d.id].set(d.value)); update(); } }, 'Reset');
  // A shared link carries the inputs: ?tool=lens&f=16&a=400
  const share = copyLink(() => `${location.pathname}?${new URLSearchParams({ tool: name, ...Object.fromEntries(defs.filter((d) => !fields[d.id].el.hidden).map((d) => [d.id, fields[d.id].get()])) })}`);
  const asked = new URLSearchParams(location.search);
  const shared = name && asked.get('tool') === name;
  if (shared) for (const d of defs) if (asked.has(d.id) && fields[d.id].accepts(asked.get(d.id))) fields[d.id].set(asked.get(d.id));
  const id = uid('t');
  host.replaceChildren(h('section', { class: 'mv-tool', 'aria-labelledby': id },
    h('header', {}, h('span', { class: 'mv-tag' }, 'Try it'), h('strong', { id }, title), h('span', { class: 'mv-actions' }, share, reset)),
    summary,
    intro && h('p', { class: 'mv-intro' }, intro),
    h('div', { class: 'mv-body' }, h('div', { class: 'mv-inputs' }, Object.values(fields).map((f) => f.el)), h('div', { class: 'mv-output' }, picture, results, message, details)),
    (formula || note) && h('footer', {}, formula && h('code', {}, formula), note && h('span', {}, note))));
  update();
  if (shared) {
    const go = () => host.scrollIntoView();
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
  }
}

/** SVG text helper for pictures drawn from numbers only. */
export const svg = (w, hgt, label, body) => `<svg viewBox="0 0 ${w} ${hgt}" role="img" aria-label="${label}">${body}</svg>`;
export const text = (x, y, s, extra = '') => `<text x="${x}" y="${y}" ${extra}>${s}</text>`;
