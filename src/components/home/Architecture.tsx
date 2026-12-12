"use client";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { useReduced } from "@/components/motion/useReduced";
import { cn } from "@/components/ui/cn";
import { StatusDot, type DotState } from "@/components/ui/StatusDot";
import type { AgentState } from "@/lib/agents";
import { useAgents } from "@/lib/hooks/useAgents";
import { AGENT_DETAIL, AGENT_ORDER } from "./content";
import { SectionHeading } from "./SectionHeading";

const DOT: Record<AgentState, DotState> = { idle: "idle", processing: "processing", connected: "connected", degraded: "degraded", error: "error", not_configured: "not_configured" };

const STEPS = [
  { name: "TradingWave AI Core", role: "Central intelligence and orchestration", detail: "Routes every task to the right specialist, merges their output and keeps one consistent view of markets, strategies and risk." },
  ...AGENT_ORDER.map((id) => ({ name: AGENT_DETAIL[id].name, role: AGENT_DETAIL[id].role, detail: AGENT_DETAIL[id].detail })),
  { name: "Unified Trading Engine", role: "Research · Paper Trading · Live Execution", detail: "One engine runs the same strategy and the same limits in research, on the paper book and live through your broker." },
];

/**
 * Section 02: the product diagram, faithful to the brief (navy core, eight agents in two
 * columns, forest-green engine). On large screens the diagram pins and lights up part by
 * part as you scroll, with the caption following; on small screens it simply reveals.
 */
export function Architecture({ index = "02" }: { index?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const [step, setStep] = useState(reduce ? STEPS.length - 1 : 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    setStep(Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length * 1.05))));
  });
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const live = useAgents();
  const byId = new Map(live?.agents.map((a) => [a.id, a]) ?? []);
  const cur = STEPS[step]!;

  const diagram = (pinned: boolean) => (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "rounded-lg bg-tier-core px-6 py-7 text-center text-tier-on transition-[opacity,transform] duration-700 ease-out-expo sm:py-9",
          
        )}
      >
        <p className="text-[clamp(1.1rem,0.9rem+0.9vw,1.6rem)] font-semibold uppercase tracking-[0.02em]">TradingWave AI Core</p>
        <p className="mt-1.5 text-[14px] text-tier-on-muted">Central intelligence and orchestration</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {AGENT_ORDER.map((id, i) => {
          const a = AGENT_DETAIL[id];
          const on = !pinned || step >= i + 1;
          const isCur = pinned && step === i + 1;
          const s = byId.get(id);
          return (
            <Link
              key={id}
              href={a.href}
              className={cn(
                "group flex flex-col rounded-lg border px-4 py-4 transition-[opacity,border-color,background-color,transform] duration-700 ease-out-expo sm:px-5 sm:py-5",
                on ? "border-line-strong bg-surface-1 opacity-100" : "border-line bg-surface-2/40 opacity-60",
                isCur && "-translate-y-0.5 border-fg",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-semibold tracking-tight sm:text-[17px]">{a.name}</span>
                {s ? <StatusDot state={DOT[s.state]} showLabel={false} /> : null}
              </span>
              <span className="mt-1 text-[13px] text-fg-secondary sm:text-[14px]">{a.role}</span>
            </Link>
          );
        })}
      </div>
      <Link
        href="/engine"
        className={cn(
          "block rounded-lg bg-tier-engine px-6 py-7 text-center text-tier-on transition-opacity duration-700 ease-out-expo sm:py-9",
          pinned && step < STEPS.length - 1 ? "opacity-60" : "opacity-100",
        )}
      >
        <p className="text-[clamp(1.1rem,0.9rem+0.9vw,1.6rem)] font-semibold uppercase tracking-[0.02em]">Unified Trading Engine</p>
        <p className="mt-1.5 text-[14px] text-tier-on-muted">Research · Paper Trading · Live Execution</p>
      </Link>
    </div>
  );

  return (
    <section id="agents" aria-labelledby="agents-title" className="scroll-mt-20 border-t border-line">
      {/* Large screens: pinned, scroll-driven */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: reduce ? "auto" : "320vh" }}>
        <div className={cn("flex items-center", !reduce && "sticky top-0 h-dvh")}>
          <div className="container-site grid grid-cols-12 gap-12 py-20">
            <div className="col-span-5 flex flex-col">
              <SectionHeading index={index} eyebrow="System" id="agents-title" title="One core, eight agents, one engine." />
              <div className="mt-12 border-t border-line pt-6" aria-live="polite">
                <p className="label">
                  <span className="text-fg">{String(step + 1).padStart(2, "0")}</span> / {String(STEPS.length).padStart(2, "0")}
                </p>
                <motion.div key={step} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                  <h3 className="display mt-4 text-display-md">{cur.name}</h3>
                  <p className="mt-2 text-[15px] font-medium text-fg-secondary">{cur.role}</p>
                  <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-fg-secondary">{cur.detail}</p>
                </motion.div>
              </div>
              <div className="mt-10 h-px w-full bg-line">
                <motion.div className="h-px origin-left bg-fg" style={{ scaleX: rail }} />
              </div>
            </div>
            <div className="col-span-7">
              {diagram(true)}
            </div>
          </div>
        </div>
      </div>

      {/* Small screens: stacked */}
      <div className="py-24 lg:hidden">
        <div className="container-site">
          <SectionHeading index={index} eyebrow="System" id="agents-title-sm" title="One core, eight agents, one engine." lead="A central intelligence routes work to eight specialists. All of them run on one engine." />
          <Reveal y={24} className="mt-12">
            {diagram(false)}
          </Reveal>
          <RevealGroup className="mt-12 flex flex-col">
            {STEPS.map((s) => (
              <RevealItem key={s.name} className="border-t border-line py-6">
                <h3 className="text-[17px] font-semibold">{s.name}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg-secondary">{s.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
