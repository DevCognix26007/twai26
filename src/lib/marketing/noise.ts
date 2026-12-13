/**
 * Small, allocation-free 2D simplex noise for the wave field. Seeded so the field
 * looks the same on every load. Output is in roughly [-1, 1].
 */
const GRAD = new Float32Array([1, 1, -1, 1, 1, -1, -1, -1, 1, 0, -1, 0, 0, 1, 0, -1]);
const F2 = 0.5 * (Math.sqrt(3) - 1);
const G2 = (3 - Math.sqrt(3)) / 6;

export function createNoise2D(seed = 7): (x: number, y: number) => number {
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  // Mulberry32 shuffle: deterministic for a given seed.
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = p[i]!;
    p[i] = p[j]!;
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255]!;

  return (xin: number, yin: number) => {
    const s2 = (xin + yin) * F2;
    const i = Math.floor(xin + s2);
    const j = Math.floor(yin + s2);
    const t = (i + j) * G2;
    const x0 = xin - (i - t);
    const y0 = yin - (j - t);
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;
    let n = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) {
      const g = (perm[ii + perm[jj]!]! & 7) * 2;
      t0 *= t0;
      n += t0 * t0 * (GRAD[g]! * x0 + GRAD[g + 1]! * y0);
    }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) {
      const g = (perm[ii + i1 + perm[jj + j1]!]! & 7) * 2;
      t1 *= t1;
      n += t1 * t1 * (GRAD[g]! * x1 + GRAD[g + 1]! * y1);
    }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) {
      const g = (perm[ii + 1 + perm[jj + 1]!]! & 7) * 2;
      t2 *= t2;
      n += t2 * t2 * (GRAD[g]! * x2 + GRAD[g + 1]! * y2);
    }
    return 70 * n;
  };
}

/**
 * The wave field's height function, as a sum of plane waves: [kx, kz, w, phase, amp].
 * Each term is sin(kx*x + kz*z + w*t + phase), which splits into a per-sample part
 * (sin/cos of kx*x, computed once on resize) and a per-line part (sin/cos of kz*z + w*t,
 * a handful per line per frame), so a frame costs a few multiply-adds per point instead
 * of two simplex lookups. Tuned to match the old simplex field's spread, crest share and
 * drift speed.
 */
export const WAVES: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [0.9, 0.55, -0.37, 0.3, 0.445],
  [-0.7, 0.72, 0.3, 1.7, 0.38],
  [0.45, -0.45, 0.24, 4.4, 0.3],
  [1.9, 1.25, 0.62, 2.9, 0.17],
  [-1.7, 1.4, -0.57, 4.1, 0.15],
  [0.55, 0.8, -1.1, 0, 0.22],
];

/** Reference (unsplit) form of the wave field height at world (x, z) and time t. */
export function waveHeight(x: number, z: number, t: number): number {
  let h = 0;
  for (const [kx, kz, w, p, a] of WAVES) h += a * Math.sin(kx * x + kz * z + w * t + p);
  return h;
}

/** True on devices that should get the lightest wave field (few cores or little memory). */
export function isLowEndDevice(nav: { hardwareConcurrency?: number; deviceMemory?: number } | undefined): boolean {
  if (!nav) return false;
  const cores = nav.hardwareConcurrency ?? 8;
  const mem = nav.deviceMemory ?? 8;
  return cores <= 4 || mem <= 4;
}

/** Clamp to [0, 1]. */
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : Number.isNaN(v) ? 0 : v);

/** Smoothstep ease used for the noise-to-signal convergence. */
export const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

/** Fraction of a pinned section scrolled through: 0 at its top, 1 when its end meets the viewport bottom. */
export function pinProgress(scrollY: number, top: number, height: number, viewport: number): number {
  const range = height - viewport;
  if (range <= 0) return scrollY >= top ? 1 : 0;
  return clamp01((scrollY - top) / range);
}

/** Which of `count` steps a 0..1 progress falls in (last step includes 1). */
export function stepAt(progress: number, count: number): number {
  if (count <= 0) return 0;
  return Math.min(count - 1, Math.floor(clamp01(progress) * count));
}

/** Font size that makes text measured at `measuredWidth` (at `measuredSize`) span `targetWidth`. */
export function fitFontSize(targetWidth: number, measuredWidth: number, measuredSize: number): number {
  if (measuredWidth <= 0 || targetWidth <= 0) return measuredSize;
  return (targetWidth / measuredWidth) * measuredSize;
}
