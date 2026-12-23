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

/** Standard normal cumulative distribution (Abramowitz and Stegun 7.1.26). */
export function normalCdf(x) {
  const z = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * z);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-z * z);
  return x >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}
