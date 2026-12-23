import { data, h, uid } from './ui.js';

export function compare(host) {
  let key = 'vision';
  let chosen = [];
  const START = { vision: 3, three: 2, ndt: 3 };
  const id = uid('c');
  const picks = h('div', { class: 'mv-picks' });
  const out = h('div', { class: 'mv-scroll', tabindex: '0', role: 'region', 'aria-label': 'Comparison table' });
  const only = h('input', { type: 'checkbox', id: `${id}-d`, onchange: () => draw() });
  const note = h('p', { class: 'mv-small', 'aria-live': 'polite' });
  const set = h('select', { id, onchange: () => { key = set.value; start(); } }, Object.entries(data).map(([k, d]) => h('option', { value: k }, d.label)));

  function start() {
    chosen = data[key].rows.slice(0, START[key]).map((r) => r.name);
    picks.replaceChildren(...data[key].rows.map((r) => {
      const box = h('input', { type: 'checkbox', checked: chosen.includes(r.name), onchange: () => {
        if (box.checked && chosen.length === 4) { box.checked = false; note.textContent = 'Four at a time is the limit. Clear one first.'; return; }
        chosen = box.checked ? [...chosen, r.name] : chosen.filter((n) => n !== r.name);
        draw();
      } });
      return h('label', {}, box, r.name);
    }));
    draw();
  }
  function draw() {
    const d = data[key];
    const rows = chosen.map((n) => d.rows.find((r) => r.name === n));
    note.replaceChildren('Ratings from ', h('a', { href: d.url }, 'the guide'), '. ●●● strong, ●● good, ● limited, – poor or not applicable.');
    if (rows.length < 2) { out.replaceChildren(h('p', {}, 'Choose at least two.')); return; }
    const lines = d.columns.map((c, i) => [c, rows.map((r) => r.values[i])]).filter(([, v]) => !only.checked || new Set(v).size > 1);
    out.replaceChildren(lines.length ? h('table', {}, h('thead', {}, h('tr', {}, h('td'), rows.map((r) => h('th', { scope: 'col' }, r.name)))),
      h('tbody', {}, lines.map(([c, v]) => {
        const score = v.map((x) => (/●/.test(x) ? x.match(/●/g).length : x.startsWith('–') ? 0 : null));
        const best = score.includes(null) || new Set(score).size < 2 ? -1 : Math.max(...score);
        return h('tr', {}, h('th', { scope: 'row' }, c), v.map((x, i) => h('td', { class: score[i] === best ? 'mv-win' : '' }, x)));
      }))) : h('p', {}, 'These have the same ratings throughout.'));
  }
  host.replaceChildren(h('section', { class: 'mv-tool', 'aria-label': 'Compare technologies' },
    h('div', { class: 'mv-bar' }, h('label', { for: id }, 'Compare '), set, h('label', {}, only, ' Show only differences')),
    h('fieldset', {}, h('legend', {}, 'Choose two to four'), picks), out, note));
  start();
}
