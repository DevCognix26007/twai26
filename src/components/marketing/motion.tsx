"use client";
import { motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { createElement, Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/components/ui/cn";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.65, 0, 0.35, 1] as const;

/** Seconds the first-load intro holds the hero back (0 when there is no intro). */
export function useIntroDelay(): number | null {
  const [d, setD] = useState<number | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("mk-intro")) return setD(0.08);
    const elapsed = (Date.now() - Number(root.getAttribute("data-intro-at") || Date.now())) / 1000;
    setD(Math.max(0.08, 0.9 - elapsed));
  }, []);
  return d;
}

type Tag = "h1" | "h2" | "h3" | "p" | "div";

/**
 * Masked line reveal: each line rises from behind its own mask (105% to 0) with a 3deg
 * skew settling flat. `chars` staggers characters inside each masked line (hero H1).
 * The full sentence is exposed once to assistive tech. Reduced motion (MotionConfig "user")
 * lands on the final frame.
 */
export function MaskLines({
  lines,
  as = "h2",
  className,
  lineClassName,
  chars = false,
  delay = 0,
  play,
  id,
}: {
  lines: string[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  chars?: boolean;
  delay?: number;
  /** Controlled start; when omitted the reveal starts on entering the viewport. */
  play?: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const go = play ?? inView;
  const state = go ? "in" : "out";
  let charIndex = 0;

  const content = (
    <>
      <span className="sr-only">{lines.join(" ")}</span>
      <span ref={ref} aria-hidden className="block">
        {lines.map((line, li) => (
          <span key={li} className={cn("block overflow-hidden pb-[0.12em] -mb-[0.12em]", lineClassName)}>
            {chars ? (
              <span className="block">
                {line.split(" ").map((word, wi, arr) => (
                  <Fragment key={wi}>
                    <span className="inline-block whitespace-nowrap">
                      {Array.from(word).map((ch) => {
                        const ci = charIndex++;
                        return (
                          <motion.span
                            key={ci}
                            className="inline-block origin-bottom-left will-change-transform"
                            initial={{ y: "108%", skewY: 4 }}
                            animate={state === "in" ? { y: "0%", skewY: 0 } : undefined}
                            transition={{ duration: 1.05, ease: EASE, delay: delay + li * 0.06 + ci * 0.016 }}
                          >
                            {ch}
                          </motion.span>
                        );
                      })}
                    </span>
                    {wi < arr.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            ) : (
              <motion.span
                className="block origin-bottom-left will-change-transform"
                initial={{ y: "105%", skewY: 3 }}
                animate={state === "in" ? { y: "0%", skewY: 0 } : undefined}
                transition={{ duration: 1, ease: EASE, delay: delay + li * 0.06 }}
              >
                {line}
              </motion.span>
            )}
          </span>
        ))}
      </span>
    </>
  );
  return createElement(as, { className, id }, content);
}

/** Simple rise for a block of copy (sub-heads, paragraphs), triggered on view or by `play`. */
export function Rise({ children, delay = 0, className, play, y = 24 }: { children: ReactNode; delay?: number; className?: string; play?: boolean; y?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const go = play ?? inView;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={go ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** One digit that rolls up a 0-9 column to its value. */
function RollDigit({ d, go, delay }: { d: number; go: boolean; delay: number }) {
  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-top" aria-hidden>
      <motion.span
        className="flex flex-col"
        initial={{ y: "0em" }}
        animate={go ? { y: `${-d * 1.4}em` } : undefined}
        transition={{ duration: 1.1, ease: EASE, delay }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="block h-[1.4em]">
            {i}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Rolling number (e.g. "01"): each digit spins up to its value on enter. */
export function RollNumber({ value, className, delay = 0 }: { value: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const go = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <span ref={ref} className={cn("inline-flex tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      {Array.from(value).map((c, i) =>
        /\d/.test(c) ? (
          <RollDigit key={i} d={Number(c)} go={go} delay={delay + i * 0.08} />
        ) : (
          <span key={i} aria-hidden>
            {c}
          </span>
        ),
      )}
    </span>
  );
}

/** Section label: "01 / The core", with the index rolling in and a signal dot. */
export function IndexLabel({ index, children, className }: { index?: string; children: string; className?: string }) {
  return (
    <p className={cn("mk-label mk-muted flex items-center gap-3", className)}>
      <span aria-hidden className="inline-block h-[6px] w-[6px] bg-signal" />
      {index ? (
        <>
          <RollNumber value={index} />
          <span aria-hidden>/</span>
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

/** Hairline that draws left to right when it enters. */
export function Rule({ className, delay = 0, vertical = false }: { className?: string; delay?: number; vertical?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const go = useInView(ref, { once: true, margin: "0px 0px -6% 0px" });
  return (
    <motion.div
      ref={ref}
      aria-hidden
      className={cn(vertical ? "w-px origin-top" : "h-px w-full origin-left", "bg-[rgb(var(--mk-line)/0.12)]", className)}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      animate={go ? (vertical ? { scaleY: 1 } : { scaleX: 1 }) : undefined}
      transition={{ duration: 1.3, ease: EASE_IO, delay }}
    />
  );
}

function LitWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="will-change-[opacity]">
      {word}
    </motion.span>
  );
}

/** Scroll-lit copy: each word goes from 18% to full as the block moves through the viewport. */
export function ScrollLit({ text, as = "p", className, offset = ["start 0.85", "end 0.5"] }: { text: string; as?: Tag; className?: string; offset?: [string, string] }) {
  const ref = useRef<HTMLDivElement>(null);
  // motion's offset type is a template-literal union; our strings follow it.
  const { scrollYProgress } = useScroll({ target: ref, offset: offset as never });
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div ref={ref}>
        {createElement(as, { className }, text)}
      </div>
    );
  return (
    <div ref={ref}>
      {createElement(
        as,
        { className },
        <>
          <span className="sr-only">{text}</span>
          <span aria-hidden>
            {words.map((w, i) => (
              <Fragment key={i}>
                <LitWord word={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2) / words.length)]} />{" "}
              </Fragment>
            ))}
          </span>
        </>,
      )}
    </div>
  );
}
