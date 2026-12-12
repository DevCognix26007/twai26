import type { Metadata } from "next";
import { PRINCIPLES, SECURITY_ITEMS } from "@/components/home/content";
import { TextLink } from "@/components/marketing/Buttons";
import { FinalCta } from "@/components/marketing/FinalCta";
import { IndexLabel, MaskLines, Rise, RiseNumber, Rule } from "@/components/marketing/motion";
import { PageHero } from "@/components/marketing/PageHero";
import { GITHUB_URL } from "@/components/home/content";

export const metadata: Metadata = {
  title: "Security",
  description: "Broker keys live only on the server, sessions are encrypted in HTTP-only cookies, live orders are opt-in, and the whole platform is open source.",
};

export default function SecurityPage() {
  return (
    <>
      <PageHero label="Security" lines={["Your keys never", "leave the server."]} lead="Credentials stay in server environment variables, sessions stay encrypted, and live order placement stays off until you switch it on.">
        <TextLink href={GITHUB_URL} external>
          Audit the code
        </TextLink>
      </PageHero>
      <section aria-labelledby="sec-title" className="mk-light mk-section">
        <div className="mk-wrap">
          <IndexLabel index="01">Safeguards</IndexLabel>
          <MaskLines id="sec-title" lines={["Six safeguards,", "all in the open."]} className="mk-display mk-h2 mt-8" />
          <ol className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:mt-28 lg:grid-cols-3">
            {SECURITY_ITEMS.map((s, i) => (
              <li key={s.t}>
                <Rule delay={(i % 3) * 0.1} />
                <Rise delay={(i % 3) * 0.08} y={16}>
                  <RiseNumber value={String(i + 1).padStart(2, "0")} className="mk-mono mt-6 text-[clamp(44px,4vw,64px)] leading-none tracking-[-0.04em]" />
                  <h3 className="mt-8 text-[24px] font-medium leading-[1.1] tracking-[-0.03em]">{s.t}</h3>
                  <p className="mk-small mk-muted mt-4 max-w-[40ch]">{s.d}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="pr-title" className="mk-dark mk-section">
        <div className="mk-wrap mk-grid gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <IndexLabel index="02">Principles</IndexLabel>
            <MaskLines id="pr-title" lines={["Discipline is", "the product."]} className="mk-display mk-h2 mt-8" />
          </div>
          <ol className="col-span-12 lg:col-span-6 lg:col-start-7">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="border-b border-[rgb(238_236_230/0.12)] py-8 first:pt-0">
                <Rise y={14} delay={i * 0.05}>
                  <p className="flex items-baseline gap-5">
                    <span className="mk-label mk-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-[24px] font-medium tracking-[-0.03em]">{p.title}</span>
                  </p>
                  <p className="mk-small mk-muted mt-3 pl-[44px]">{p.body}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FinalCta wordmark={false} tone="light" />
    </>
  );
}
