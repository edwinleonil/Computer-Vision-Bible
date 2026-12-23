// Selector logic. Ratings come from the guide's own tables (sections 15.1, 4.7.9 and 14.5);
// only the hard limits below are written here. No page code, so it can be tested alone.

/** "●● (inline)" becomes { score: 2, note: 'inline' }. */
export function rating(cell) {
  return { score: (cell.match(/●/g) ?? []).length, note: /\(([^)]+)\)/.exec(cell)?.[1] ?? '' };
}

/** The questions to ask, in order, given the answers so far. */
export const steps = (a) => (!a.type ? ['type'] : a.type === 'ndt' ? ['type', 'zone', 'material', 'coating', 'place'] : ['type', 'goal', 'finish', 'motion', ...(a.goal === 'form' ? ['size'] : [])]);

/** Keeps the answers that still apply, for example after an earlier answer changes. */
export function relevant(answers, allowed = () => true) {
  const kept = {};
  for (let id; (id = steps(kept).find((s) => !(s in kept) && answers[s] && allowed(s, answers[s])));) kept[id] = answers[id];
  return kept;
}

const table = (d) => d.rows.map((r) => ({ name: r.name, get: (col) => {
  const i = d.columns.indexOf(col);
  if (i < 0) throw new Error(`Column not in the guide: ${col}`);
  return rating(r.values[i]);
} , raw: (col) => r.values[d.columns.indexOf(col)] }));

const RANGE = {
  'Structured light': ['small', 'medium'], 'Laser line triangulation': ['small', 'medium'],
  'Passive stereo': ['medium', 'large'], 'Active stereo (IR)': ['medium', 'large'], 'Time of flight': ['medium', 'large'],
  'Photometric stereo': ['small'], 'Shape from shading system': ['small'], 'Deflectometry': ['small', 'medium'],
};

const NEEDS_MOTION = ['Line scan (mono or colour)', 'TDI line scan', 'Contact image sensor (CIS)', 'High speed camera'];

export const GOALS = {
  surface: 'Surface defects', gauge: '2D gauging', form: '3D form and height', colour: 'Colour',
  material: 'Material identification', track: 'Moving parts and tracking', code: 'Codes and OCR',
};

/** Ranks vision technologies. A poor rating on something the job needs rules the technology out. */
export function chooseVision({ goal, finish, motion, size }, d) {
  const needs = [[GOALS[goal], 3]];
  if (finish === 'shiny') needs.push(['Shiny surfaces', 2]);
  if (finish === 'clear') needs.push(['Transparent items', 2]);
  if (motion === 'web') needs.push(['Continuous web', 2]);
  if (motion === 'moving' && goal !== 'track') needs.push(['Moving parts and tracking', 2]);
  return table(d).filter((t) => goal !== 'form' || !size || !RANGE[t.name] || RANGE[t.name].includes(size))
    .map((t) => {
      const parts = needs.map(([col, weight]) => ({ col, weight, ...t.get(col) }));
      return { name: t.name, parts, ruledOut: parts.some((p) => !p.score), fit: parts.reduce((s, p) => s + p.score * p.weight, 0) / parts.reduce((s, p) => s + 3 * p.weight, 0) };
    })
    .filter((t) => !t.ruledOut)
    // These build the image from movement, or exist to freeze it, so rank them lower for still parts.
    .map((t) => (motion === 'still' && NEEDS_MOTION.includes(t.name) ? { ...t, fit: t.fit - 0.25 } : t))
    .sort((a, b) => b.fit - a.fit)
    // Drop weak matches for the main job when better ones exist.
    .filter((t, _, all) => t.parts[0].score > 1 || all.every((o) => o.parts[0].score < 2));
}

const ZONES = { crack: 'Surface cracks', shape: 'Surface shape and wear', near: 'Near surface', deep: 'Deep internal' };
const CONDUCTIVE_ONLY = ['Eddy current, single probe', 'Eddy current array', 'ACFM', 'EMAT'];

export function chooseNdt({ zone, material, coating, place }, d) {
  const metal = material !== 'composite';
  return table(d).map((t) => {
    const group = t.raw('Group');
    if (zone === 'whole') {
      if (group !== 'D') return null;
      if (place === 'site' && !t.get('Portable').score) return null;
      return { name: t.name, group, parts: [], fit: t.name === 'Resonance testing' ? 0.7 : 0.5 };
    }
    if (t.name === 'Magnetic particle' && material !== 'steel') return null;
    if (CONDUCTIVE_ONLY.includes(t.name) && !metal) return null;
    if (t.name.startsWith('Penetrant') && !metal) return null;
    const main = { col: ZONES[zone], weight: 3, ...t.get(ZONES[zone]) };
    if (main.note === 'composites' && metal) main.score = 1;
    if (main.note === 'induction' && !metal) main.score = 0;
    if (group === 'D') main.score = Math.min(main.score, 1);
    const parts = [main];
    if (coating === 'stays' && zone !== 'shape') parts.push({ col: 'Through paint', weight: 2, ...t.get('Through paint') });
    if (place === 'site') parts.push({ col: 'Portable', weight: 1, ...t.get('Portable') });
    if (parts.some((p) => !p.score)) return null;
    return { name: t.name, group, parts, fit: parts.reduce((s, p) => s + p.score * p.weight, 0) / parts.reduce((s, p) => s + 3 * p.weight, 0)
      // Between equals, prefer the method made for this material.
      + (main.note === 'ferromagnetic' ? 0.001 : 0) };
  }).filter(Boolean).sort((a, b) => b.fit - a.fit);
}
