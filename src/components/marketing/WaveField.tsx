"use client";
import { useEffect, useRef, type RefObject } from "react";
import { cn } from "@/components/ui/cn";
import { WAVES, isLowEndDevice, pinProgress, smooth } from "@/lib/marketing/noise";

const DPR_CAP = 1.5;
const BONE = "rgb(238, 236, 230)";
const SIGNAL = "#2E37FF";
/** Lines are stroked in this many alpha groups (one path and one stroke call per group). */
const GROUPS = 9;
const K = WAVES.length;

export type WaveFieldProps = {
  /** Amplitude multiplier (1 = hero). */
  intensity?: number;
  /** Line alpha multiplier (1 = hero, ~0.45 for ambient use). */
  opacity?: number;
  /** Horizon as a fraction of the canvas height. */
  horizon?: number;
  /** Horizon below 768px wide (defaults to `horizon`). */
  horizonMobile?: number;
  /** Where the field collapses to (intro bloom and scroll convergence), fraction of height. */
  focus?: number;
  /** Tall wrapper whose scroll progress turns noise into signal (hero only). */
  convergeRef?: RefObject<HTMLElement | null>;
  /** Grow the field out of one signal line, starting after this many ms. */
  bloomDelay?: number;
  /** Raise a soft swell under a fine pointer. */
  interactive?: boolean;
  /** Line count on wide screens (fewer on phones). */
  lines?: number;
  className?: string;
};

/**
 * "Noise into signal": fine horizontal lines seen in perspective, displaced by a sum of
 * slow plane waves. A continuous swell, a soft cursor swell, and (hero) a scroll-scrubbed
 * convergence into one clean signal-blue line.
 *
 * Budget: Canvas 2D at DPR <= 1.5 (1 on phones and low-end devices); every buffer, including
 * the per-sample wave terms, is built on (debounced) resize, so a frame is multiply-adds
 * plus ~2 x GROUPS stroke calls. 60fps while the pointer or the hero scroll is moving,
 * 30fps at rest (always 30 on low-end); stopped offscreen and in background tabs; one
 * static frame under reduced motion.
 */
