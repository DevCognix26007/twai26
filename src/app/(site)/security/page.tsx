import type { Metadata } from "next";
import { FinalCta } from "@/components/home/FinalCta";
import { GITHUB_URL, SECURITY_ITEMS } from "@/components/home/content";
import { Principles } from "@/components/home/Principles";
import { SectionHeading } from "@/components/home/SectionHeading";
import { SiteButton } from "@/components/home/SiteButton";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Security", description: "How TradingWave AI protects broker credentials and keeps live trading opt-in." };

export default function SecurityPage() {
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Your broker keys never leave the server."
        lead="Credentials stay out of the browser, broker sessions are encrypted, and live orders stay switched off until you turn them on. All of it is open source, so you can verify every line."
      >
        <SiteButton href={GITHUB_URL} size="lg" variant="outline" external>
          Read the source
        </SiteButton>
      </PageHero>
      <section aria-labelledby="sec-title" className="border-t border-line py-24 sm:py-32">
        <div className="container-site">
          <SectionHeading id="sec-title" index="01" eyebrow="Safeguards" title="Six protections, on by default." />
          <RevealGroup className="mt-16 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {SECURITY_ITEMS.map((s, i) => (
              <RevealItem key={s.t} className="border-b border-line py-8 sm:pr-8 lg:[&:nth-child(3n+2)]:px-8 lg:[&:nth-child(3n)]:pl-8">
                <span className="label text-fg">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-6 text-display-sm">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-fg-secondary">{s.d}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
      <Principles index="02" />
      <FinalCta />
    </>
  );
}
