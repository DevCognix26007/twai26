import type { Metadata } from "next";
import { GITHUB_URL, VALUES } from "@/components/home/content";
import { PrimaryCta, TextLink } from "@/components/marketing/Buttons";
import { IndexLabel, MaskLines, Rise, RiseNumber, ScrollLit } from "@/components/marketing/motion";
import { PageHero } from "@/components/marketing/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "TradingWave AI is an open-source AI trading desk for crypto, FX and Indian markets, designed in India and deployed close to Mumbai.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        lines={["We build trading tools", "that tell the truth."]}
        lead="TradingWave AI is an open-source AI trading desk for crypto, FX and Indian markets, designed in India and deployed close to Mumbai."
      >
        <TextLink href="/terminal">Open the terminal</TextLink>
        <TextLink href={GITHUB_URL} external>
          Read the source
        </TextLink>
      </PageHero>
      <section aria-labelledby="values-title" className="mk-light mk-section">
        <div className="mk-wrap">
          <IndexLabel index="01">Values</IndexLabel>
          <h2 id="values-title" className="sr-only">
            Values
          </h2>
          <ol className="mt-16 lg:mt-24">
            {VALUES.map((v, i) => (
              <li key={v.t} className="mk-grid gap-y-6 border-t border-[rgb(10_11_15/0.12)] py-14 lg:py-20">
                <div className="col-span-12 flex items-start justify-between lg:col-span-2 lg:block">
                  <RiseNumber value={String(i + 1).padStart(2, "0")} className="mk-mono text-[clamp(32px,2.6vw,44px)] leading-none" />
                </div>
                <div className="col-span-12 lg:col-span-9 lg:col-start-4">
                  <ScrollLit as="h3" text={v.t} offset={["start 0.9", "end 0.6"]} min={0.45} className="text-[clamp(2.5rem,1rem+5.2vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.05em]" />
                  <Rise delay={0.1}>
                    <p className="mk-body mk-muted mt-8">{v.d}</p>
                  </Rise>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="who-title" className="mk-dark mk-section">
        <div className="mk-wrap mk-grid gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <IndexLabel index="02">The desk</IndexLabel>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <MaskLines
              id="who-title"
              lines={["Open source.", "Designed in India."]}
              className="mk-display mk-h2"
            />
            <Rise delay={0.1}>
              <p className="mk-body mk-muted mt-10">
                TradingWave AI is an open-source AI trading desk for crypto, FX and Indian markets. It is designed in India and deployed close to Mumbai.
              </p>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
                <PrimaryCta href={GITHUB_URL} external>
                  Read the source
                </PrimaryCta>
                <TextLink href="/terminal">Open the terminal</TextLink>
              </div>
            </Rise>
          </div>
        </div>
      </section>
    </>
  );
}
