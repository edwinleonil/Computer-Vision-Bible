import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as c from '../src/tools/calc.js';

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * tol, `${a} is not close to ${b}`);

test('lens: field of view and focal length are inverses, and 1/f = 1/a + 1/a\'', () => {
  const fov = c.lens.fieldOfView(8.8, 25, 500);
  near(fov, 167.2);
  near(c.lens.focalLength(8.8, fov, 500), 25, 1e-9);
  const image = c.lens.magnification(25, 500) * 500;
  near(1 / 500 + 1 / image, 1 / 25, 1e-9);
});
test('guide 4.0.5: 1 mm defect, 100 mm part, 3 pixels gives 300 pixels', () => {
  assert.equal(c.pixelsNeeded(100, 1, 3), 300);
  assert.equal(c.pixelsNeeded(100, 0.1, 3), 3000);
});
test('guide 4.0.5: 0.1 mm pixel at 100 mm/s needs 1/1000 s', () => {
  near(c.maxExposureUs(100, 0.1, 1), 1000, 1e-9);
  near(c.blurPixels(100, 1000, 0.1), 1, 1e-9);
  near(c.lineRate(100, 0.1), 1000, 1e-9);
});
test('depth of field matches 2Nc(1+m)/m² close up, and reaches infinity past hyperfocal', () => {
  const f = 50, a = 300, N = 8, blur = 0.005, m = c.lens.magnification(f, a);
  near(c.depthOfField({ f, N, a, blur }).total, (2 * N * blur * (1 + m)) / m ** 2, 0.01);
  assert.equal(c.depthOfField({ f: 8, N: 8, a: 5000, blur: 0.005 }).far, Infinity);
});
test('matches the results of the desktop camera analysis tool', () => {
  const cases = JSON.parse(readFileSync(new URL('./camera-tool-cases.json', import.meta.url), 'utf8'));
  assert.equal(cases.length, 7);
  for (const t of cases) {
    const r = c.camera(t);
    near(r.dof.hyperfocal, t.H, 1e-6);
    near(r.dof.near, t.near, 1e-6);
    if (t.far === null) assert.equal(r.dof.far, Infinity); else near(r.dof.far, t.far, 1e-6);
    // These cases were recorded when the tool still used the quick field of view estimate.
    near(r.quick[0], t.fovW, 1e-6);
    near(r.quick[1], t.fovH, 1e-6);
    near(r.quick[0] / r.fov[0], t.a / (t.a - t.f), 1e-9);
  }
});
test('stereo: doubling distance quadruples the error', () => {
  const s = { Z: 1000, B: 200, fPx: 2000, dd: 0.2 };
  near(c.stereoError(s), 0.5, 1e-9);
  near(c.stereoError({ ...s, Z: 2000 }), 2, 1e-9);
});
test('guide 14.2: eddy current depth table', () => {
  near(c.skinDepth(1e3, 20), 3.6, 0.02);
  near(c.skinDepth(1e4, 7), 1.9, 0.02);
  near(c.skinDepth(1e6, 0.58), 0.66, 0.02);
  near(c.skinDepth(1e3, 4, 100), 0.8, 0.02);
});
test('guide 14.2: ultrasonic wavelengths at 5 MHz', () => {
  near(c.wavelength(5900, 5), 1.18);
  near(c.wavelength(6320, 5), 1.26);
  near(c.wavelength(3230, 5), 0.65);
});
test('CT and normal distribution', () => {
  const r = c.ct({ sod: 100, sdd: 1000, pitch: 0.2, spot: 0.01, detector: 400 });
  near(r.voxel, 0.02, 1e-9); near(r.field, 40, 1e-9); near(r.spotBlur, 0.009, 1e-9);
  near(c.normalCdf(1.96), 0.975, 1e-4); near(c.normalCdf(-1.96), 0.025, 1e-3);
});
test('guide 4.7.2: triangulation, checked against the geometry itself', () => {
  // Raise the surface by dz: the laser spot moves sideways by dz·tan(laser), seen by a camera tilted the other way.
  const seen = (cam, las) => { const r = Math.PI / 180; return Math.cos(cam * r) * Math.tan(las * r) + Math.sin(cam * r); };
  for (const [cam, las] of [[30, 0], [0, 30], [20, 25], [45, 10]]) near(c.heightResolution(1, cam, las), 1 / seen(cam, las), 1e-9);
  near(c.heightResolution(1, 30, 0), 2.0, 1e-9);
  near(c.heightResolution(1, 0, 30), 1.732, 1e-3);
});
test('guide 5.4: aperture at which the diffraction spot covers two pixels', () => {
  for (const [pixel, N] of [[2.4, 3.6], [2.74, 4.1], [3.45, 5.1], [4.5, 6.7], [5.86, 8.7], [9, 13]]) near(c.airyDiameter(N, 0), 2 * pixel, 0.04);
});
test('guide 18.2: sample sizes and proved rates', () => {
  for (const [rate, none, one] of [[0.9, 29, 46], [0.95, 59, 93], [0.99, 299, 473], [0.999, 2995, 4742]]) {
    assert.equal(c.samplesNeeded(rate, 0.95), none);
    assert.equal(c.samplesNeeded(rate, 0.95, 1), one);
  }
  near(c.provedRate(20, 0, 0.95), 0.861, 1e-3);
  assert.ok(c.provedRate(29, 0, 0.95) >= 0.9 && c.provedRate(28, 0, 0.95) < 0.9);
  assert.equal(c.provedRate(5, 5, 0.95), 0);
  near(95 / (95 + 198), 0.324, 0.01);
});
test('guide 12.2 and 14.2: uncertainty budget, thermography times, near field', () => {
  const u = Math.hypot(0.003, 0.002, 0.003, 0.003);
  near(u, 0.0056); near(2 * u, 0.011, 0.02);
  for (const [a, times] of [[0.42, [2.4, 9.5, 38]], [2.9, [0.34, 1.4, 5.5]], [12, [0.08, 0.33, 1.3]], [50, [0.02, 0.08, 0.32]]]) [1, 2, 4].forEach((z, i) => near((z * z) / a, times[i], 0.05));
  const w = c.wavelength(5900, 5);
  near(100 / (4 * w), 21, 0.02); near((Math.asin((1.22 * w) / 10) * 180) / Math.PI, 8.3, 0.01);
});
test('the marker register in 20.2 matches the guide', () => {
  const lines = readFileSync(new URL('../../Machine-Vision-Technology-Guide.md', import.meta.url), 'utf8').split(/\r?\n/);
  const count = {}; let at = '';
  for (const l of lines) {
    const m = /^#{2,4} (\d+(?:\.\d+)*)\.? /.exec(l);
    if (m) at = m[1];
    if (!at || /^(20|21)/.test(at)) continue;
    const k = (count[at] ??= [0, 0]);
    k[0] += l.split('`[CONFIRM]`').length - 1; k[1] += l.split('(2016 figure)').length - 1;
  }
  const register = {};
  for (const l of lines) { const m = /^\| \[([\d.]+)\]\([^)]*\)[^|]*\| (\d+|–) \| (\d+|–) \|/.exec(l); if (m) register[m[1]] = [+m[2] || 0, +m[3] || 0]; }
  assert.deepEqual(register, Object.fromEntries(Object.entries(count).filter(([, [a, b]]) => a + b)));
});
