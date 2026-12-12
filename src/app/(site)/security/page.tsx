import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { GITHUB_URL, SECURITY_ITEMS } from "@/components/home/content";
import { Principles } from "@/components/home/Principles";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SiteButton } from "@/components/home/SiteButton";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Security", description: "How TradingWave AI protects broker credentials and keeps live trading opt-in." };

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & trust"
        title="Your keys stay *yours.*"
        lead="Trading software touches money, so trust is engineered in. Credentials never reach the browser, live orders are off until you switch them on, and every line is open to inspection."
      >
        <SiteButton href={GITHUB_URL} size="lg" variant="outline" external>Audit the source</SiteButton>
      </PageHero>
      <section aria-labelledby="sec-title" className="border-t border-line py-24 sm:py-32">
        <div className="container-site">
          <SectionHeading id="sec-title" eyebrow="Safeguards" title="Defaults that *protect* you." />
          <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {SECURITY_ITEMS.map((s) => (
              <RevealItem key={s.t}>
                <Spotlight className="h-full rounded-2xl">
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-surface-1/80 p-7">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-bg text-brand-violet-text">
                      <Icon name="lock" size={17} />
                    </span>
                    <h3 className="mt-8 text-[19px] font-semibold tracking-tight">{s.t}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-fg-secondary">{s.d}</p>
                  </div>
                </Spotlight>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <Principles />
      <FinalCta />
    </>
  );
}
