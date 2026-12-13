"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PrimaryCta, TextLink } from "../Buttons";
import { MaskLines, Rise } from "../motion";
import { WaveField } from "../WaveField";

/**
 * Milliseconds until the field should bloom: just as the first-visit intro lifts, else at once.
 * The canvas mounts on the first idle moment after hydration (at most 450ms later), so its
 * first frames never compete with hydration for the main thread.
 */
function useBloomDelay(): number | null {
  const [d, setD] = useState<number | null>(null);
  useEffect(() => {
    const root = document.documentElement;
    const at = Number(root.getAttribute("data-intro-at") || 0);
    const intro = root.classList.contains("mk-intro-d") && at > 0;
    const go = () => setD(intro ? Math.max(40, 340 - (Date.now() - at)) : 40);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(go, { timeout: 450 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(go, 60);
    return () => window.clearTimeout(t);
  }, []);
  return d;
}

const FACTS = ["8 specialist agents", "1 orchestrating core", "0 simulated prices"];

/**
 * Hero: the wave field full-bleed behind a pinned stage. Scrolling through the pin calms the
 * field into one signal line while the copy lifts away. The copy is in the HTML and its
 * entrance is pure CSS from first paint (no wait for hydration); only the canvas mounts in JS.
 */
export function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const bloom = useBloomDelay();
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const opacity = useTransform(scrollYProgress, [0.12, 1], [1, 0.14]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section ref={wrap} aria-labelledby="hero-title" className="mk-dark relative h-[130svh] motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        {bloom !== null ? <WaveField convergeRef={wrap} bloomDelay={bloom} horizon={0.66} horizonMobile={0.74} focus={0.6} /> : null}
        <motion.div style={{ opacity, y }} className="relative z-10 flex h-full flex-col">
          <div className="mk-wrap flex flex-1 flex-col pt-[clamp(100px,16vh,176px)]">
            <Rise auto y={12}>
              <p className="mk-label mk-muted flex items-center gap-3">
                <span aria-hidden className="inline-block h-[6px] w-[6px] bg-signal" />
                AI trading desk · Built in India
              </p>
            </Rise>
            <MaskLines
              as="h1"
              id="hero-title"
              words
              auto
              delay={0.05}
              lines={["Markets are noise.", "We built a desk that", "hears the signal."]}
              className="mk-display mk-h1 mt-5 max-w-[15ch] sm:mt-7 lg:max-w-none"
            />
            <div className="mt-8 grid gap-7 pb-8 sm:mt-10 sm:pb-10 lg:mt-12 lg:grid-cols-12 lg:items-end">
              <Rise auto y={18} delay={0.32} className="lg:col-span-6">
                <p className="mk-body mk-muted">
                  One AI core directs eight specialist agents that research, rehearse and execute on a single engine. Real market data, paper trading by default, and your own broker when you are ready.
                </p>
              </Rise>
              <Rise
                auto
                y={18}
                delay={0.42}
                className="flex flex-wrap items-center gap-x-8 gap-y-5 lg:col-span-6 lg:col-start-7 lg:justify-end xl:col-span-5 xl:col-start-8"
              >
                <PrimaryCta href="/terminal">Open the terminal</PrimaryCta>
                <TextLink href="#core">See how it works</TextLink>
              </Rise>
            </div>
          </div>
          <div className="mk-fade-auto relative bg-ink" style={{ "--d": "0.5s" } as React.CSSProperties}>
            <div className="mk-rule" />
            <div className="mk-wrap flex items-stretch">
              <ul className="grid flex-1 grid-cols-3 sm:flex">
                {FACTS.map((f) => (
                  <li
                    key={f}
                    className="mk-label flex flex-col gap-1 border-[rgb(238_236_230/0.12)] py-4 pr-3 text-[11px] sm:flex-row sm:items-center sm:gap-3 sm:py-5 sm:pr-8 sm:text-[12px] [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-3 sm:[&:not(:first-child)]:pl-8"
                  >
                    <span className="mk-mono text-[15px] text-bone sm:text-[12px]">{f.split(" ")[0]}</span>
                    <span className="mk-muted">{f.split(" ").slice(1).join(" ")}</span>
                  </li>
                ))}
              </ul>
              <div className="hidden items-center gap-3 border-l border-[rgb(238_236_230/0.12)] pl-8 sm:flex">
                <span className="mk-label mk-muted">Scroll</span>
                <span aria-hidden className="relative block h-8 w-px overflow-hidden bg-[rgb(238_236_230/0.12)]">
                  <span className="mk-cue absolute inset-0 bg-bone" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
