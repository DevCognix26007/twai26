import type { Metadata } from "next";
import { ENGINE_STEPS } from "@/components/home/content";
import { PrimaryCta, TextLink } from "@/components/marketing/Buttons";
import { FinalCta } from "@/components/marketing/FinalCta";
import { IndexLabel, MaskLines, Rise, Rule } from "@/components/marketing/motion";
import { OrderFlow } from "@/components/marketing/OrderFlow";
import { PageHero } from "@/components/marketing/PageHero";

export const metadata: Metadata = {
  title: "Engine",
  description: "Research on real history, rehearse against the live tape in paper, then graduate to live orders through your own broker. One engine, one risk gate.",
};

const LINK = { research: "Open Research", paper: "Paper trade", live: "Broker settings" } as const;

export default function EnginePage() {
  return (
    <>
      <PageHero label="Engine" lines={["Research,", "paper, live."]} lead="From idea to order on one engine. Every step runs on real market data and passes the same risk gate.">
        <PrimaryCta href="/terminal">Open the terminal</PrimaryCta>
      </PageHero>
      {ENGINE_STEPS.map((s, i) => {
        const dark = i % 2 === 1;
        return (
          <section key={s.id} aria-labelledby={`step-${s.id}`} className={`${dark ? "mk-dark" : "mk-light"} mk-section`}>
            <div className="mk-wrap">
              <IndexLabel index={s.index}>{s.title}</IndexLabel>
              <div className="mk-grid mt-10 gap-y-12">
                <div className="col-span-12 lg:col-span-7">
                  <MaskLines id={`step-${s.id}`} as="h2" lines={[s.title]} className="text-[clamp(3.5rem,1rem+9vw,11rem)] font-medium leading-[0.9] tracking-[-0.055em]" />
                  <Rise delay={0.1}>
                    <p className="mt-10 max-w-[22ch] text-[clamp(26px,2.2vw,34px)] font-medium leading-[1.1] tracking-[-0.03em]">{s.kicker}</p>
                  </Rise>
                </div>
                <Rise delay={0.15} className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
                  <p className="mk-body mk-muted">{s.body}</p>
                  <ul className="mt-8">
                    {s.points.map((p) => (
                      <li key={p} className="border-b border-[rgb(var(--mk-line)/0.12)] py-3.5 text-[15px]">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={s.href} className="mt-8">
                    {LINK[s.id]}
                  </TextLink>
                </Rise>
              </div>
            </div>
          </section>
        );
      })}
      <section aria-labelledby="flow-title" className="mk-dark mk-section">
        <div className="mk-wrap">
          <IndexLabel index="04">Order flow</IndexLabel>
          <MaskLines id="flow-title" lines={["Five stations.", "One risk gate."]} className="mk-display mk-h2 mt-8" />
          <Rule className="mt-16" />
          <div className="mt-12">
            <OrderFlow tone="dark" title="Signal to mark" />
          </div>
        </div>
      </section>
      <FinalCta wordmark={false} tone="light" />
    </>
  );
}
