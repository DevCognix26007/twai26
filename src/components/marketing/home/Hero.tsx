"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PrimaryCta, TextLink } from "../Buttons";
import { EASE, MaskLines, useIntroDelay } from "../motion";
import { WaveField } from "../WaveField";

const FACTS = ["8 specialist agents", "1 orchestrating core", "0 simulated prices"];

/**
 * Hero: the wave field full-bleed behind a pinned stage. Scrolling through the pin calms the
 * field into one signal line while the copy lifts away.
 */
export function Hero() {
  const wrap = useRef<HTMLElement>(null);
  const delay = useIntroDelay();
  const ready = delay !== null;
  const d = delay ?? 0;
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const opacity = useTransform(scrollYProgress, [0.12, 1], [1, 0.14]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <section ref={wrap} aria-labelledby="hero-title" className="mk-dark relative h-[145svh] motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        {ready ? <WaveField convergeRef={wrap} bloomDelay={d * 1000} horizon={0.66} horizonMobile={0.74} focus={0.6} /> : null}
        <motion.div style={{ opacity, y }} className="relative z-10 flex h-full flex-col">
          <div className="mk-wrap flex flex-1 flex-col pt-[clamp(100px,16vh,176px)]">
            <motion.p
              className="mk-label mk-muted flex items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.9, ease: EASE, delay: d }}
            >
              <span aria-hidden className="inline-block h-[6px] w-[6px] bg-signal" />
              AI trading desk · Built in India
            </motion.p>
            <MaskLines
              as="h1"
              id="hero-title"
              chars
              play={ready}
              delay={d + 0.05}
              lines={["Markets are noise.", "We built a desk that", "hears the signal."]}
              className="mk-display mk-h1 mt-5 max-w-[15ch] sm:mt-7 lg:max-w-none"
            />
            <div className="mt-8 grid gap-7 pb-8 sm:mt-10 sm:pb-10 lg:mt-12 lg:grid-cols-12 lg:items-end">
              <motion.p
                className="mk-body mk-muted lg:col-span-6"
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 1, ease: EASE, delay: d + 0.55 }}
              >
                One AI core directs eight specialist agents that research, rehearse and execute on a single engine. Real market data, paper trading by default, and your own broker when you are ready.
              </motion.p>
              <motion.div
                className="flex flex-wrap items-center gap-x-8 gap-y-5 lg:col-span-6 lg:col-start-7 lg:justify-end xl:col-span-5 xl:col-start-8"
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 1, ease: EASE, delay: d + 0.68 }}
              >
                <PrimaryCta href="/terminal">Open the terminal</PrimaryCta>
                <TextLink href="#core">See how it works</TextLink>
              </motion.div>
            </div>
          </div>
          <motion.div
            className="relative bg-ink"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: d + 0.8 }}
          >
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
