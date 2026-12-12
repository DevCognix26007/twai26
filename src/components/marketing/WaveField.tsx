"use client";
import { useEffect, useRef, type RefObject } from "react";
import { cn } from "@/components/ui/cn";
import { createNoise2D, pinProgress, smooth } from "@/lib/marketing/noise";

const DPR_CAP = 1.75;
const BONE = "rgb(238, 236, 230)";
const SIGNAL = "#2E37FF";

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
 * "Noise into signal": fine horizontal lines seen in perspective, displaced by layered
 * simplex noise. A slow continuous swell, a soft cursor swell, and (hero) a scroll-scrubbed
 * convergence into one clean signal-blue line. Canvas 2D; all buffers are allocated on
 * resize only, never per frame. Paused offscreen; one static frame under reduced motion.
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
  lines = 76,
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
    const noise = createNoise2D(11);

    let W = 0;
    let H = 0;
    let dpr = 1;
    let N = 0;
    let M = 0;
    let sx = new Float32Array(0); // sample x (css px), shared by every line
    let baseY = new Float32Array(0); // per line
    let scale = new Float32Array(0); // px per world unit, per line
    let depth = new Float32Array(0); // world z, per line
    let lineAlpha = new Float32Array(0);
    let wx = new Float32Array(0); // world x per (line, sample)
    let ys = new Float32Array(0); // computed y per (line, sample)
    let hs = new Float32Array(0); // normalised height per (line, sample)
    let wrapTop = 0;
    let wrapHeight = 0;

    const build = () => {
      const rect = parent.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      dpr = Math.min(DPR_CAP, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      N = W < 768 ? Math.round(lines * 0.62) : lines;
      const step = W < 768 ? 7 : 9;
      M = Math.ceil(W / step) + 2;
      sx = new Float32Array(M);
      for (let j = 0; j < M; j++) sx[j] = Math.min(W + step, j * step) - step * 0.5;
      baseY = new Float32Array(N);
      scale = new Float32Array(N);
      depth = new Float32Array(N);
      lineAlpha = new Float32Array(N);
      wx = new Float32Array(N * M);
      ys = new Float32Array(N * M);
      hs = new Float32Array(N * M);
      const f = H * 0.95;
      const camH = 0.62;
      const zFar = 14;
      const zNear = 1.15;
      const hy = H * (W < 768 && horizonMobile !== undefined ? horizonMobile : horizon);
      for (let i = 0; i < N; i++) {
        const u = N === 1 ? 1 : i / (N - 1);
        const z = zFar + (zNear - zFar) * u;
        depth[i] = z;
        scale[i] = f / z;
        baseY[i] = hy + (camH * f) / z;
        lineAlpha[i] = (0.07 + 0.36 * Math.pow(u, 1.25)) * opacity;
        for (let j = 0; j < M; j++) wx[i * M + j] = (sx[j]! - W / 2) / scale[i]!;
      }
      if (convergeRef?.current) {
        const r = convergeRef.current.getBoundingClientRect();
        wrapTop = r.top + window.scrollY;
        wrapHeight = r.height;
      }
    };

    // Pointer swell state (eased).
    let px = -9999;
    let py = -9999;
    let tx = -9999;
    let ty = -9999;
    let swell = 0;
    let swellTarget = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      swellTarget = tx >= 0 && tx <= W && ty >= 0 && ty <= H ? 1 : 0;
      if (px < -9000) {
        px = tx;
        py = ty;
      }
    };
    const onLeave = () => {
      swellTarget = 0;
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

      // Ease pointer.
      if (!reduce && fine && interactive) {
        px += (tx - px) * 0.08;
        py += (ty - py) * 0.08;
        swell += (swellTarget - swell) * 0.04;
      }
      const sigX2 = 2 * (W * 0.13) * (W * 0.13);
      const sigY2 = 2 * (H * 0.16) * (H * 0.16);
      const swellPx = H * 0.05 * swell;
      const amp = 0.13 * intensity;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";

      // Pass 1: compute heights and draw each line in bone.
      ctx.strokeStyle = BONE;
      for (let i = 0; i < N; i++) {
        const z = depth[i]!;
        const sc = scale[i]!;
        const by = baseY[i]!;
        const dy0 = (by - py) * (by - py);
        const o = i * M;
        for (let j = 0; j < M; j++) {
          const x = wx[o + j]!;
          let h =
            noise(x * 0.16, z * 0.2 - t * 0.09) +
            0.38 * noise(x * 0.42 + 13.7, z * 0.47 + t * 0.16) +
            0.22 * Math.sin(x * 0.55 + z * 0.8 - t * 1.1);
          h *= calm;
          hs[o + j] = h;
          let y = by - h * amp * sc;
          if (swellPx > 0.01) {
            const dx = sx[j]! - px;
            y -= swellPx * calm * Math.exp(-(dx * dx) / sigX2 - dy0 / sigY2);
          }
          ys[o + j] = y + (focusY - y) * e;
        }
        const a = lineAlpha[i]! * (1 - e);
        if (a < 0.004) continue;
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.moveTo(sx[0]!, ys[o]!);
        for (let j = 1; j < M; j++) ctx.lineTo(sx[j]!, ys[o + j]!);
        ctx.stroke();
      }

      // Pass 2: crest highlights pick up the signal blue.
      ctx.strokeStyle = SIGNAL;
      ctx.lineWidth = 1.25;
      const crest = 0.62;
      for (let i = 0; i < N; i++) {
        const a = Math.min(1, lineAlpha[i]! * 2.6) * calm;
        if (a < 0.01) continue;
        const o = i * M;
        ctx.globalAlpha = a;
        ctx.beginPath();
        let open = false;
        for (let j = 0; j < M; j++) {
          if (hs[o + j]! > crest) {
            if (!open) {
              ctx.moveTo(sx[j]!, ys[o + j]!);
              open = true;
            } else ctx.lineTo(sx[j]!, ys[o + j]!);
          } else open = false;
        }
        ctx.stroke();
      }

      // The signal: one clean line, present as the field converges.
      if (e > 0.002) {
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
    const loop = (now: number) => {
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) {
      draw(0);
    }

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) draw(0);
    });
    ro.observe(parent);
    if (convergeRef?.current) ro.observe(convergeRef.current);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting;
        if (visible && !reduce) start();
      },
      { rootMargin: "80px" },
    );
    io.observe(canvas);

    if (fine && interactive && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      visible = false;
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [intensity, opacity, horizon, horizonMobile, focus, convergeRef, bloomDelay, interactive, lines]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none absolute inset-0 block", className)} />;
}
