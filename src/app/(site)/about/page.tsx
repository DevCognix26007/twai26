import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { VALUES } from "@/components/home/content";
import { SectionHeading } from "@/components/home/SectionHeading";
import { StatsBand } from "@/components/home/StatsBand";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BigStatement } from "@/components/site/BigStatement";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "About", description: "Why TradingWave AI exists and what we believe about trading software." };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About TradingWave"
        title="Calm software for *volatile* markets."
        lead="We're building the trading terminal we always wanted: one intelligent core, specialist agents that tell the truth, and a path from research to live execution that never skips the risk check."
      />
      <BigStatement text="Markets reward *patience* and punish noise. So we made software that is quiet, honest and *disciplined*, and gets out of your way." />
      <StatsBand />
      <section aria-labelledby="values-title" className="border-t border-line py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading id="values-title" eyebrow="What we believe" title="Four *commitments.*" />
            </div>
          </div>
          <RevealGroup className="flex flex-col lg:col-span-7" stagger={0.08}>
            {VALUES.map((v, i) => (
              <RevealItem key={v.t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-9 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr]">
                <span className="num pt-1 text-[13px] text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-display-sm font-semibold">{v.t}</h3>
                  <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-fg-secondary">{v.d}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
