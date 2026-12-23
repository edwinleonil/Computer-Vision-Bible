import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chooseNdt, chooseVision, rating, relevant, steps, GOALS } from '../src/tools/rules.js';

// Needs "npm run content" first. Checks the selector against advice written in the guide.
const { data, links } = JSON.parse(readFileSync(new URL('../src/generated/data.json', import.meta.url), 'utf8'));
const vision = (a) => chooseVision({ finish: 'matte', motion: 'still', ...a }, data.vision).map((t) => t.name);
const ndt = (a) => chooseNdt({ material: 'light', coating: 'none', place: 'lab', ...a }, data.ndt).map((t) => t.name);

test('reads ratings', () => {
  assert.deepEqual(rating('●● (inline)'), { score: 2, note: 'inline' });
  assert.equal(rating('–').score, 0);
});
test('changing an answer keeps the others that still apply', () => {
  const form = { type: 'vision', goal: 'form', finish: 'shiny', motion: 'still', size: 'small' };
  assert.deepEqual(relevant(form), form);
  assert.deepEqual(relevant({ ...form, goal: 'colour' }), { type: 'vision', goal: 'colour', finish: 'shiny', motion: 'still' });
  assert.deepEqual(relevant({ ...form, type: 'ndt' }), { type: 'ndt' });
  assert.deepEqual(relevant({ goal: 'form' }), {}, 'nothing counts before the first question');
  assert.deepEqual(relevant({ ...form, finish: 'x' }, (id, v) => v !== 'x'), { type: 'vision', goal: 'form', motion: 'still', size: 'small' });
  assert.equal(steps(relevant({ ...form, goal: 'colour' })).length, 4);
});
test('vision advice follows the guide', () => {
  assert.equal(vision({ goal: 'surface' })[0], 'Monochrome area scan');
  assert.ok(vision({ goal: 'surface', motion: 'web' }).slice(0, 2).includes('Line scan (mono or colour)'));
  assert.equal(vision({ goal: 'material' })[0], 'Hyperspectral (VNIR, SWIR)');
  // Guide 2.1: "Mono or polarised" for transparent items.
const clear = vision({ goal: 'surface', finish: 'clear' });
  assert.equal(clear[0], 'Monochrome area scan');
  assert.ok(clear.slice(0, 4).includes('Polarised camera'));
  assert.ok(!clear.slice(0, 3).some((n) => /line scan/i.test(n)), 'line scan is not a lead choice for still parts');
  assert.equal(vision({ goal: 'form', size: 'medium', motion: 'moving' })[0], 'Laser line triangulation');
  assert.ok(!vision({ goal: 'form', size: 'large' }).includes('Structured light'));
  assert.ok(!vision({ goal: 'surface', finish: 'clear' }).includes('Structured light'));
});
test('NDT advice follows the guide', () => {
  assert.ok(ndt({ zone: 'crack', coating: 'stays' }).slice(0, 3).includes('Eddy current array'));
  assert.ok(!ndt({ zone: 'crack', coating: 'stays' }).some((n) => n.startsWith('Penetrant')));
  assert.ok(!ndt({ zone: 'crack' }).includes('Magnetic particle'));
  assert.ok(ndt({ zone: 'crack', material: 'steel' }).slice(0, 2).includes('Magnetic particle'));
  assert.ok(ndt({ zone: 'near', material: 'composite' }).slice(0, 3).includes('Active thermography'));
  assert.ok(!ndt({ zone: 'near', material: 'composite' }).some((n) => /Eddy|ACFM|EMAT|Magnetic/.test(n)));
  assert.ok(ndt({ zone: 'deep' }).slice(0, 3).includes('Phased array and TFM'));
  assert.ok(!ndt({ zone: 'deep', place: 'site' }).includes('CT'));
  assert.equal(ndt({ zone: 'whole' })[0], 'Resonance testing');
});
test('every combination of answers runs', () => {
  let empty = 0;
  for (const goal of Object.keys(GOALS)) for (const finish of ['matte', 'shiny', 'clear']) for (const motion of ['still', 'moving', 'web']) for (const size of ['small', 'medium', 'large'])
    if (!vision({ goal, finish, motion, size }).length) empty++;
  for (const zone of ['crack', 'shape', 'near', 'deep', 'whole']) for (const material of ['light', 'steel', 'composite']) for (const coating of ['none', 'stays']) for (const place of ['lab', 'site'])
    assert.ok(ndt({ zone, material, coating, place }).length, `${zone} ${material} ${coating} ${place}`);
  console.log(`vision combinations with no match: ${empty} of 189`);
});
test('every technology and quiz answer links to a real guide heading', () => {
  const read = (f) => readFileSync(new URL(`../src/tools/${f}`, import.meta.url), 'utf8');
  const src = read('selector.js');
  const block = src.slice(src.indexOf('const PAGES'), src.indexOf('export const pageNames'));
  for (const d of [data.vision, data.ndt]) for (const r of d.rows) assert.ok(block.includes(`'${r.name}':`) || block.includes(` ${r.name}:`), `No page for ${r.name}`);
  const slugs = [...block.matchAll(/: '([^']+)'/g), ...src.matchAll(/link\('([^']+)'\)/g), ...src.matchAll(/', '(\d[\w-]+)'\]/g), ...read('quiz.js').matchAll(/', '(\d[\w-]+)'\],/g)].map((m) => m[1]);
  assert.ok(slugs.length > 40);
  for (const s of slugs) assert.ok(links[s], `Missing heading ${s}`);
});
