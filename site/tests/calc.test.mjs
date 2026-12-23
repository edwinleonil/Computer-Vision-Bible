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
