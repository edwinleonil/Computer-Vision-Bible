import * as c from './calc.js';
import { fmt, frame, length, svg, text } from './ui.js';

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const PIXEL = { id: 'pixel', label: 'Pixel size on the sensor', unit: 'µm', min: 1, max: 20, step: 0.05, value: 3.45 };
const STOPS = ['1.2', '1.4', '1.8', '2', '2.8', '4', '5.6', '8', '11', '16', '22', '32'].map((x) => [x, `F${x}`]);
const BLUR = { id: 'limit', label: 'Acceptable blur (k)', value: '2', options: [['1', '1 pixel: strict'], ['1.5', '1.5 pixels'], ['2', '2 pixels: usual'], ['2.5', '2.5 pixels'], ['3', '3 pixels: relaxed']] };

/** Oblique view of the field of view pyramid, with the near and far limits of sharpness. */
function pyramid(r, a) {
  const { near, far } = r.dof;
  const end = far === Infinity ? 2 * a - near : far;
  const s = 62 / Math.max(r.fov[0], r.fov[1]) / (end / a);
  const X = (d) => 24 + (d / end) * 205;
  const at = (d, i, j) => { const y = ((r.fov[0] * d) / a) * i * s, z = ((r.fov[1] * d) / a) * j * s; return [X(d) + y * 0.55, 92 - z - y * 0.45].map((n) => n.toFixed(1)).join(' '); };
  const plane = (d, cls) => `<path d="M${at(d, -1, -1)}L${at(d, 1, -1)}L${at(d, 1, 1)}L${at(d, -1, 1)}Z" class="${cls}"/>`;
  const rays = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => `<path d="M24 92L${at(end, i, j)}" class="ray"/>`).join('');
  return svg(300, 200, 'Field of view pyramid with near, focus and far planes', `${plane(end, 'planeFar')}${rays}${plane(a, 'planeFocus')}${plane(near, 'planeNear')}<rect x="8" y="84" width="16" height="16" rx="2" class="partfill"/>
    <rect x="4" y="186" width="9" height="9" class="planeNear"/>${text(17, 194, `near ${length(near)}`)}<rect x="104" y="186" width="9" height="9" class="planeFocus"/>${text(117, 194, `focus ${length(a)}`)}<rect x="204" y="186" width="9" height="9" class="planeFar"/>${text(217, 194, `far ${far === Infinity ? '∞' : length(far)}`)}`);
}

