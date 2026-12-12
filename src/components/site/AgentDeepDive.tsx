"use client";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { RollText } from "@/components/motion/RollText";
import { StatusDot, type DotState } from "@/components/ui/StatusDot";
import type { AgentState } from "@/lib/agents";
import { useAgents } from "@/lib/hooks/useAgents";
import { AGENT_DETAIL, AGENT_ORDER, AGENT_POINTS } from "@/components/home/content";

const DOT: Record<AgentState, DotState> = { idle: "idle", processing: "processing", connected: "connected", degraded: "degraded", error: "error", not_configured: "not_configured" };

/** One ledger row per agent, with its live status read from the real subsystem. */
export function AgentDeepDive() {
  const live = useAgents();
  const byId = new Map(live?.agents.map((a) => [a.id, a]) ?? []);
  return (
    <section aria-label="The eight agents" className="border-t border-line">
      <div className="container-site">
        {AGENT_ORDER.map((id, i) => {
          const a = AGENT_DETAIL[id];
          const s = byId.get(id);
          return (
            <Reveal key={id} y={24}>
              <article className="grid gap-6 border-b border-line py-12 sm:py-16 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-1">
                  <span className="label text-fg">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="display text-display-md">{a.name}</h2>
                  <p className="mt-2 text-[15px] font-medium text-fg-secondary">{a.role}</p>
                  <div className="mt-4">{s ? <StatusDot state={DOT[s.state]} /> : <span className="label">Reading status</span>}</div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[17px] leading-relaxed text-fg">{a.detail}</p>
                  <ul className="mt-6 flex flex-col">
                    {AGENT_POINTS[id].map((p) => (
                      <li key={p} className="flex items-baseline gap-3 border-t border-line py-3 text-[14.5px] text-fg-secondary">
                        <span aria-hidden className="h-1 w-1 shrink-0 translate-y-[-3px] rounded-full bg-fg" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={a.href} className="group/roll mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-medium text-fg">
                    <RollText>{a.cta}</RollText>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
