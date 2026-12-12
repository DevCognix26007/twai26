"use client";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AGENT_DETAIL, AGENT_ORDER, AGENT_POINTS } from "@/components/home/content";
import { TextLink } from "../Buttons";
import { IndexLabel, MaskLines, RollNumber, Rule } from "../motion";

const TOTAL = AGENT_ORDER.length;

function Card({ i }: { i: number }) {
  const id = AGENT_ORDER[i]!;
  const a = AGENT_DETAIL[id];
  return (
    <article
      aria-labelledby={`agent-${id}`}
      className="flex shrink-0 flex-col border border-[rgb(238_236_230/0.12)] p-7 sm:p-9 lg:p-10 [.mk-rail_&]:min-h-[min(56svh,620px)] [.mk-rail_&]:w-[34vw] [.mk-rail_&]:min-w-[420px] [.mk-rail_&]:max-w-[600px]"
    >
      <div className="flex items-start justify-between">
        <RollNumber value={String(i + 1).padStart(2, "0")} className="mk-mono text-[clamp(48px,4vw,72px)] leading-none tracking-[-0.04em]" />
        <span aria-hidden className="mt-3 h-[6px] w-[6px] bg-signal" />
      </div>
      <div className="mt-auto pt-8">
        <p className="mk-label mk-muted">{a.role}</p>
        <h3 id={`agent-${id}`} className="mt-3 text-[clamp(34px,3vw,44px)] font-medium leading-[1] tracking-[-0.04em]">
          {a.name}
        </h3>
        <p className="mk-small mk-muted mt-5 max-w-[44ch]">{a.detail}</p>
        <Rule className="mt-6" />
        <ul>
          {AGENT_POINTS[id].map((p) => (
            <li key={p} className="border-b border-[rgb(238_236_230/0.12)] py-2.5 text-[14px] leading-snug">
              {p}
            </li>
          ))}
        </ul>
        <TextLink href={a.href} className="mt-6">
          {a.cta}
        </TextLink>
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
  const [count, setCount] = useState(1);
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const x = useMotionValue(0);
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    x.set(wide ? -p * dist : 0);
    setCount(Math.min(TOTAL, Math.max(1, Math.round(p * (TOTAL - 1)) + 1)));
  });
  useEffect(() => {
    x.set(wide ? -scrollYProgress.get() * dist : 0);
  }, [wide, dist, x, scrollYProgress]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      setWide(mq.matches);
      const t = track.current;
      if (t) setDist(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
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
      style={wide ? { height: `calc(100svh + ${dist}px)` } : undefined}
    >
      <div className={wide ? "sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[clamp(72px,9vh,112px)]" : "mk-section"}>
        <div className="mk-wrap flex items-end justify-between gap-8">
          <div>
            <IndexLabel index="02">The agents</IndexLabel>
            <MaskLines id="agents-title" lines={["Eight jobs.", "One standard."]} className="mk-display mt-6 text-[clamp(2.5rem,1rem+3.6vw,4.75rem)]" />
          </div>
          {wide ? (
            <div className="hidden w-[min(28vw,360px)] shrink-0 pb-2 lg:block">
              <p className="mk-label flex justify-between">
                <span className="tabular-nums">
                  {String(count).padStart(2, "0")}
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
        <div className={wide ? "mk-rail mt-auto pb-[clamp(24px,5vh,64px)]" : "mt-14"}>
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
