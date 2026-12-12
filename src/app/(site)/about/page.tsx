import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { VALUES } from "@/components/home/content";
import { SectionHeading } from "@/components/home/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BigStatement } from "@/components/site/BigStatement";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "About", description: "Why TradingWave AI exists and what we believe about trading software." };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Calm software for volatile markets."
        lead="We're building the trading terminal we wanted for ourselves: one intelligent core, specialist agents that report honestly, and a path from research to live execution that always runs through a risk check."
      />
      <BigStatement text="Markets reward patience and punish noise. So the software should be quiet, precise and disciplined, and then get out of your way." />
      <section aria-labelledby="values-title" className="py-24 sm:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading id="values-title" index="01" eyebrow="What we believe" title="How we make decisions." />
            </div>
          </div>
          <RevealGroup className="flex flex-col lg:col-span-7" stagger={0.08}>
            {VALUES.map((v, i) => (
              <RevealItem key={v.t} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-9 sm:grid-cols-[4rem_1fr]">
                <span className="label pt-2 text-fg">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display text-display-sm">{v.t}</h3>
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
