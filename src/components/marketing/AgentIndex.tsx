"use client";
import { useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";
import { AGENT_DETAIL, AGENT_ORDER, AGENT_POINTS } from "@/components/home/content";
import { TextLink } from "./Buttons";
import { IndexLabel, MaskLines, Rise, RollNumber, Rule } from "./motion";

/**
 * Platform index: a sticky list of the eight agents on the left (active one in signal blue as
 * its chapter passes the middle of the viewport), the agent chapters on the right.
 */
export function AgentIndex() {
  const [active, setActive] = useState<string>(AGENT_ORDER[0]!);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.replace("agent-", ""));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of AGENT_ORDER) {
      const el = document.getElementById(`agent-${id}`);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="index-title" className="mk-light mk-section">
      <div className="mk-wrap">
        <IndexLabel index="01">The agents</IndexLabel>
        <MaskLines id="index-title" lines={["Each agent does one job", "and does it well."]} className="mk-display mk-h2 mt-8" />
        <div className="mk-grid mt-20 lg:mt-28">
          <nav aria-label="Agents" className="col-span-12 hidden lg:col-span-4 lg:block">
            <ol className="sticky top-28">
              {AGENT_ORDER.map((id, i) => {
                const on = id === active;
                return (
                  <li key={id}>
                    <a
                      href={`#agent-${id}`}
                      aria-current={on ? "true" : undefined}
                      className={cn(
                        "group flex items-baseline gap-4 border-b border-[rgb(10_11_15/0.12)] py-3 transition-colors duration-300",
                        on ? "text-ink" : "text-[rgb(10_11_15/0.68)] hover:text-ink",
                      )}
                    >
                      <span className="mk-label w-7">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[22px] font-medium tracking-[-0.03em]">{AGENT_DETAIL[id].name}</span>
                      <span aria-hidden className={cn("ml-auto h-[6px] w-[6px] self-center bg-signal transition-transform duration-500", on ? "scale-100" : "scale-0")} />
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            {AGENT_ORDER.map((id, i) => {
              const a = AGENT_DETAIL[id];
              return (
                <article key={id} id={`agent-${id}`} aria-labelledby={`agent-${id}-name`} className="scroll-mt-28 pb-24 last:pb-0 lg:pb-36">
                  <Rule />
                  <div className="flex items-baseline justify-between pt-6">
                    <RollNumber value={String(i + 1).padStart(2, "0")} className="mk-mono text-[clamp(48px,4vw,72px)] leading-none tracking-[-0.04em]" />
                    <p className="mk-label mk-muted">{a.role}</p>
                  </div>
                  <Rise y={18}>
                    <h3 id={`agent-${id}-name`} className="mt-10 text-[clamp(2.4rem,1.4rem+3vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                      {a.name}
                    </h3>
                    <p className="mk-body mk-muted mt-6">{a.detail}</p>
                    <ul className="mt-10 border-t border-[rgb(10_11_15/0.12)]">
                      {AGENT_POINTS[id].map((p) => (
                        <li key={p} className="flex gap-4 border-b border-[rgb(10_11_15/0.12)] py-3.5 text-[15px]">
                          <span aria-hidden className="mt-[9px] h-[5px] w-[5px] shrink-0 bg-ink" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <TextLink href={a.href} className="mt-8">
                      {a.cta}
                    </TextLink>
                  </Rise>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