export function WaveField({
  intensity = 1,
  opacity = 1,
  horizon = 0.46,
  horizonMobile,
  focus = 0.5,
  convergeRef,
  bloomDelay,
  interactive = true,
  lines = 44,
  className,
}: WaveFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement ?? canvas;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const lowEnd = isLowEndDevice(navigator as Navigator & { deviceMemory?: number });
    const pointerOn = fine && interactive && !reduce;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let N = 0;
    let M = 0;
    let sx = new Float32Array(0); // sample x (css px), shared by every line
    let baseY = new Float32Array(0); // per line
    let scale = new Float32Array(0); // px per world unit, per line
    let kzz = new Float32Array(0); // kz*z + phase, per (wave, line)
    let sinX = new Float32Array(0); // amp*sin(kx*x), per (wave, line, sample)
    let cosX = new Float32Array(0); // amp*cos(kx*x), per (wave, line, sample)
    let ys = new Float32Array(0); // computed y per (line, sample)
    let hs = new Float32Array(0); // normalised height per (line, sample)
    let gauss = new Float32Array(0); // pointer swell falloff per sample (per frame)
    const sp = new Float32Array(K);
    const cp = new Float32Array(K);
    const groupStart = new Int32Array(GROUPS + 1);
    const groupAlpha = new Float32Array(GROUPS);
    let wrapTop = 0;
    let wrapHeight = 0;

    const build = () => {
      const rect = parent.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      const small = W < 768;
      dpr = lowEnd || (coarse && small) ? 1 : Math.min(DPR_CAP, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      N = Math.max(8, small ? Math.round(lines * 0.62) : lines);
      const step = small ? 8 : 9;
      M = Math.ceil(W / step) + 2;
      sx = new Float32Array(M);
      for (let j = 0; j < M; j++) sx[j] = Math.min(W + step, j * step) - step * 0.5;
      baseY = new Float32Array(N);
      scale = new Float32Array(N);
      kzz = new Float32Array(K * N);
      sinX = new Float32Array(K * N * M);
      cosX = new Float32Array(K * N * M);
      ys = new Float32Array(N * M);
      hs = new Float32Array(N * M);
      gauss = new Float32Array(M);
      const f = H * 0.95;
      const camH = 0.62;
      const zFar = 14;
      const zNear = 1.15;
      const hy = H * (small && horizonMobile !== undefined ? horizonMobile : horizon);
      const alpha = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const u = N === 1 ? 1 : i / (N - 1);
        const z = zFar + (zNear - zFar) * u;
        scale[i] = f / z;
        baseY[i] = hy + (camH * f) / z;
        alpha[i] = (0.07 + 0.36 * Math.pow(u, 1.25)) * opacity;
        for (let k = 0; k < K; k++) {
          const [kx, kz, , ph, amp] = WAVES[k]!;
          kzz[k * N + i] = kz * z + ph;
          const o = (k * N + i) * M;
          for (let j = 0; j < M; j++) {
            const a = kx * ((sx[j]! - W / 2) / scale[i]!);
            sinX[o + j] = amp * Math.sin(a);
            cosX[o + j] = amp * Math.cos(a);
          }
        }
      }
      // Alpha groups: consecutive lines share one stroke at their mean alpha.
      for (let g = 0; g <= GROUPS; g++) groupStart[g] = Math.round((g * N) / GROUPS);
      for (let g = 0; g < GROUPS; g++) {
        let s = 0;
        const a = groupStart[g]!;
        const b = groupStart[g + 1]!;
        for (let i = a; i < b; i++) s += alpha[i]!;
        groupAlpha[g] = b > a ? s / (b - a) : 0;
      }
      if (convergeRef?.current) {
        const r = convergeRef.current.getBoundingClientRect();
        wrapTop = r.top + window.scrollY;
        wrapHeight = r.height;
      }
    };

    // Pointer swell state (eased). Client coordinates are stored on move; the canvas rect is
    // read at most once per frame, and only after the pointer or the page actually moved.
    let cx = 0;
    let cy = 0;
    let seen = false;
    let dirty = false;
    let px = -9999;
    let py = -9999;
    let tx = -9999;
    let ty = -9999;
    let swell = 0;
    let swellTarget = 0;
    let lastInput = -1e9;
    const onMove = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      seen = true;
      dirty = true;
      lastInput = performance.now();
    };
    const onLeave = () => {
      swellTarget = 0;
      seen = false;
    };
    const onScroll = () => {
      lastInput = performance.now();
      if (seen) dirty = true;
    };

    const bloomStart = performance.now() + (bloomDelay ?? 0);
    const BLOOM_MS = 1150;

    const draw = (now: number) => {
      const t = (now / 1000) * 0.55 * (reduce ? 0 : 1);
      // Convergence: scroll through the pinned hero, and the intro bloom (collapsed at start).
      let converge = 0;
      if (convergeRef && !reduce) converge = pinProgress(window.scrollY, wrapTop, wrapHeight, window.innerHeight);
      if (bloomDelay !== undefined && !reduce) {
        const b = Math.min(1, Math.max(0, (now - bloomStart) / BLOOM_MS));
        const eased = 1 - Math.pow(1 - b, 3);
        converge = Math.max(converge, 1 - eased);
      }
      const e = smooth(converge);
      const calm = 1 - e;
      const focusY = H * focus;

      if (pointerOn) {
        if (dirty) {
          dirty = false;
          const r = canvas.getBoundingClientRect();
          tx = cx - r.left;
          ty = cy - r.top;
          swellTarget = tx >= 0 && tx <= W && ty >= 0 && ty <= H ? 1 : 0;
          if (px < -9000) {
            px = tx;
            py = ty;
          }
        }
        px += (tx - px) * 0.08;
        py += (ty - py) * 0.08;
        swell += (swellTarget - swell) * 0.04;
      }
      const swellPx = H * 0.05 * swell * calm;
      const useSwell = swellPx > 0.01;
      const sigY2 = 2 * (H * 0.16) * (H * 0.16);
      if (useSwell) {
        const sigX2 = 2 * (W * 0.13) * (W * 0.13);
        for (let j = 0; j < M; j++) {
          const dx = sx[j]! - px;
          gauss[j] = Math.exp(-(dx * dx) / sigX2);
        }
      }
      const amp = 0.13 * intensity;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineJoin = "round";

      if (e < 0.999) {
        // Pass 1: heights, then one bone stroke per alpha group.
        ctx.lineWidth = 1;
        ctx.strokeStyle = BONE;
        for (let g = 0; g < GROUPS; g++) {
          const a = groupAlpha[g]! * calm;
          const i0 = groupStart[g]!;
          const i1 = groupStart[g + 1]!;
          if (a >= 0.004) ctx.beginPath();
          for (let i = i0; i < i1; i++) {
            for (let k = 0; k < K; k++) {
              const ph = kzz[k * N + i]! + WAVES[k]![2] * t;
              sp[k] = Math.sin(ph);
              cp[k] = Math.cos(ph);
            }
            const sc = scale[i]!;
            const by = baseY[i]!;
            const o = i * M;
            const lineSwell = useSwell ? swellPx * Math.exp(-((by - py) * (by - py)) / sigY2) : 0;
            for (let j = 0; j < M; j++) {
              let h = 0;
              for (let k = 0; k < K; k++) {
                const q = (k * N + i) * M + j;
                h += sinX[q]! * cp[k]! + cosX[q]! * sp[k]!;
              }
              h *= calm;
              hs[o + j] = h;
              let y = by - h * amp * sc;
              if (lineSwell > 0.01) y -= lineSwell * gauss[j]!;
              ys[o + j] = y + (focusY - y) * e;
            }
            if (a >= 0.004) {
              ctx.moveTo(sx[0]!, ys[o]!);
              for (let j = 1; j < M; j++) ctx.lineTo(sx[j]!, ys[o + j]!);
            }
          }
          if (a >= 0.004) {
            ctx.globalAlpha = a;
            ctx.stroke();
          }
        }

        // Pass 2: crest highlights pick up the signal blue (one stroke per alpha group).
        ctx.strokeStyle = SIGNAL;
        ctx.lineWidth = 1.25;
        const crest = 0.62;
        for (let g = 0; g < GROUPS; g++) {
          const a = Math.min(1, groupAlpha[g]! * 2.6) * calm;
          if (a < 0.01) continue;
          ctx.beginPath();
          for (let i = groupStart[g]!; i < groupStart[g + 1]!; i++) {
            const o = i * M;
            let open = false;
            for (let j = 0; j < M; j++) {
              if (hs[o + j]! > crest) {
                if (!open) {
                  ctx.moveTo(sx[j]!, ys[o + j]!);
                  open = true;
                } else ctx.lineTo(sx[j]!, ys[o + j]!);
              } else open = false;
            }
          }
          ctx.globalAlpha = a;
          ctx.stroke();
        }
      }

      // The signal: one clean line, present as the field converges.
      if (e > 0.002) {
        ctx.strokeStyle = SIGNAL;
        ctx.globalAlpha = Math.min(1, e * 1.15) * Math.max(opacity, 0.6);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, focusY);
        ctx.lineTo(W, focusY);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let visible = false;
    let lastDraw = -1e9;
    const loop = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      // Full rate while the pointer, the hero scroll or the bloom is moving; 30fps at rest.
      const busy = !lowEnd && (now - lastInput < 700 || (bloomDelay !== undefined && now - bloomStart < BLOOM_MS + 100));
      if (busy || now - lastDraw >= 31) {
        lastDraw = now;
        draw(now);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduce && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) draw(0);

    let resizeTimer = 0;
    let firstResize = true;
    const ro = new ResizeObserver(() => {
      // ResizeObserver fires once on observe; the initial build already ran.
      if (firstResize) {
        firstResize = false;
        return;
      }
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        draw(performance.now());
      }, 120);
    });
    ro.observe(parent);
    if (convergeRef?.current) ro.observe(convergeRef.current);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        if (visible) start();
      },
      { rootMargin: "80px" },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (pointerOn) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    if (!reduce && (convergeRef || pointerOn)) window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      window.clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [intensity, opacity, horizon, horizonMobile, focus, convergeRef, bloomDelay, interactive, lines]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 block", className)} />;
}
