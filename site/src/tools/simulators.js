import { normalCdf } from './calc.js';
import { fmt, frame, h, svg, text } from './ui.js';

/** Repeatable random numbers, so the same settings always give the same picture. */
const random = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; };

const canvas = (w, hgt, label) => h('canvas', { width: w, height: hgt, role: 'img', 'aria-label': label });
function paint(cv, value) {
  const ctx = cv.getContext('2d');
  const img = ctx.createImageData(cv.width, cv.height);
  for (let i = 0; i < cv.width * cv.height; i++) {
    const p = value(i);
    const [r, g, b] = Array.isArray(p) ? p : [p, p, p];
    img.data.set([r, g, b, 255], i * 4);
  }
  ctx.putImageData(img, 0, 0);
}
const pair = (a, la, b, lb) => h('div', { class: 'mv-images' }, h('figure', {}, a, h('figcaption', {}, la)), h('figure', {}, b, h('figcaption', {}, lb)));

/** Connected groups of 1s, using 8 neighbours. */
export function blobs(mask, W, H) {
  const seen = new Uint8Array(mask.length), found = [];
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s] || seen[s]) continue;
    const stack = [s], cells = [];
    seen[s] = 1;
    while (stack.length) {
      const i = stack.pop(), x = i % W, y = (i / W) | 0;
      cells.push(i);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = x + dx, Y = y + dy, j = Y * W + X;
        if (X >= 0 && Y >= 0 && X < W && Y < H && mask[j] && !seen[j]) { seen[j] = 1; stack.push(j); }
      }
    }
    found.push(cells);
  }
  return found;
}

const DEFECTS = [[24, 22, 9, 4, 0.5], [70, 34, 5, 5, 0], [42, 62, 12, 2.4, -0.3]];

const gauss = (z) => Math.exp((-z * z) / 2);

