"use client";
import { useMotionValueEvent, useScroll } from "motion/react";
import { createElement, Fragment, useLayoutEffect, useEffect, useMemo, useRef, type CSSProperties, type RefObject } from "react";
import { LIT_MIN_DISPLAY } from "./palette";

type Tag = "h1" | "h2" | "h3" | "p" | "div";
type Vars = CSSProperties & Record<`--${string}`, string | number>;
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Scroll-lit copy: each word goes from `min` opacity to full as the block moves through the
 * viewport. `min` is 0.25 for large display text; use 0.55 or more for small text so it stays
 * readable at rest. `target` lets a pinned parent drive the progress.
 *
 * One scroll value is written to a single CSS variable (`--p`) on the block; every word's
 * opacity is derived from it in CSS, so a scroll frame is one style write, with no per-word
 * motion values or layers. Reduced motion shows the copy at full strength (CSS).
 */
export function ScrollLit({
  text,
  as = "p",
  className,
  offset = ["start 0.85", "end 0.5"],
  min = LIT_MIN_DISPLAY,
  target,
}: {
  text: string;
  as?: Tag;
  className?: string;
  offset?: [string, string];
  min?: number;
  target?: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // motion's offset type is a template-literal union; our strings follow it.
  const { scrollYProgress } = useScroll({ target: target ?? ref, offset: offset as never });
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const last = useRef(-1);
  const write = (p: number) => {
    const v = Math.round(p * 500) / 500;
    if (v === last.current) return;
    last.current = v;
    ref.current?.style.setProperty("--p", String(v));
  };
  useMotionValueEvent(scrollYProgress, "change", write);
  useIso(() => write(scrollYProgress.get()));
  const n = words.length;
  return (
    <div ref={ref} className="mk-lit" style={{ "--p": 0, "--min": min } as Vars}>
      {createElement(
        as,
        { className },
        <>
          <span className="mk-roll-dup sr-only select-none">{text}</span>
          <span aria-hidden>
            {words.map((w, i) => {
              const a = i / n;
              const b = Math.min(1, (i + 2) / n);
              return (
                <Fragment key={i}>
                  <span style={{ "--a": +a.toFixed(4), "--w": +Math.max(0.0001, b - a).toFixed(4) } as Vars}>{w}</span>{" "}
                </Fragment>
              );
            })}
          </span>
        </>,
      )}
    </div>
  );
}
