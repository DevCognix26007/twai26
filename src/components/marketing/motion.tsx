import { createElement, Fragment, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/components/ui/cn";

export { ScrollLit } from "./ScrollLit";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.65, 0, 0.35, 1] as const;

/**
 * Reveal primitives. These are plain markup plus CSS (globals.css, "Reveals"): no React state,
 * no per-element observers and no hydration work. One shared IntersectionObserver
 * (RevealObserver in the site layout) sets `data-in` on every `[data-reveal]` element as it
 * enters. The hidden start state only applies once `html.mk-js` is set (inline script before
 * paint), is dropped again if the observer never boots, and never applies under reduced motion,
 * so the content is always in the HTML and always ends up visible.
 *
 * `auto` reveals (above-the-fold headlines) are pure CSS animations that start at first paint,
 * so the hero copy never waits for JavaScript.
 */

type Tag = "h1" | "h2" | "h3" | "p" | "div";
type Vars = CSSProperties & Record<`--${string}`, string | number>;

const s = (v: number) => `${Math.round(v * 1000) / 1000}s`;

/**
 * Masked line reveal: each line rises from behind its own mask (105% to 0) with a 3deg skew
 * settling flat. `words` staggers the words inside each masked line (lighter than per-character
 * spans). `auto` plays on first paint (CSS animation) instead of on entering the viewport.
 * The full sentence is exposed once to assistive tech.
 */
export function MaskLines({
  lines,
  as = "h2",
  className,
  lineClassName,
  words = false,
  auto = false,
  delay = 0,
  id,
}: {
  lines: string[];
  as?: Tag;
  className?: string;
  lineClassName?: string;
  words?: boolean;
  auto?: boolean;
  delay?: number;
  id?: string;
}) {
  let wordIndex = 0;
  const content = (
    <>
      <span className="mk-roll-dup sr-only select-none">{lines.join(" ")}</span>
      <span aria-hidden className={cn("block", auto && "mk-auto")} data-reveal={auto ? undefined : "mask"}>
        {lines.map((line, li) => (
          <span key={li} className={cn("block overflow-hidden pb-[0.12em] -mb-[0.12em]", lineClassName)}>
            {words ? (
              <span className="block">
                {line.split(" ").map((word, wi, arr) => {
                  const d = delay + li * 0.06 + wordIndex++ * 0.045;
                  return (
                    <Fragment key={wi}>
                      <span className="mk-mw" style={{ "--d": s(d) } as Vars}>
                        {word}
                      </span>
                      {wi < arr.length - 1 ? " " : null}
                    </Fragment>
                  );
                })}
              </span>
            ) : (
              <span className="mk-ml" style={{ "--d": s(delay + li * 0.06) } as Vars}>
                {line}
              </span>
            )}
          </span>
        ))}
      </span>
    </>
  );
  return createElement(as, { className, id }, content);
}

/** Simple rise for a block of copy (sub-heads, paragraphs), on entering the viewport or on first paint (`auto`). */
export function Rise({ children, delay = 0, className, y = 24, auto = false }: { children: ReactNode; delay?: number; className?: string; y?: number; auto?: boolean }) {
  return (
    <div
      className={cn(auto ? "mk-rise-auto" : "mk-rise", className)}
      data-reveal={auto ? undefined : "rise"}
      style={{ "--d": s(delay), "--y": `${y}px` } as Vars}
    >
      {children}
    </div>
  );
}

/**
 * Index number reveal (e.g. "03"): the final number is always the text, so it never shows
 * wrong digits and reads correctly without JS. Once in view it rises once through a mask.
 */
export function RiseNumber({ value, className, delay = 0 }: { value: string; className?: string; delay?: number }) {
  return (
    <span className={cn("mk-rise-num tabular-nums", className)} data-reveal="num">
      <span style={delay ? ({ "--d": s(delay) } as Vars) : undefined}>{value}</span>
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
          <RiseNumber value={index} />
          <span aria-hidden>/</span>
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}

/** Hairline that draws left to right (or top to bottom) when it enters. */
export function Rule({ className, delay = 0, vertical = false }: { className?: string; delay?: number; vertical?: boolean }) {
  return (
    <div
      aria-hidden
      data-reveal="rule"
      className={cn("mk-rule-draw", vertical ? "w-px origin-top" : "h-px w-full origin-left", "bg-[rgb(var(--mk-line)/0.12)]", className)}
      data-axis={vertical ? "y" : "x"}
      style={delay ? ({ "--d": s(delay) } as Vars) : undefined}
    />
  );
}