export const simulators = {
  threshold: (el) => {
    const W = 96, H = 80;
    const truth = Array.from({ length: W * H }, (_, i) => DEFECTS.findIndex(([cx, cy, a, b, t]) => {
      const x = (i % W) - cx, y = ((i / W) | 0) - cy;
      return ((x * Math.cos(t) + y * Math.sin(t)) / a) ** 2 + ((-x * Math.sin(t) + y * Math.cos(t)) / b) ** 2 <= 1;
    }));
    const raw = canvas(W, H, 'Simulated camera image with three dark defects'), out = canvas(W, H, 'Detection result');
    frame(el, {
      title: 'Find three defects with a threshold',
      intro: 'There are three dark defects. Try to find them all with no false alarms. In uneven light no single threshold works. Switch on flat field correction, then try again.',
      fields: [
        { id: 'level', label: 'Threshold: darker than', min: 20, max: 220, step: 1, value: 95 },
        { id: 'size', label: 'Ignore blobs smaller than', unit: 'pixels', min: 1, max: 60, step: 1, value: 1 },
        { id: 'noise', label: 'Image noise', min: 0, max: 40, step: 1, value: 14 },
        { id: 'flat', label: 'Lighting', value: 'no', options: [['no', 'Uneven light'], ['yes', 'Uneven light, flat field corrected']] },
      ],
      note: 'Simulated image.',
    }, (v, pic) => {
      const rnd = random(7);
      const image = truth.map((t, i) => {
        const x = i % W, y = (i / W) | 0;
        const shade = 1.1 - 0.75 * (x / W) - 0.1 * (y / H);
        const g = Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
        const value = 185 * (t >= 0 ? 0.6 : 1) * shade + g * v.noise;
        return Math.max(0, Math.min(255, v.flat === 'yes' ? value / shade : value));
      });
      const all = blobs(Uint8Array.from(image, (p) => p < v.level), W, H).filter((b) => b.length >= v.size);
      const label = new Uint8Array(W * H), hit = new Set();
      let false_ = 0;
      for (const b of all) {
        const inside = b.filter((i) => truth[i] >= 0);
        // A blob counts as a find only if most of it really is defect.
        const real = inside.length >= b.length / 2;
        if (real) inside.forEach((i) => hit.add(truth[i])); else false_++;
        b.forEach((i) => { label[i] = real ? 1 : 2; });
      }
      paint(raw, (i) => image[i]);
      paint(out, (i) => [[30, 34, 40], [63, 142, 232], [224, 123, 0]][label[i]]);
      if (!raw.isConnected) pic.replaceChildren(pair(raw, 'Camera image', out, 'Blue: defect. Orange: false alarm'));
      return {
        results: [['Defects found', `${hit.size} of 3`, true], ['False alarms', String(false_), true]],
        ok: [hit.size === 3 && !false_ && 'All three found with no false alarms.'],
        warn: [hit.size < 3 && 'Defects are being missed.', false_ > 0 && 'Good areas are being flagged.'],
      };
    });
  },

  lighting: (el) => {
    const W = 120, H = 90;
    const heights = new Float32Array(W * H), scratch = new Uint8Array(W * H), albedo = new Float32Array(W * H).fill(0.75);
    const rnd = random(3);
    for (let i = 0; i < W * H; i++) {
      const x = i % W, y = (i / W) | 0;
      const d = (x - 18) * 0.5 - (y - 18) * 0.866, along = (x - 18) * 0.866 + (y - 18) * 0.5;
      if (along > 0 && along < 62) { heights[i] -= 1.5 * Math.exp(-(d * d) / 1.6); if (Math.abs(d) < 1.6) scratch[i] = 1; }
      const r2 = ((x - 88) ** 2 + (y - 64) ** 2) / 100;
      heights[i] -= 3 * Math.exp(-r2);
      heights[i] += (rnd() - 0.5) * 0.04;
      if (x > 14 && x < 44 && y > 62 && y < 76 && (x - 14) % 8 < 5) albedo[i] = 0.25;
    }
    const cv = canvas(W, H, 'Simulated surface with a scratch, a dent and printed bars');
    frame(el, {
      title: 'Move the light',
      intro: 'The part has a scratch (top left to right), a shallow dent (lower right) and printed bars (lower left). Which angle shows each one best?',
      fields: [
        { id: 'source', label: 'Light source', value: 'ring', options: [['ring', 'Ring light, all round the part'], ['spot', 'Single light, one direction']] },
        { id: 'el', label: 'Light angle above the surface', unit: '°', min: 5, max: 90, step: 1, value: 90 },
        { id: 'az', label: 'Light direction', when: (v) => v.source === 'spot', unit: '°', min: 0, max: 360, step: 5, value: 120 },
        { id: 'gloss', label: 'Surface finish', value: 'shiny', options: [['matte', 'Matte'], ['satin', 'Satin'], ['shiny', 'Shiny']] },
      ],
      note: 'Simplified shading model with the camera directly above and automatic exposure. It shows the principle, not a real part.',
    }, (v, pic) => {
      const e = (v.el * Math.PI) / 180;
      const lamps = (v.source === 'ring' ? Array.from({ length: 24 }, (_, i) => i * 15) : [v.az]).map((deg) => {
        const a = (deg * Math.PI) / 180;
        const L = [Math.cos(e) * Math.cos(a), -Math.cos(e) * Math.sin(a), Math.sin(e)];
        return { L, hv: [L[0], L[1], L[2] + 1], hl: Math.hypot(L[0], L[1], L[2] + 1) };
      });
      const [kd, ks, n] = { matte: [220, 0, 1], satin: [130, 110, 25], shiny: [35, 215, 90] }[v.gloss];
      const at = (x, y) => heights[Math.min(H - 1, Math.max(0, y)) * W + Math.min(W - 1, Math.max(0, x))];
      const image = new Float32Array(W * H);
      for (let i = 0; i < W * H; i++) {
        const x = i % W, y = (i / W) | 0;
        const nx = (at(x - 1, y) - at(x + 1, y)) / 2, ny = (at(x, y - 1) - at(x, y + 1)) / 2, l = Math.hypot(nx, ny, 1);
        for (const { L, hv, hl } of lamps) {
          const diffuse = Math.max(0, (nx * L[0] + ny * L[1] + L[2]) / l);
          const spec = Math.max(0, (nx * hv[0] + ny * hv[1] + hv[2]) / l / hl) ** n;
          image[i] += (kd * albedo[i] * diffuse + ks * (0.4 + 0.6 * albedo[i]) * (diffuse > 0 ? spec : 0)) / lamps.length;
        }
      }
      // Automatic exposure: bring the brightest 1% close to white, within a sensible limit.
      const bright = [...image].sort((x, y) => x - y)[Math.floor(image.length * 0.99)];
      const gain = Math.min(12, 225 / Math.max(bright, 1));
      for (let i = 0; i < image.length; i++) image[i] = Math.min(255, image[i] * gain + 6);
      paint(cv, (i) => image[i]);
      if (!cv.isConnected) pic.replaceChildren(h('div', { class: 'mv-images' }, h('figure', {}, cv, h('figcaption', {}, 'What the camera sees'))));
      let s = 0, sn = 0, b = 0, bn = 0;
      for (let y = 8; y < 56; y++) for (let x = 8; x < 76; x++) { const i = y * W + x; if (scratch[i]) { s += image[i]; sn++; } else { b += image[i]; bn++; } }
      const diff = s / sn - b / bn;
      return {
        results: [['Scratch contrast', `${fmt(Math.abs(diff), 2)} grey levels`, true], ['Scratch appears', Math.abs(diff) < 6 ? 'almost invisible' : diff > 0 ? 'bright on dark' : 'dark on bright'], ['This is', v.el >= 75 ? 'bright field' : v.el <= 35 ? 'dark field' : 'in between']],
      };
    });
  },

  decision: (el) => frame(el, {
    title: 'Set the reject threshold',
    fields: [
      { id: 't', label: 'Threshold score', min: 0, max: 100, step: 1, value: 52 },
      { id: 'sep', label: 'Separation: better lighting and data', min: 5, max: 60, step: 1, value: 30 },
      { id: 'rate', label: 'Bad parts made', unit: '%', min: 0.01, max: 20, log: true, value: 1 },
    ],
    note: 'Simulated bell curves. Real scores rarely follow them exactly, so measure with your own parts.',
  }, (v) => {
    const sd = 9, good = 35, bad = good + v.sep;
    const escape = normalCdf((v.t - bad) / sd), reject = 1 - normalCdf((v.t - good) / sd);
    const N = 10000, B = (N * v.rate) / 100, G = N - B;
    const X = (s) => 10 + s * 2.8, Y = (g) => 130 - g * 105;
    const curve = (m, from, to) => { let p = ''; for (let i = 0; i <= 60; i++) { const s = from + ((to - from) * i) / 60; p += `${i ? 'L' : 'M'}${X(s).toFixed(1)} ${Y(gauss((s - m) / sd)).toFixed(1)}`; } return p; };
    const area = (m, a, b) => `${curve(m, a, b)}L${X(b)} 130L${X(a)} 130Z`;
    const count = (x) => (x > 0 && x < 0.1 ? 'under 0.1' : fmt(x));
    const caught = B * (1 - escape), rejects = caught + G * reject;
    return {
      results: [['Escapes per 10,000 parts', count(B * escape), true], ['False rejects per 10,000 parts', count(G * reject), true], ['Bad parts caught', `${fmt((1 - escape) * 100)}%`], ['Rejects that are really bad', rejects > 0 ? `${fmt((caught / rejects) * 100)}%` : '–']],
      svg: svg(300, 172, 'Score curves for good and bad parts with the threshold', `
        <path d="${area(good, v.t, 100)}" class="fillA"/><path d="${area(bad, 0, v.t)}" class="fillB"/>
        <path d="${curve(good, 0, 100)}" class="line"/><path d="${curve(bad, 0, 100)}" class="line2"/>
        <path d="M10 130H290" class="axis"/><path d="M${X(v.t)} 14V136" class="cut"/>
        ${text(X(good) - 12, 20, 'good parts', 'text-anchor="middle"')}${text(Math.min(X(bad) + 12, 262), 20, 'bad parts', 'text-anchor="middle"')}${text(X(v.t), 148, `threshold ${fmt(v.t)}`, `text-anchor="${v.t < 15 ? 'start' : v.t > 85 ? 'end' : 'middle'}"`)}
        <rect x="10" y="158" width="10" height="10" class="fillB"/>${text(25, 167, 'escapes')}<rect x="120" y="158" width="10" height="10" class="fillA"/>${text(135, 167, 'false rejects')}`),
    };
  }),
};
