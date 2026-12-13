"use client";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AGENT_DETAIL, AGENT_ORDER, AGENT_POINTS } from "@/components/home/content";
import { TextLink } from "../Buttons";
import { IndexLabel, MaskLines, RiseNumber, Rule } from "../motion";

const TOTAL = AGENT_ORDER.length;
const PAN_END = 0.94;
/** Scroll px per px of sideways travel (1 = one to one). Below 1 the pan moves faster than the scroll. */
const PAN_RATE = 0.7;

function Card({ i }: { i: number }) {
  const id = AGENT_ORDER[i]!;
  const a = AGENT_DETAIL[id];
  return (
    <article
      aria-labelledby={`agent-${id}`}
      className="grid shrink-0 grid-rows-[auto_auto_1fr_auto] border border-[rgb(238_236_230/0.12)] p-7 sm:p-9 lg:p-10 [.mk-rail_&]:min-h-[min(56svh,560px)] [.mk-rail_&]:w-[34vw] [.mk-rail_&]:min-w-[420px] [.mk-rail_&]:max-w-[600px]"
    >
      <div className="h-[clamp(48px,4vw,72px)]">
        <RiseNumber value={String(i + 1).padStart(2, "0")} className="mk-mono text-[clamp(48px,4vw,72px)] leading-none tracking-[-0.04em]" />
      </div>
      <div className="pt-8">
        <p className="mk-label mk-muted">{a.role}</p>
        <h3 id={`agent-${id}`} className="mt-3 text-[clamp(34px,3vw,44px)] font-medium leading-[1] tracking-[-0.04em]">
          {a.name}
        </h3>
      </div>
      <div className="pt-5">
        <p className="mk-small mk-muted max-w-[44ch] [.mk-rail_&]:min-h-[4.65em]">{a.detail}</p>
        <Rule className="mt-6" />
        <ul>
          {AGENT_POINTS[id].map((p) => (
            <li key={p} className="border-b border-[rgb(238_236_230/0.12)] py-2.5 text-[14px] leading-snug">
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-6">
        <TextLink href={a.href}>{a.cta}</TextLink>
      </div>
    </article>
  );
}

/**
 * Agents: on lg+ the section pins and the row of eight cards travels sideways with the
 * scroll (progress rail and counter). Below lg it is a plain vertical stack.
 */
export function Agents() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [wide, setWide] = useState(false);
  const counter = useRef<HTMLSpanElement>(null);
  const lastCount = useRef(1);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useMotionValue(0);
  const rail = useTransform(scrollYProgress, [0, PAN_END], [0, 1]);

  // The pan finishes a little before the pin releases, so the last card rests in frame.
  const pan = (p: number) => (wide ? -Math.min(1, p / PAN_END) * dist : 0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    x.set(pan(p));
    // The counter is written straight to the DOM: no React render per scroll frame.
    const c = Math.min(TOTAL, Math.max(1, Math.round(Math.min(1, p / PAN_END) * (TOTAL - 1)) + 1));
    if (c !== lastCount.current && counter.current) {
      lastCount.current = c;
      counter.current.textContent = String(c).padStart(2, "0");
    }
  });
  useEffect(() => {
    x.set(wide ? -Math.min(1, scrollYProgress.get() / PAN_END) * dist : 0);
  }, [wide, dist, x, scrollYProgress]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      setWide(mq.matches);
      const t = track.current;
      const box = t?.parentElement;
      const last = t?.lastElementChild as HTMLElement | null | undefined;
      if (t && box && last) {
        // Untransformed geometry: the last card's right edge plus the right gutter, against
        // the visible container (clientWidth excludes the scrollbar).
        const gutter = parseFloat(getComputedStyle(t).paddingRight) || 0;
        setDist(Math.max(0, Math.ceil(last.offsetLeft + last.offsetWidth + gutter - box.clientWidth)));
      }
    };
    measure();
    void document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      ref={outer}
      aria-labelledby="agents-title"
      className="mk-dark relative"
      style={wide ? { height: `calc(100svh + ${Math.ceil((dist * PAN_RATE) / PAN_END)}px)` } : undefined}
    >
      <div className={wide ? "sticky top-0 flex h-[100svh] flex-col justify-center gap-[clamp(28px,5vh,56px)] overflow-hidden pb-[clamp(20px,4vh,48px)] pt-[clamp(80px,10vh,112px)]" : "mk-section"}>
        <div className="mk-wrap flex items-end justify-between gap-8">
          <div>
            <IndexLabel index="02">The agents</IndexLabel>
            <MaskLines id="agents-title" lines={["Eight jobs.", "One standard."]} className="mk-display mt-5 text-[clamp(2.5rem,1rem+3.6vw,4.75rem)]" />
          </div>
          {wide ? (
            <div className="hidden w-[min(28vw,360px)] shrink-0 pb-2 lg:block">
              <p className="mk-label flex justify-between">
                <span className="tabular-nums">
                  <span ref={counter}>{String(lastCount.current).padStart(2, "0")}</span>
                  <span className="mk-muted">/{String(TOTAL).padStart(2, "0")}</span>
                </span>
                <span className="mk-muted">Scroll</span>
              </p>
              <div className="relative mt-3 h-px bg-[rgb(238_236_230/0.12)]">
                <motion.div style={{ scaleX: rail }} className="absolute inset-0 origin-left bg-signal" />
              </div>
            </div>
          ) : null}
        </div>
        <div className={wide ? "mk-rail relative w-full" : "mt-14"}>
          <motion.div
            ref={track}
            style={{ x }}
            className={wide ? "flex w-max flex-row gap-5 px-[var(--mk-gutter)] will-change-transform" : "flex flex-col gap-5 px-[var(--mk-gutter)]"}
          >
            {AGENT_ORDER.map((id, i) => (
              <Card key={id} i={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
