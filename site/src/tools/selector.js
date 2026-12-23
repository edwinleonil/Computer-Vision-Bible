import { chooseNdt, chooseVision } from './rules.js';
import { data, h, link, uid } from './ui.js';

const Q = {
  type: ['Can a camera see the feature?', [['vision', 'Yes, or it might with the right light', 'Defects, sizes, shape, colour, codes'], ['ndt', 'No, it is hidden or too tight', 'Tight cracks, flaws under paint, internal flaws']]],
  goal: ['What do you need to do?', [['surface', 'Find surface defects'], ['gauge', 'Measure 2D size'], ['form', 'Measure 3D shape or height'], ['colour', 'Check colour'], ['material', 'Identify material'], ['track', 'Track, count or check presence'], ['code', 'Read codes or text']]],
  finish: ['What is the surface like?', [['matte', 'Matte or textured'], ['shiny', 'Shiny or reflective'], ['clear', 'Transparent']]],
  motion: ['Is it moving?', [['still', 'Still during capture'], ['moving', 'Separate parts, moving'], ['web', 'Continuous web or very long part']]],
  size: ['How large is the area to measure?', [['small', 'Under about 50 mm'], ['medium', 'About 50 mm to 1 m'], ['large', 'Over about 1 m']]],
  zone: ['Where is the flaw?', [['crack', 'A crack open to the surface'], ['shape', 'Surface pits, wear or dents'], ['near', 'Just below the surface'], ['deep', 'Deep inside'], ['whole', 'Not known: is the part sound?']]],
  material: ['What is the material?', [['light', 'Aluminium, magnesium or titanium'], ['steel', 'Ferromagnetic steel'], ['composite', 'Composite or bonded']]],
  coating: ['Is there paint on it?', [['none', 'None, or it can be removed'], ['stays', 'Yes, and it must stay on']]],
  place: ['Where will you inspect?', [['lab', 'In a laboratory or cell'], ['site', 'On site, by hand']]],
};
const steps = (a) => (!a.type ? ['type'] : a.type === 'ndt' ? ['type', 'zone', 'material', 'coating', 'place'] : ['type', 'goal', 'finish', 'motion', ...(a.goal === 'form' ? ['size'] : [])]);

const PAGES = {
  'Monochrome area scan': '41-monochrome-cameras', 'Colour area scan': '42-colour-cameras', 'Polarised camera': '43-polarised-cameras',
  'Line scan (mono or colour)': '44-line-scan-cameras-line-scanners', 'TDI line scan': '44-line-scan-cameras-line-scanners', 'Contact image sensor (CIS)': '44-line-scan-cameras-line-scanners',
  'Hyperspectral (VNIR, SWIR)': '45-hyperspectral-imaging-and-multispectral', 'NIR or SWIR imaging': '46-other-spectral-and-thermal-options-swir-nir-uv-thermal', 'Thermal and active thermography': '46-other-spectral-and-thermal-options-swir-nir-uv-thermal',
  'Structured light': '471-structured-light-fringe-projection', 'Laser line triangulation': '472-laser-line-triangulation-profilers', 'Passive stereo': '473-passive-stereo-vision',
  'Active stereo (IR)': '474-active-stereo-and-infrared-depth-cameras', 'Time of flight': '475-time-of-flight-tof', 'Photometric stereo': '476-photometric-stereo', 'Shape from shading system': '476-photometric-stereo', Deflectometry: '47-depth-cameras-and-3d-sensing',
  '3 chip prism colour': '42-colour-cameras', 'Dual sensor RGB plus NIR': '48-specialist-cameras', 'High speed camera': '48-specialist-cameras', 'Monochrome with telecentric optics and collimated backlight': '55-lens-types',
  'Penetrant (PT, FPI)': 'penetrant-testing', '3D scanning': 'optical-surface-and-remote-visual-methods', 'Contact gel imaging': 'optical-surface-and-remote-visual-methods', 'Measuring borescope': 'optical-surface-and-remote-visual-methods',
  'Eddy current, single probe': 'eddy-current-and-eddy-current-array', 'Eddy current array': 'eddy-current-and-eddy-current-array', ACFM: 'acfm-and-magnetic-methods', 'Magnetic particle': 'acfm-and-magnetic-methods',
  'Conventional UT': 'ultrasonic-testing', 'Phased array and TFM': 'ultrasonic-testing', EMAT: 'ultrasonic-testing', 'Digital radiography': 'radiography-and-computed-tomography', CT: 'radiography-and-computed-tomography',
  'Active thermography': 'thermography-and-shearography', Shearography: 'thermography-and-shearography', 'Resonance testing': '1434-group-d-whole-part-or-active-flaws', 'Acoustic emission': '1434-group-d-whole-part-or-active-flaws',
};
export const pageNames = Object.keys(PAGES);

const LIGHT = {
  matte: 'Bright field diffuse light. Use low angle dark field to bring out scratches and relief.',
  shiny: 'Dome or coaxial light to avoid hot spots. Dark field or crossed polarisers for scratches.',
  clear: 'Collimated or dark field backlight, edge injected light, or crossed polarisers.',
};

