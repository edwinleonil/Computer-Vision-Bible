import { PAGES } from './selector.js';
import { copyLink, data, h, link, uid } from './ui.js';

export function compare(host) {
  let key = 'vision';
  let chosen = [];
  const START = { vision: 3, three: 2, ndt: 3 };
  const id = uid('c');
  const picks = h('div', { class: 'mv-picks' });
  const out = h('div', { class: 'mv-scroll', tabindex: '0', role: 'region', 'aria-label': 'Comparison table' });
  const only = h('input', { type: 'checkbox', id: `${id}-d`, onchange: () => draw() });
  const note = h('p', { class: 'mv-small', 'aria-live': 'polite' });
  const count = h('span', { role: 'status' });
  const set = h('select', { id, onchange: () => { key = set.value; start(); save(); } }, Object.entries(data).map(([k, d]) => h('option', { value: k }, d.label)));

  // The choice lives in the address, so it can be shared and the selector can link to it.
  const address = () => `#${new URLSearchParams({ set: key, pick: chosen.join('|') })}`;
  const save = () => history.replaceState(null, '', address());
  function open() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (Object.hasOwn(data, p.get('set') ?? '')) key = p.get('set');
    set.value = key;
    const names = [...new Set((p.get('pick') ?? '').split('|'))].filter((n) => data[key].rows.some((r) => r.name === n)).slice(0, 4);
    start(names.length ? names : undefined);
  }

  function start(names = data[key].rows.slice(0, START[key]).map((r) => r.name)) {
    chosen = names;
    picks.replaceChildren(...data[key].rows.map((r) => {
      const box = h('input', { type: 'checkbox', checked: chosen.includes(r.name), onchange: () => {
        chosen = box.checked ? [...chosen, r.name] : chosen.filter((n) => n !== r.name);
        save();
        draw();
      } });
      return h('label', {}, box, r.name);
    }));
    draw();
  }
  function draw() {
    const d = data[key];
    const full = chosen.length === 4;
    for (const box of picks.querySelectorAll('input')) box.disabled = full && !box.checked;
    count.textContent = full ? '4 of 4 chosen. Clear one to swap it.' : `${chosen.length} of 4 chosen`;
    const rows = chosen.map((n) => d.rows.find((r) => r.name === n));
    note.replaceChildren('Ratings from ', h('a', { href: d.url }, 'the guide'), '. ●●● strong, ●● good, ● limited, – poor or not applicable.');
    if (rows.length < 2) { out.replaceChildren(h('p', {}, 'Choose at least two.')); return; }
    const lines = d.columns.map((c, i) => [c, rows.map((r) => r.values[i])]).filter(([, v]) => !only.checked || new Set(v).size > 1);
    out.replaceChildren(lines.length ? h('table', {}, h('thead', {}, h('tr', {}, h('td'), rows.map((r) => h('th', { scope: 'col' }, PAGES[r.name] ? h('a', { href: link(PAGES[r.name]) }, r.name) : r.name)))),
      h('tbody', {}, lines.map(([c, v]) => {
        const score = v.map((x) => (/●/.test(x) ? x.match(/●/g).length : x.startsWith('–') ? 0 : null));
        const best = score.includes(null) || new Set(score).size < 2 ? -1 : Math.max(...score);
        return h('tr', {}, h('th', { scope: 'row' }, c), v.map((x, i) => h('td', { class: score[i] === best ? 'mv-win' : '' }, x)));
      }))) : h('p', {}, 'These have the same ratings throughout.'));
  }
  host.replaceChildren(h('section', { class: 'mv-tool', 'aria-label': 'Compare technologies' },
    h('div', { class: 'mv-bar' }, h('label', { for: id }, 'Compare '), set, h('label', {}, only, ' Show only differences'), h('span', { class: 'mv-actions' },
      copyLink(address), h('button', { type: 'button', class: 'mv-link', onclick: () => { start([]); save(); picks.querySelector('input').focus(); } }, 'Clear all'))),
    h('fieldset', {}, h('legend', {}, 'Choose two to four'), h('p', { class: 'mv-small' }, count), picks), out, note));
  open();
  addEventListener('hashchange', open);
}