export const calculators = {
  samples: (el) => frame(el, {
    title: 'How many parts prove it?',
    fields: [
      { id: 'solve', label: 'Calculate', value: 'n', options: [['n', 'Parts needed, from a target'], ['rate', 'What a finished trial has proved']] },
      { id: 'rate', label: 'Detection rate to prove', unit: '%', when: (v) => v.solve === 'n', min: 50, max: 99.99, step: 0.1, value: 95 },
      { id: 'n', label: 'Different bad parts tested', when: (v) => v.solve === 'rate', min: 1, max: 100000, log: true, value: 20 },
      { id: 'missed', label: 'Bad parts missed', min: 0, max: 50, step: 1, value: 0 },
      { id: 'conf', label: 'Confidence', value: '0.95', options: [['0.9', '90%'], ['0.95', '95%: usual'], ['0.99', '99%']] },
    ],
    formula: 'chance of this few misses, if the real rate were lower ≤ 1 − confidence     none missed: n = ln(1 − confidence) ÷ ln(rate)',
    note: 'Exact binomial method. Parts must be independent and typical: ten images of one defect count as one. For false rejects, enter good parts and wrong rejects instead.',
  }, (v) => {
    const missed = Math.round(v.missed), conf = +v.conf, sure = `${fmt(conf * 100)}% confidence`;
    if (v.solve === 'n') {
      const need = c.samplesNeeded(v.rate / 100, conf, missed);
      return {
        results: [['Different bad parts needed', need.toLocaleString('en-GB'), true], ['If one more is missed', c.samplesNeeded(v.rate / 100, conf, missed + 1).toLocaleString('en-GB')]],
        ok: [`${need.toLocaleString('en-GB')} bad parts with ${missed || 'none'} missed proves ${fmt(v.rate, 4)}% detection with ${sure}.`],
        warn: [need > 1000 && 'Few projects can collect this many real defects. Consider a lower claim for the camera plus a second, independent check.'],
      };
    }
    const n = Math.round(v.n);
    if (missed > n) return { warn: ['More parts missed than tested. Check the numbers.'] };
    return {
      results: [['Proved detection rate', `at least ${fmt(c.provedRate(n, missed, conf) * 100)}%`, true], ['Rate seen in the trial', `${fmt(((n - missed) / n) * 100)}%`]],
      warn: [n < 29 && 'A small trial. Even with no misses, fewer than 29 parts cannot prove 90% detection with 95% confidence.'],
    };
  }),

  camera: (el) => frame(el, {
    title: 'Camera and lens analysis',
    fields: [
      PIXEL,
      { id: 'w', label: 'Sensor width', unit: 'pixels', min: 100, max: 20000, log: true, value: 2464 },
      { id: 'h', label: 'Sensor height', unit: 'pixels', min: 100, max: 20000, log: true, value: 2056 },
      { id: 'a', label: 'Working distance', unit: 'mm', min: 10, max: 10000, log: true, value: 500 },
      { id: 'f', label: 'Focal length', unit: 'mm', min: 2, max: 300, log: true, value: 25 },
      { id: 'N', label: 'Aperture', value: '8', options: STOPS },
      BLUR,
      { id: 'type', label: 'Sensor type', value: 'mono', options: [['mono', 'Monochrome'], ['bayer', 'Bayer colour']] },
    ],
    formula: 'FOV = sensor × (WD − f) ÷ f     H = f² ÷ (N c) + f     c = k × pixel size\nnear = WD (H − f) ÷ (H + WD − 2f)     far = WD (H − f) ÷ (H − WD)',
    note: 'Thin lens model, with working distance measured from the lens. Many tools use FOV ≈ sensor × WD ÷ f, which reads too wide at short distances.',
  }, (v) => {
    if (v.a <= v.f * 1.05) return { warn: ['The working distance must be longer than the focal length, or no image forms. Move back or choose a shorter lens.'], svg: ' ' };
    const r = c.camera({ ...v, N: +v.N, k: +v.limit });
    const bayer = v.type === 'bayer' ? 2 : 1;
    const over = (r.quick[0] / r.fov[0] - 1) * 100;
    const airy = c.airyDiameter(+v.N, r.magnification);
    const size = (p) => `${fmt(p[0])} × ${fmt(p[1])} mm`;
    return {
      results: [['Field of view', size(r.fov), true], ['Depth of field', length(r.dof.total), true],
        ['Sharp from', length(r.dof.near)], ['Sharp to', r.dof.far === Infinity ? 'infinity' : length(r.dof.far)], ['Hyperfocal distance', length(r.dof.hyperfocal)],
        [bayer === 2 ? 'Resolution per colour channel' : 'Resolution on the part', `${length(r.perPixel * bayer)} per pixel`], ['Pixels per mm', fmt(1 / (r.perPixel * bayer))], [bayer === 2 ? 'Pixels per mm², each of red and blue' : 'Pixels per mm²', fmt(r.density / bayer ** 2)],
        ['Sensor size', size(r.sensor)], ['Resolution', `${fmt(r.megapixels)} MP`], ['Magnification', `${fmt(r.magnification)}×`], ['Angle of view', `${fmt(r.angle[0])}° × ${fmt(r.angle[1])}°`],
        ['Quick estimate of field of view', `${size(r.quick)} (+${fmt(over, 2)}%)`]],
      warn: [over > 10 && 'At this short distance the quick estimate is more than 10% too wide. Use the full result.', airy > 2 * v.pixel && 'Diffraction covers more than two pixels, so the image is softening. Open the aperture or use larger pixels.', r.angle[0] > 60 && 'Wide angle: expect distortion and darker corners.'],
      svg: pyramid(r, v.a),
    };
  }),

  resolution: (el) => frame(el, {
    title: 'Pixels on the smallest feature',
    fields: [
      { id: 'fov', label: 'Field of view, one axis', unit: 'mm', min: 1, max: 5000, log: true, value: 100 },
      { id: 'pixels', label: 'Camera pixels, same axis', min: 100, max: 20000, log: true, value: 2448 },
      { id: 'feature', label: 'Smallest feature', unit: 'mm', min: 0.001, max: 50, log: true, value: 0.2 },
      { id: 'need', label: 'Goal', value: '3', options: [['3', 'Detect a defect (3 pixels)'], ['4', 'Find an edge (4 pixels)'], ['10', 'More margin (10 pixels)']] },
      { id: 'sensor', label: 'Sensor type', value: 'mono', options: [['mono', 'Monochrome'], ['bayer', 'Bayer colour (double the pixels)']] },
    ],
    formula: 'pixels needed = (field of view ÷ smallest feature) × pixels per feature',
  }, (v) => {
    const px = c.pixelOnObject(v.fov, v.pixels);
    const on = v.feature / px;
    const target = +v.need * (v.sensor === 'bayer' ? 2 : 1);
    const need = c.pixelsNeeded(v.fov, v.feature, target);
    const cells = 14, s = 14, r = (clamp(on, 0.3, 13) * s) / 2, mid = (cells * s) / 2;
    let grid = '';
    for (let i = 0; i <= cells; i++) grid += `<path d="M${i * s} 0V${cells * s}M0 ${i * s}H${cells * s}" class="grid"/>`;
    return {
      results: [['Pixels on the feature', fmt(on), true], ['Pixel size on the part', length(px)], ['Pixels needed on this axis', need.toLocaleString('en-GB')]],
      ok: [v.pixels >= need && 'This camera has enough pixels for the goal.'],
      warn: [v.pixels < need && `Not enough pixels: you need ${target} on the feature. Reduce the field of view or use more pixels.`],
      svg: svg(cells * s, cells * s, `Feature covering ${fmt(on)} pixels on a pixel grid`, `${grid}<circle cx="${mid}" cy="${mid}" r="${r}" class="flaw"/>`) + (on > 13 ? '<small>Feature is larger than this picture.</small>' : ''),
    };
  }),

  lens: (el) => frame(el, {
    title: 'Field of view and focal length',
    fields: [
      { id: 'solve', label: 'Calculate', value: 'fov', options: [['fov', 'Field of view, from a lens'], ['f', 'Focal length, from a field of view']] },
      { id: 'sensor', label: 'Sensor size, one axis', unit: 'mm', min: 1, max: 60, step: 0.1, value: 8.8 },
      { id: 'a', label: 'Working distance', unit: 'mm', min: 20, max: 10000, log: true, value: 500 },
      { id: 'f', label: 'Focal length', when: (v) => v.solve === 'fov', unit: 'mm', min: 2, max: 300, log: true, value: 25 },
      { id: 'fov', label: 'Field of view you need', when: (v) => v.solve === 'f', unit: 'mm', min: 1, max: 10000, log: true, value: 150 },
    ],
    formula: 'FOV = sensor × (a − f) ÷ f     f = a × sensor ÷ (FOV + sensor)',
    note: 'Thin lens estimate, with distance measured from the lens itself. Check real lenses with the maker’s data.',
  }, (v) => {
    const f = v.solve === 'fov' ? v.f : c.lens.focalLength(v.sensor, v.fov, v.a);
    if (v.a <= f * 1.05) return { warn: ['The working distance must be longer than the focal length, or no image forms. Move back or choose a shorter lens.'], svg: ' ' };
    const fov = c.lens.fieldOfView(v.sensor, f, v.a);
    const m = c.lens.magnification(f, v.a);
    const angle = (2 * Math.atan(fov / 2 / v.a) * 180) / Math.PI;
    const H = clamp(Math.tan((angle * Math.PI) / 360) * 190, 5, 80);
    const S = clamp(H * 0.4, 4, 26);
    return {
      results: [v.solve === 'fov' ? ['Field of view', length(fov), true] : ['Focal length', length(f), true], ['Magnification', `${fmt(m)}×`], ['Angle of view', `${fmt(angle)}°`]],
      warn: [angle > 60 && 'Wide angle: expect distortion and darker corners. Avoid for measurement.', m > 0.5 && 'High magnification: a macro or telecentric lens is usually a better choice.'],
      svg: svg(300, 190, 'Field of view cone through the lens to the sensor', `
        <path d="M20 ${90 - H}L210 90L270 ${90 + S}M20 ${90 + H}L210 90L270 ${90 - S}" class="ray"/>
        <path d="M20 ${90 - H}V${90 + H}" class="part"/><path d="M270 ${90 - S}V${90 + S}" class="view"/>
        <ellipse cx="210" cy="90" rx="7" ry="34" class="glass"/>
        ${text(14, 186, `FOV ${length(fov)}`)}${text(115, 186, `distance ${length(v.a)}`)}${text(236, 186, 'sensor')}`),
    };
  }),

  dof: (el) => frame(el, {
    title: 'Depth of field',
    fields: [
      { id: 'f', label: 'Focal length', unit: 'mm', min: 2, max: 300, log: true, value: 25 },
      { id: 'N', label: 'Aperture', value: '4', options: STOPS },
      { id: 'a', label: 'Working distance', unit: 'mm', min: 20, max: 10000, log: true, value: 500 },
      PIXEL,
      BLUR,
    ],
    formula: 'near, far = a f² ÷ (f² ± N c (a − f)), where c = acceptable blur × pixel size',
    note: 'Geometric estimate for a standard lens. Not valid for telecentric lenses.',
  }, (v) => {
    if (v.a <= v.f * 1.05) return { warn: ['The working distance must be longer than the focal length.'], svg: ' ' };
    const N = +v.N;
    const { near, far, total, hyperfocal } = c.depthOfField({ f: v.f, N, a: v.a, blur: (+v.limit * v.pixel) / 1000 });
    const airy = c.airyDiameter(N, c.lens.magnification(v.f, v.a));
    const infinite = far === Infinity;
    const span = Math.max(v.a - near, infinite ? 0 : far - v.a) * 1.35;
    const x = (d) => 150 + ((d - v.a) / span) * 130;
    const x2 = infinite ? 296 : x(far);
    const spread = clamp((v.f / N) * 2.2, 5, 60);
    return {
      results: [['Depth of field', length(total), true], ['Sharp from', length(near)], ['Sharp to', infinite ? 'infinity' : length(far)], ['Hyperfocal distance', length(hyperfocal)], ['Diffraction spot', `${fmt(airy)} µm (${fmt(airy / v.pixel)} pixels)`]],
      warn: [airy > 2 * v.pixel && 'Diffraction now covers more than two pixels, so the image is softening. Open the aperture or use larger pixels.'],
      svg: svg(300, 170, `Sharp zone from ${length(near)} to ${infinite ? 'infinity' : length(far)}`, `
        <rect x="${x(near)}" y="20" width="${x2 - x(near)}" height="110" class="good"/>
        <path d="M0 ${75 - spread}L150 75L300 ${75 - spread}V${75 + spread}L150 75L0 ${75 + spread}Z" class="cone"/>
        <path d="M150 14V136" class="dash"/>
        ${text(150, 10, 'best focus', 'text-anchor="middle"')}
        ${text(clamp(x(near), 34, 120), 150, length(near), 'text-anchor="middle"')}${text(clamp(x2, 180, 266), 150, infinite ? '∞' : length(far), 'text-anchor="middle"')}
        ${text(2, 166, '← towards the lens')}`),
    };
  }),

  blur: (el) => frame(el, {
    title: 'Motion blur and exposure time',
    fields: [
      { id: 'speed', label: 'Part speed', unit: 'mm/s', min: 1, max: 20000, log: true, value: 500 },
      { id: 'exposure', label: 'Exposure or strobe time', unit: 'µs', min: 1, max: 50000, log: true, value: 1000 },
      { id: 'pixel', label: 'Pixel size on the part', unit: 'mm', min: 0.001, max: 5, log: true, value: 0.1 },
      { id: 'limit', label: 'Acceptable blur', unit: 'pixels', min: 0.1, max: 3, step: 0.1, value: 1 },
    ],
    formula: 'blur = speed × exposure ÷ pixel size on the part',
  }, (v) => {
    const b = c.blurPixels(v.speed, v.exposure, v.pixel);
    const max = c.maxExposureUs(v.speed, v.pixel, v.limit);
    const s = 12, w = 24, hgt = 9, shown = Math.min(b, 17);
    let grid = '';
    for (let i = 0; i <= w; i++) grid += `<path d="M${i * s} 0V${hgt * s}" class="grid"/>`;
    for (let i = 0; i <= hgt; i++) grid += `<path d="M0 ${i * s}H${w * s}" class="grid"/>`;
    const steps = 20;
    let dots = '';
    for (let i = 0; i <= steps; i++) dots += `<circle cx="${36 + (shown * s * i) / steps}" cy="${(hgt * s) / 2}" r="24" fill="var(--mv-ink)" opacity="${shown < 0.05 ? 0.2 : 0.09}"/>`;
    return {
      results: [['Blur', `${fmt(b)} ${fmt(b) === '1' ? 'pixel' : 'pixels'}`, true], ['Longest exposure allowed', `${fmt(max)} µs`], ['Movement during exposure', length(b * v.pixel)]],
      ok: [b <= v.limit * (1 + 1e-9) && 'Blur is within your limit.'],
      warn: [b > v.limit * (1 + 1e-9) && `Too much blur. Expose for ${fmt(max)} µs or less, or strobe the light.`],
      svg: svg(w * s, hgt * s, `A dot smeared by ${fmt(b)} pixels`, dots + grid) + (b > 17 ? '<small>The real smear is longer than this picture.</small>' : ''),
    };
  }),

  linescan: (el) => frame(el, {
    title: 'Line rate for a moving web',
    fields: [
      { id: 'speed', label: 'Web speed', unit: 'm/min', min: 0.1, max: 3000, log: true, value: 60 },
      { id: 'width', label: 'Web width in view', unit: 'mm', min: 1, max: 5000, log: true, value: 800 },
      { id: 'pixels', label: 'Pixels in the line', value: '8192', options: ['2048', '4096', '8192', '16384'].map((x) => [x, `${x} (${x / 1024}K)`]) },
    ],
    formula: 'line rate = speed ÷ pixel size on the part',
    note: 'For square pixels. Take the trigger from an encoder so the rate follows the real speed.',
  }, (v) => {
    const px = c.pixelOnObject(v.width, +v.pixels);
    const rate = c.lineRate((v.speed * 1000) / 60, px);
    return {
      results: [['Line rate needed', rate >= 1000 ? `${fmt(rate / 1000)} kHz` : `${fmt(rate)} Hz`, true], ['Pixel size on the part', length(px)], ['Longest exposure per line', `${fmt(1e6 / rate)} µs`], ['8 bit mono data rate', `${fmt((rate * +v.pixels) / 1e6)} MB/s`]],
      warn: [1e6 / rate < 15 && 'Very short exposure per line. Plan for intense line light or a TDI camera.'],
    };
  }),

  stereo: (el) => frame(el, {
    title: 'Stereo depth error',
    fields: [
      { id: 'Z', label: 'Distance', unit: 'mm', min: 100, max: 10000, log: true, value: 1000 },
      { id: 'B', label: 'Baseline between cameras', unit: 'mm', min: 10, max: 2000, log: true, value: 200 },
      { id: 'f', label: 'Focal length', unit: 'mm', min: 2, max: 100, log: true, value: 8 },
      PIXEL,
      { id: 'dd', label: 'Matching error', unit: 'pixels', min: 0.02, max: 2, log: true, value: 0.2 },
    ],
    formula: 'ΔZ ≈ Z² ÷ (f × B) × Δd, with f in pixels',
  }, (v) => {
    const s = { ...v, fPx: v.f / (v.pixel / 1000) };
    const err = c.stereoError(s);
    const zMax = v.Z * 2, top = c.stereoError({ ...s, Z: zMax });
    const X = (z) => 62 + (z / zMax) * 226, Y = (e) => 140 - (e / top) * 120;
    let d = '';
    for (let i = 0; i <= 40; i++) d += `${i ? 'L' : 'M'}${X((zMax * i) / 40).toFixed(1)} ${Y(c.stereoError({ ...s, Z: (zMax * i) / 40 })).toFixed(1)}`;
    return {
      results: [['Depth error', `± ${length(err)}`, true], ['At twice the distance', `± ${length(top)}`], ['Disparity', `${fmt(c.disparity(s))} pixels`]],
      warn: [v.B / v.Z > 0.7 && 'Wide baseline for this distance: the two views may differ too much to match.', v.B / v.Z < 0.05 && 'Narrow baseline for this distance: depth error grows quickly.'],
      svg: svg(300, 172, 'Depth error against distance', `<path d="M62 14V140H290" class="axis"/><path d="${d}" class="line"/><path d="M${X(v.Z)} 140V${Y(err)}H62" class="dash"/><circle cx="${X(v.Z)}" cy="${Y(err)}" r="5" class="dot"/>
        ${text(58, 24, length(top), 'text-anchor="end"')}${text(58, Y(err) + 4, length(err), 'text-anchor="end"')}${text(X(v.Z), 154, length(v.Z), 'text-anchor="middle"')}${text(290, 154, length(zMax), 'text-anchor="end"')}${text(168, 170, 'distance', 'text-anchor="middle"')}`),
    };
  }),

  eddy: (el) => {
    const M = { al: ['Aluminium alloy (20 MS/m)', 20, 1], mg: ['Magnesium alloy (7 MS/m)', 7, 1], ti: ['Titanium alloy (0.58 MS/m)', 0.58, 1], fe: ['Ferromagnetic steel (4 MS/m, µr 100)', 4, 100] };
    frame(el, {
      title: 'Eddy current depth',
      fields: [
        { id: 'mat', label: 'Material', value: 'al', options: Object.entries(M).map(([k, m]) => [k, m[0]]) },
        { id: 'freq', label: 'Frequency', unit: 'kHz', min: 0.1, max: 5000, log: true, value: 100 },
        { id: 'depth', label: 'Depth of the flaw', unit: 'mm', min: 0.01, max: 50, log: true, value: 0.3 },
      ],
      formula: 'δ = 1 ÷ √(π f μ σ)',
      note: 'Typical properties, large flat coil. Prove real reach on a reference block.',
    }, (v) => {
      const [, sigma, mu] = M[v.mat];
      const d = c.skinDepth(v.freq * 1000, sigma, mu);
      const left = Math.exp(-v.depth / d);
      const zMax = Math.max(3.5 * d, v.depth * 1.15);
      const X = (z) => 34 + (z / zMax) * 250, Y = (j) => 134 - j * 116;
      let p = '';
      for (let i = 0; i <= 50; i++) p += `${i ? 'L' : 'M'}${X((zMax * i) / 50).toFixed(1)} ${Y(Math.exp((-zMax * i) / 50 / d)).toFixed(1)}`;
      const hit = d * Math.log(1 / 0.37);
      return {
        results: [['Standard depth δ', length(d), true], ['Current left at the flaw', left < 0.001 ? 'under 0.1%' : `${fmt(left * 100)}%`], ['Frequency where δ equals the flaw depth', `${fmt((v.freq * d * d) / (v.depth * v.depth))} kHz`]],
        ok: [v.depth <= hit * 1.01 && 'The flaw is within one standard depth.'],
        warn: [v.depth > 3 * d && 'The flaw is beyond three standard depths: too little current reaches it. Lower the frequency or use another method.', v.depth > hit * 1.01 && v.depth <= 3 * d && 'The flaw is deeper than one standard depth, so the signal is weaker. A lower frequency would help.'],
        svg: svg(300, 168, 'Eddy current strength against depth', `<path d="M34 14V134H290" class="axis"/><path d="${p}" class="line"/><path d="M${X(d)} 134V${Y(1 / Math.E)}H34" class="dash"/><path d="M${X(v.depth)} 134V18" class="flawline"/>
          ${text(30, 22, '100%', 'text-anchor="end"')}${text(30, Y(1 / Math.E) + 4, '37%', 'text-anchor="end"')}${text(X(d) + 4, Y(1 / Math.E) - 4, 'δ')}${text(clamp(X(v.depth), 50, 262), 12, 'flaw', 'text-anchor="middle"')}${text(290, 148, length(zMax), 'text-anchor="end"')}${text(160, 164, 'depth below the surface', 'text-anchor="middle"')}`),
      };
    });
  },

  ultrasound: (el) => {
    const V = { fel: ['Steel, longitudinal (5,900 m/s)', 5900], fes: ['Steel, shear (3,230 m/s)', 3230], all: ['Aluminium, longitudinal (6,320 m/s)', 6320], als: ['Aluminium, shear (3,130 m/s)', 3130] };
    frame(el, {
      title: 'Ultrasonic wavelength and smallest flaw',
      fields: [
        { id: 'mat', label: 'Material and wave', value: 'fel', options: Object.entries(V).map(([k, m]) => [k, m[0]]) },
        { id: 'freq', label: 'Frequency', unit: 'MHz', min: 0.5, max: 25, log: true, value: 5 },
      ],
      formula: 'wavelength = velocity ÷ frequency',
      note: 'Half a wavelength is a rule of thumb, not a guarantee of detection.',
    }, (v) => {
      const w = c.wavelength(V[v.mat][1], v.freq);
      return { results: [['Smallest flaw, rule of thumb', length(w / 2), true], ['Wavelength', length(w)]], warn: [v.freq > 10 && 'High frequency fades quickly in coarse-grained metal and composites.'] };
    });
  },

  ct: (el) => frame(el, {
    title: 'CT voxel size',
    fields: [
      { id: 'part', label: 'Part diameter', unit: 'mm', min: 1, max: 600, log: true, value: 50 },
      { id: 'sod', label: 'Source to part centre', unit: 'mm', min: 5, max: 2000, log: true, value: 200 },
      { id: 'sdd', label: 'Source to detector', unit: 'mm', min: 200, max: 3000, log: true, value: 1000 },
      { id: 'pitch', label: 'Detector pixel', unit: 'µm', min: 20, max: 500, step: 1, value: 200 },
      { id: 'detector', label: 'Detector width', unit: 'mm', min: 50, max: 1000, step: 10, value: 400 },
      { id: 'spot', label: 'Focal spot', unit: 'µm', min: 0.5, max: 1000, log: true, value: 10 },
    ],
    formula: 'magnification = B ÷ A     voxel ≈ detector pixel ÷ magnification',
  }, (v) => {
    if (v.sod + v.part / 2 >= v.sdd || v.sod <= v.part / 2) return { warn: ['The part would touch the source or the detector. Change the distances.'], svg: ' ' };
    const r = c.ct({ sod: v.sod, sdd: v.sdd, pitch: v.pitch / 1000, spot: v.spot / 1000, detector: v.detector });
    // The beam edge must clear the round part, so compare the angle that each one takes up.
    const fits = Math.asin(v.part / 2 / v.sod) <= Math.atan(v.detector / 2 / v.sdd);
    const k = 250 / v.sdd, D = Math.min(v.detector * k, 130) / 2, x = 20 + v.sod * k;
    return {
      results: [['Voxel size', length(r.voxel), true], ['Magnification', `${fmt(r.M)}×`], ['Smallest feature, 3 voxels', length(3 * r.voxel)], ['Blur from the focal spot', length(r.spotBlur)]],
      ok: [fits && 'The whole part stays inside the beam.'],
      warn: [!fits && 'The part is wider than the beam, so the scan is cut off. Move it away from the source.', r.spotBlur > r.voxel && 'The focal spot blurs more than one voxel, so it limits the real resolution.'],
      svg: svg(300, 160, 'Cone beam from source through part to detector', `<path d="M20 75L270 ${75 - D}V${75 + D}Z" class="cone"/><circle cx="20" cy="75" r="5" class="source"/><circle cx="${x}" cy="75" r="${Math.max(2, (v.part * k) / 2)}" class="${fits ? 'partfill' : 'flaw'}"/><path d="M273 ${75 - D}V${75 + D}" class="sensor"/>
        ${text(6, 156, 'source')}${text(clamp(x, 80, 210), 156, 'part', 'text-anchor="middle"')}${text(296, 156, 'detector', 'text-anchor="end"')}`),
    };
  }),
};
