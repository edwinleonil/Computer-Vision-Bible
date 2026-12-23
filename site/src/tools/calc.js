// All engineering formulas used by the site, with no page code, so they can be tested alone.
// Lengths are in mm unless the name says otherwise.

/** Thin lens. a is the working distance measured from the lens. */
export const lens = {
  magnification: (f, a) => f / (a - f),
  fieldOfView: (sensor, f, a) => (sensor * (a - f)) / f,
  /** Quick estimate, close only when a is much longer than f. */
  fieldOfViewQuick: (sensor, f, a) => (sensor * a) / f,
  focalLength: (sensor, fov, a) => (a * sensor) / (fov + sensor),
};

export const pixelOnObject = (fov, pixels) => fov / pixels;
export const pixelsNeeded = (fov, feature, pixelsPerFeature) => Math.ceil((fov / feature) * pixelsPerFeature - 1e-9);

/** Geometric depth of field. blur is the largest acceptable blur spot on the sensor. */
export function depthOfField({ f, N, a, blur }) {
  const k = N * blur * (a - f);
  const near = (a * f * f) / (f * f + k);
  const far = f * f > k ? (a * f * f) / (f * f - k) : Infinity;
  return { near, far, total: far - near, hyperfocal: (f * f) / (N * blur) + f };
}

/** Everything about one camera and lens. pixel in µm, k = acceptable blur in pixels. */
export function camera({ pixel, w, h, f, a, N, k }) {
  const sensor = [w, h].map((n) => (n * pixel) / 1000);
  const fov = sensor.map((s) => lens.fieldOfView(s, f, a));
  const perPixel = pixelOnObject(fov[0], w);
  return {
    sensor, fov, perPixel,
    quick: sensor.map((s) => lens.fieldOfViewQuick(s, f, a)),
    megapixels: (w * h) / 1e6,
    magnification: lens.magnification(f, a),
    angle: fov.map((x) => (2 * Math.atan(x / 2 / a) * 180) / Math.PI),
    density: (w * h) / (fov[0] * fov[1]),
    dof: depthOfField({ f, N, a, blur: (k * pixel) / 1000 }),
  };
}

/** Diameter of the diffraction (Airy) spot on the sensor, in µm. */
export const airyDiameter = (N, m, wavelengthUm = 0.55) => 2.44 * wavelengthUm * N * (1 + m);

export const blurPixels = (speed, exposureUs, pixel) => (speed * exposureUs * 1e-6) / pixel;
export const maxExposureUs = (speed, pixel, limitPixels) => ((limitPixels * pixel) / speed) * 1e6;
/** Lines per second for square pixels. */
export const lineRate = (speed, pixel) => speed / pixel;

export const stereoError = ({ Z, B, fPx, dd }) => ((Z * Z) / (fPx * B)) * dd;
export const disparity = ({ Z, B, fPx }) => (fPx * B) / Z;

/** Standard depth of penetration in mm. sigma in MS/m, freq in Hz. */
export const skinDepth = (freq, sigma, muR = 1) =>
  1000 / Math.sqrt(Math.PI * freq * 4e-7 * Math.PI * muR * sigma * 1e6);

/** Velocity in m/s, frequency in MHz, result in mm. */
export const wavelength = (velocity, freqMHz) => velocity / (freqMHz * 1000);

export function ct({ sod, sdd, pitch, spot, detector }) {
  const M = sdd / sod;
  return { M, voxel: pitch / M, spotBlur: (spot * (M - 1)) / M, field: detector / M };
}

/** Laser triangulation: height resolution per pixel. Angles in degrees from the surface normal, on opposite sides. */
export const heightResolution = (pixel, cameraAngle, laserAngle) => {
  const r = Math.PI / 180;
  return (pixel * Math.cos(laserAngle * r)) / Math.sin((cameraAngle + laserAngle) * r);
};

/** Chance of k or fewer events in n independent trials, each with probability q. */
export function binomialCdf(k, n, q) {
  if (k >= n) return 1;
  let logTerm = n * Math.log1p(-q), sum = Math.exp(logTerm);
  for (let i = 1; i <= k; i++) { logTerm += Math.log((n - i + 1) / i) + Math.log(q) - Math.log1p(-q); sum += Math.exp(logTerm); }
  return Math.min(1, sum);
}
/** Smallest number of parts that proves a detection rate when a given number is missed. */
export function samplesNeeded(rate, confidence, missed = 0) {
  const proved = (n) => binomialCdf(missed, n, 1 - rate) <= 1 - confidence + 1e-12;
  let low = missed, high = missed + 1;
  while (!proved(high)) { low = high; high *= 2; }
  while (high - low > 1) { const mid = (low + high) >> 1; if (proved(mid)) high = mid; else low = mid; }
  return high;
}
/** Lowest detection rate still consistent with the result (one sided Clopper-Pearson bound). */
export function provedRate(n, missed, confidence) {
  if (missed >= n) return 0;
  let low = 0, high = 1;
  for (let i = 0; i < 60; i++) { const q = (low + high) / 2; if (binomialCdf(missed, n, q) > 1 - confidence) low = q; else high = q; }
  return 1 - high;
}

/** Standard normal cumulative distribution (Abramowitz and Stegun 7.1.26). */
export function normalCdf(x) {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-z * z);
  return x >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}
