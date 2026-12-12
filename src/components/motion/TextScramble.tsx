"use client";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "./useReduced";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/+-";

/**
 * Terminal-style decode: characters resolve left to right out of a glyph shuffle when
 * the label enters view. Used for small mono labels only; the real text is always in
 * the DOM for assistive tech and is what server-renders.
 */
export function TextScramble({ text, className, duration = 900 }: { text: string; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReduced();
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const settled = Math.floor(p * text.length);
      setOut(
        text
          .split("")
          .map((c, i) => (i < settled || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, duration]);
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  );
}
