import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio, parseTriplet, type RGB } from "@/lib/a11y/contrast";
import { BONE, INK, LIT_MIN_STATEMENT, MUTED_ALPHA, SECONDARY_ALPHA, SIGNAL, SIGNAL_SOFT } from "@/components/marketing/palette";
import { clamp01, createNoise2D, fitFontSize, isLowEndDevice, pinProgress, smooth, stepAt, WAVES, waveHeight } from "@/lib/marketing/noise";
import { isSiteRoute } from "@/lib/marketing/routes";

const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return parseTriplet(`${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`)!;
};
/** Foreground at `a` opacity composited over an opaque background. */
const over = (fg: RGB, bg: RGB, a: number): RGB => parseTriplet(fg.map((c, i) => Math.round(c * a + bg[i]! * (1 - a))).join(" "))!;

const ink = hex(INK);
const bone = hex(BONE);

describe("marketing palette (Ink / Bone / Signal), WCAG AA", () => {
  it("body text: bone on ink and ink on bone", () => {
    expect(contrastRatio(bone, ink)).toBeGreaterThanOrEqual(7);
  });
  it("secondary text (.mk-muted) stays at 4.5:1 or better on both", () => {
    expect(contrastRatio(over(bone, ink, MUTED_ALPHA), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(over(ink, bone, MUTED_ALPHA), bone)).toBeGreaterThanOrEqual(4.5);
    // Nav links and small labels use bone at 70%.
    expect(contrastRatio(over(bone, ink, 0.7), ink)).toBeGreaterThanOrEqual(4.5);
  });
  it("order-flow secondary text (.mk-secondary) clears 4.5:1 on both", () => {
    expect(contrastRatio(over(bone, ink, SECONDARY_ALPHA), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(over(ink, bone, SECONDARY_ALPHA), bone)).toBeGreaterThanOrEqual(4.5);
  });
  it("scroll-lit statements on /about stay at 3:1 (large text) at rest", () => {
    expect(contrastRatio(over(ink, bone, LIT_MIN_STATEMENT), bone)).toBeGreaterThanOrEqual(3);
    const about = readFileSync(join(__dirname, "../../src/app/(site)/about/page.tsx"), "utf8");
    expect(about).toContain(`min={${LIT_MIN_STATEMENT}}`);
  });
  it("focus rings reach 3:1 against their section", () => {
    expect(contrastRatio(hex(SIGNAL), bone)).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(hex(SIGNAL_SOFT), ink)).toBeGreaterThanOrEqual(3);
  });
  it("buttons: ink on bone and bone on ink", () => {
    expect(contrastRatio(ink, bone)).toBeGreaterThanOrEqual(4.5);
  });
  it("globals.css uses the same values", () => {
    const css = readFileSync(join(__dirname, "../../src/app/globals.css"), "utf8");
    for (const v of [INK, BONE, SIGNAL]) expect(css).toContain(v);
    expect(css).toContain(`rgb(var(--mk-line) / ${MUTED_ALPHA})`);
    expect(css).toContain(`rgb(var(--mk-line) / ${SECONDARY_ALPHA})`);
  });
});

describe("wave field maths", () => {
  it("noise is deterministic and bounded", () => {
    const a = createNoise2D(11);
    const b = createNoise2D(11);
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < 2000; i++) {
      const x = i * 0.137;
      const y = i * 0.071;
      const v = a(x, y);
      expect(v).toBe(b(x, y));
      min = Math.min(min, v);
      max = Math.max(max, v);
    }
    expect(min).toBeGreaterThanOrEqual(-1.01);
    expect(max).toBeLessThanOrEqual(1.01);
    expect(max - min).toBeGreaterThan(0.8);
  });
  it("clamp01 and smooth are clamped and monotonic", () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(2)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
    expect(smooth(0)).toBe(0);
    expect(smooth(1)).toBe(1);
    expect(smooth(0.5)).toBeCloseTo(0.5);
    let prev = 0;
    for (let t = 0; t <= 1; t += 0.05) {
      expect(smooth(t)).toBeGreaterThanOrEqual(prev);
      prev = smooth(t);
    }
  });
  it("pinProgress maps a pinned section to 0..1", () => {
    expect(pinProgress(0, 100, 1900, 900)).toBe(0);
    expect(pinProgress(600, 100, 1900, 900)).toBeCloseTo(0.5);
    expect(pinProgress(5000, 100, 1900, 900)).toBe(1);
    expect(pinProgress(200, 100, 500, 900)).toBe(1);
  });
  it("stepAt splits progress into steps", () => {
    expect(stepAt(0, 3)).toBe(0);
    expect(stepAt(0.34, 3)).toBe(1);
    expect(stepAt(0.99, 3)).toBe(2);
    expect(stepAt(1, 3)).toBe(2);
    expect(stepAt(0.5, 0)).toBe(0);
  });
  it("fitFontSize scales text to its container", () => {
    expect(fitFontSize(1200, 600, 100)).toBe(200);
    expect(fitFontSize(0, 600, 100)).toBe(100);
  });
});

describe("wave field performance helpers", () => {
  it("the split (per-sample x per-line) form equals the direct wave sum", () => {
    for (let n = 0; n < 200; n++) {
      const x = (n * 0.731) % 24 - 12;
      const z = 1.15 + ((n * 1.37) % 12.8);
      const t = n * 0.29;
      let split = 0;
      for (const [kx, kz, w, p, a] of WAVES) {
        const ph = kz * z + p + w * t;
        split += a * Math.sin(kx * x) * Math.cos(ph) + a * Math.cos(kx * x) * Math.sin(ph);
      }
      expect(split).toBeCloseTo(waveHeight(x, z, t), 6);
    }
  });
  it("keeps a spread and crest share close to the old simplex field", () => {
    let sum = 0;
    let sq = 0;
    let crest = 0;
    const n = 20000;
    for (let i = 0; i < n; i++) {
      const v = waveHeight(((i * 0.6180339) % 1) * 24 - 12, 1.15 + ((i * 0.4142135) % 1) * 12.85, (i * 0.7320508) % 200);
      sum += v;
      sq += v * v;
      if (v > 0.62) crest++;
    }
    const sd = Math.sqrt(sq / n - (sum / n) ** 2);
    expect(sd).toBeGreaterThan(0.42);
    expect(sd).toBeLessThan(0.6);
    expect(crest / n).toBeGreaterThan(0.07);
    expect(crest / n).toBeLessThan(0.18);
  });
  it("flags low-end devices by cores or memory", () => {
    expect(isLowEndDevice({ hardwareConcurrency: 4, deviceMemory: 8 })).toBe(true);
    expect(isLowEndDevice({ hardwareConcurrency: 8, deviceMemory: 4 })).toBe(true);
    expect(isLowEndDevice({ hardwareConcurrency: 8, deviceMemory: 8 })).toBe(false);
    expect(isLowEndDevice({})).toBe(false);
    expect(isLowEndDevice(undefined)).toBe(false);
  });
  it("only marketing routes are prefetched eagerly", () => {
    for (const r of ["/", "/platform", "/engine/", "/about#team", "/security?x=1"]) expect(isSiteRoute(r)).toBe(true);
    for (const r of ["/terminal", "/research", "/paper", "/markets"]) expect(isSiteRoute(r)).toBe(false);
  });
});
