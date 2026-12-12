"use client";
import Link from "next/link";
import { AgentGlyph } from "@/components/common/AgentGlyph";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { Icon } from "@/components/ui/Icon";
import { StatusDot, type DotState } from "@/components/ui/StatusDot";
import type { AgentState } from "@/lib/agents";
import { useAgents } from "@/lib/hooks/useAgents";
import { AGENT_DETAIL, AGENT_ORDER, AGENT_POINTS } from "@/components/home/content";

const DOT: Record<AgentState, DotState> = { idle: "idle", processing: "processing", connected: "connected", degraded: "degraded", error: "error", not_configured: "not_configured" };

/** One editorial row per agent, with its live status read from the real subsystem. */
export function AgentDeepDive() {
  const live = useAgents();
  const byId = new Map(live?.agents.map((a) => [a.id, a]) ?? []);
  return (
    <section aria-label="The eight agents" className="py-20 sm:py-28">
      <div className="container-site flex flex-col gap-4">
        {AGENT_ORDER.map((id, i) => {
          const a = AGENT_DETAIL[id];
          const s = byId.get(id);
          return (
            <Reveal key={id} y={28}>
              <Spotlight className="rounded-2xl">
                <article className="grid gap-8 rounded-2xl border border-line bg-surface-1/80 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
                  <div className="flex items-start gap-5 lg:col-span-5">
                    <span className="num pt-2 text-[13px] text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <AgentGlyph id={id} size={44} />
                      <h2 className="mt-6 text-display-md font-semibold">{a.name}</h2>
                      <p className="mt-2 text-[16px] text-fg-secondary">{a.role}</p>
                      <div className="mt-5">{s ? <StatusDot state={DOT[s.state]} /> : <span className="eyebrow">Reading status…</span>}</div>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <p className="text-lead text-fg-secondary">{a.detail}</p>
                    <ul className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                      {AGENT_POINTS[id].map((p) => (
                        <li key={p} className="bg-bg p-4 text-[13.5px] leading-relaxed text-fg">
                          <Icon name="check" size={14} className="mb-2 text-brand-violet-text" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link href={a.href} className="link-underline mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-fg">
                      {a.cta}
                      <Icon name="arrowUpRight" size={14} />
                    </Link>
                  </div>
                </article>
              </Spotlight>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