const next = {
  vision: [['Check the pixels you need', 'calc'], ['Choose the method: rules, AI or both', '33-traditional-vision-ai-or-hybrid'], ['Plan the trial', '181-project-scoping-checklist']],
  ndt: [['Read about materials, coatings and access', '144-materials-coatings-and-access'], ['Check standards and qualification', '148-ndt-standards-qualification-and-safety'], ['Work through the scoping questions', '149-ndt-scoping-questions-and-pitfalls']],
};

export function selector(host) {
  // Answers live in the address, so a result can be bookmarked or shared.
  const read = () => {
    const p = new URLSearchParams(location.hash.slice(1)), a = {};
    for (let go = true; go;) {
      go = false;
      for (const s of steps(a)) if (!a[s] && Q[s][1].some(([v]) => v === p.get(s))) { a[s] = p.get(s); go = true; }
    }
    return a;
  };
  let answers = read();
  const live = h('div', { class: 'mv-sr', 'aria-live': 'polite' });
  const body = h('div');
  const save = () => { history.replaceState(null, '', Object.keys(answers).length ? `#${new URLSearchParams(answers)}` : location.pathname); draw(true); };

  function question(id, number, current) {
    const name = uid('q');
    const [title, options] = Q[id];
    if (!current) {
      const chosen = options.find(([v]) => v === answers[id])[1];
      return h('div', { class: 'mv-answered' }, h('span', {}, `${number}. ${title} `, h('strong', {}, chosen)), h('button', { type: 'button', class: 'mv-link', 'aria-label': `Change: ${title}`, onclick: () => {
        const order = steps(answers);
        for (const s of order.slice(order.indexOf(id))) delete answers[s];
        save();
      } }, 'Change'));
    }
    return h('fieldset', { class: 'mv-question' }, h('legend', { tabindex: '-1', id: name }, `${number}. ${title}`),
      h('div', { class: 'mv-options' }, options.map(([v, label, hint]) => h('button', { type: 'button', onclick: () => { answers[id] = v; save(); } }, label, hint && h('small', {}, hint)))));
  }

  const dots = (n) => '●'.repeat(n) + '○'.repeat(3 - n);
  function results() {
    const ndt = answers.type === 'ndt';
    const list = ndt ? chooseNdt(answers, data.ndt) : chooseVision(answers, data.vision);
    const top = list.slice(0, 4);
    const tied = (t) => top[0].fit - t.fit < 0.01;
    const cards = top.map((t) => h('li', { class: tied(t) ? 'mv-best' : '' },
      h('div', { class: 'mv-card-head' }, h('a', { href: link(PAGES[t.name]) }, t.name), h('span', { class: 'mv-chip' }, tied(t) ? 'Best match' : 'Also consider')),
      t.parts.length > 0 && h('ul', { class: 'mv-reasons' }, t.parts.map((p) => h('li', {}, h('span', { class: 'mv-dots', 'aria-label': `${p.score} out of 3` }, dots(p.score)), ` ${p.col}${p.note ? ` (${p.note})` : ''}`)))));
    const calc = `${link('41-monochrome-cameras').split('/guide/')[0]}/tools/calculators/`;
    return h('div', { class: 'mv-shortlist' },
      h('h3', { tabindex: '-1' }, top.length ? 'Shortlist to investigate' : 'No single technology fits'),
      top.length ? h('ol', {}, cards) : h('p', {}, 'Every technology in the tables is weak on at least one of these needs. Change an answer, or combine two technologies.'),
      !ndt && h('p', {}, h('strong', {}, 'Lighting to try first: '), LIGHT[answers.finish], ' ', h('a', { href: link('52-lighting-choices-by-surface-type') }, 'More on lighting')),
      ndt && h('p', { class: 'mv-warn' }, '⚠ This is a starting point only. A qualified NDT specialist must choose and prove the method for your part.'),
      h('p', {}, h('strong', {}, 'Next: '), next[ndt ? 'ndt' : 'vision'].flatMap(([label, s], i) => [i ? ' · ' : '', h('a', { href: s === 'calc' ? calc : link(s) }, label)])),
      h('p', { class: 'mv-small' }, 'Ranked from the ratings in ', h('a', { href: ndt ? data.ndt.url : data.vision.url }, ndt ? 'section 14.5' : 'section 15.1'), '. A technology rated as poor for something you need is left out. Ratings are indicative.'));
  }

  function draw(moveFocus) {
    const order = steps(answers);
    const current = order.find((s) => !answers[s]);
    const shown = order.filter((s) => answers[s]);
    body.replaceChildren(...shown.map((s, i) => question(s, i + 1, false)), current ? question(current, shown.length + 1, true) : results(),
      ...(shown.length ? [h('button', { type: 'button', class: 'mv-link', onclick: () => { answers = {}; save(); } }, 'Start again')] : []));
    if (moveFocus) { body.querySelector('legend, h3')?.focus(); live.textContent = current ? '' : 'Shortlist ready'; }
  }
  host.replaceChildren(h('section', { class: 'mv-tool mv-selector', 'aria-label': 'Technology selector' }, body, live));
  draw(false);
}
