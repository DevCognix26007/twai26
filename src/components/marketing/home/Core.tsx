"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/components/ui/cn";
import { AGENT_DETAIL, AGENT_ORDER } from "@/components/home/content";
import { TextLink } from "../Buttons";
import { EASE, IndexLabel, MaskLines, Rise } from "../motion";

const N = AGENT_ORDER.length;
const RING = 40; // ring radius in a 100x100 box

/**
 * The core: an SVG orbit (one ink core, eight agent nodes on a slowly turning ring).
 * Nodes are real buttons; hover, focus or the 2.4s auto-cycle lights one in signal blue,
 * draws its spoke and shows its brief in the panel. The ring turns with a CSS animation
 * (one turn per 120s, nodes counter-rotate to stay upright): compositor only, no JS per frame.
 * Rotation and cycling pause offscreen; reduced motion holds it still.
 */
export function Core() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  // The ring and its counter-rotating nodes are separate CSS animations; lock them to one clock
  // whenever they start or resume so labels stay exactly upright.
  useEffect(() => {
    const el = box.current;
    if (!el || reduce || typeof el.getAnimations !== "function") return;
    const id = requestAnimationFrame(() => {
      const spins = el.getAnimations({ subtree: true }).filter((a) => (a as CSSAnimation).animationName?.startsWith("mk-spin"));
      const t = spins[0]?.currentTime;
      if (t !== null && t !== undefined) for (const a of spins) a.currentTime = t;
    });
    return () => cancelAnimationFrame(id);
  }, [inView, reduce]);

  // Auto-cycle while nobody is pointing at a node.
  useEffect(() => {
    if (held || !inView || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % N), 2400);
    return () => window.clearInterval(id);
  }, [held, inView, reduce]);

  const id = AGENT_ORDER[active]!;
  const agent = AGENT_DETAIL[id];

  return (
    <section id="core" aria-labelledby="core-title" className="mk-light mk-section scroll-mt-20">
      <div className="mk-wrap">
        <div className="mk-grid gap-y-14">
          <div className="col-span-12 flex flex-col lg:col-span-5">
            <IndexLabel index="01">The core</IndexLabel>
            <MaskLines id="core-title" lines={["One core.", "Eight specialists."]} className="mk-display mk-h2 mt-8" />
            <Rise delay={0.15} className="mt-8">
              <p className="mk-body mk-muted max-w-[44ch]">
                The AI Core assigns work, weighs each agent&apos;s view and keeps every decision inside your limits. Each agent does one job and does it well.
              </p>
            </Rise>
            <div className="mt-14 border-t border-[rgb(10_11_15/0.12)] pt-6 lg:mt-auto">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="min-h-[248px]"
                >
                  <p className="mk-label mk-muted flex items-center gap-3">
                    <span className="mk-mono text-ink">{String(active + 1).padStart(2, "0")}</span>
                    <span aria-hidden>/</span>
                    <span>{agent.role}</span>
                  </p>
                  <h3 className="mk-h3 mt-4">{agent.name}</h3>
                  <p className="mk-small mk-muted mt-4 max-w-[46ch]">{agent.detail}</p>
                  <TextLink href={agent.href} className="mt-6">
                    {agent.cta}
                  </TextLink>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            <div
              ref={box}
              className="relative mx-auto aspect-square w-full max-w-[640px] select-none"
              onPointerLeave={() => setHeld(false)}
            >
              <div className={cn("mk-orbit absolute inset-0", !inView && "mk-paused")}>
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <circle cx="50" cy="50" r={RING} fill="none" stroke="rgb(10 11 15 / 0.16)" strokeWidth="0.15" />
                <circle cx="50" cy="50" r={RING - 9} fill="none" stroke="rgb(10 11 15 / 0.08)" strokeWidth="0.12" />
                <g>
                  {AGENT_ORDER.map((a, i) => {
                    const th = ((i * 360) / N - 90) * (Math.PI / 180);
                    const x = 50 + RING * Math.cos(th);
                    const y = 50 + RING * Math.sin(th);
                    const on = i === active;
                    return (
                      <g key={a}>
                        <line x1="50" y1="50" x2={x} y2={y} stroke="rgb(10 11 15 / 0.1)" strokeWidth="0.15" />
                        <line
                          x1="50"
                          y1="50"
                          x2={x}
                          y2={y}
                          stroke="#2E37FF"
                          strokeWidth="0.3"
                          pathLength={1}
                          strokeDasharray="1"
                          style={{ strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset ${on ? 0.7 : 0.3}s cubic-bezier(0.65,0,0.35,1)` }}
                        />
                      </g>
                    );
                  })}
                </g>
                <circle cx="50" cy="50" r="13" fill="#0A0B0F" />
              </svg>
              {AGENT_ORDER.map((a, i) => {
                const on = i === active;
                const th = ((i * 360) / N - 90) * (Math.PI / 180);
                return (
                  <span key={a} className="absolute h-0 w-0" style={{ left: `${50 + RING * Math.cos(th)}%`, top: `${50 + RING * Math.sin(th)}%` }}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={`${AGENT_DETAIL[a].name}: ${AGENT_DETAIL[a].role}`}
                    data-cursor="View"
                    onPointerEnter={() => {
                      setHeld(true);
                      setActive(i);
                    }}
                    onFocus={() => {
                      setHeld(true);
                      setActive(i);
                    }}
                    onBlur={() => setHeld(false)}
                    onClick={() => setActive(i)}
                    className="mk-orbit-node group absolute left-0 top-0 flex flex-col items-center gap-2 p-1"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "block h-3.5 w-3.5 rounded-full border transition-[background-color,border-color,transform] duration-500",
                        on ? "scale-125 border-signal bg-signal" : "border-ink bg-bone group-hover:bg-ink",
                      )}
                    />
                    <span
                      className={cn(
                        "mk-label whitespace-nowrap text-[10px] transition-colors duration-300 sm:text-[11px]",
                        on ? "text-ink" : "text-[rgb(10_11_15/0.68)]",
                      )}
                    >
                      {AGENT_DETAIL[a].name.replace(" AI", "")}
                    </span>
                  </button>
                  </span>
                );
              })}
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="text-center text-[clamp(14px,1.5vw,20px)] font-medium tracking-[-0.03em] text-bone">AI Core</span>
              </div>
            </div>
            <div className="mx-auto mt-10 flex max-w-[640px] flex-col gap-1 bg-ink px-6 py-5 text-bone sm:flex-row sm:items-center sm:justify-between">
              <span className="text-[17px] font-medium tracking-[-0.02em]">Unified Trading Engine</span>
              <span className="mk-label text-bone/70">Research · Paper · Live</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
