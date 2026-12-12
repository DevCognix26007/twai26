import type { Metadata } from "next";
import { EngineStory } from "@/components/home/EngineStory";
import { FinalCta } from "@/components/home/FinalCta";
import { ORDER_FLOW } from "@/components/home/content";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SiteButton } from "@/components/home/SiteButton";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Engine", description: "The Unified Trading Engine: research, paper trading and live execution on the same rules and real prices." };

export default function EnginePage() {
  return (
    <>
      <PageHero
        eyebrow="Unified trading engine"
        title="From idea to order, *unchanged.*"
        lead="One engine runs your strategy in research, on the paper book and live through your broker. Same rules, same limits, same real prices. Only the risk changes."
      >
        <SiteButton href="/backtest" size="lg">Run a backtest</SiteButton>
      </PageHero>
      <EngineStory />
      <section aria-labelledby="flow-title" className="border-t border-line py-24 sm:py-32">
        <div className="container-site">
          <SectionHeading id="flow-title" eyebrow="Order lifecycle" title="Five steps. *No* shortcuts." lead="Every order, paper or live, travels the same path, and the risk gate is never optional." />
          <RevealGroup className="relative mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5" stagger={0.09}>
            {ORDER_FLOW.map((s, i) => (
              <RevealItem key={s.k} className="group relative flex min-h-[220px] flex-col bg-surface-1 p-6 transition-colors duration-slow hover:bg-surface-2/70">
                <span className="num text-[12px] text-fg-muted">{s.k}</span>
                <h3 className={i === 1 ? "mt-auto text-display-sm font-semibold text-brand-violet-text" : "mt-auto text-display-sm font-semibold"}>{s.t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-fg-secondary">{s.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
