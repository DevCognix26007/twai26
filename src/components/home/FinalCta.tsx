import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { GITHUB_URL } from "./content";
import { GradientOrb } from "./GradientOrb";
import { SiteButton } from "./SiteButton";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line py-28 sm:py-40">
      <GradientOrb flow={false} className="bottom-[-30vw] right-[-20vw] aspect-square w-[60vw] opacity-90 lg:bottom-[-22vw] lg:right-[-10vw] lg:w-[38vw]" />
      <div className="container-site relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal y={8}>
            <p className="label">Start in paper</p>
          </Reveal>
          <SplitText as="h2" id="cta-title" text="Open the terminal and test an idea on today's market." className="display mt-6 max-w-[18ch] text-display-xl" />
        </div>
        <Reveal delay={0.3} y={12} className="lg:col-span-4">
          <p className="max-w-sm text-[16px] leading-relaxed text-fg-secondary">No account and no keys. Crypto and FX load live, and every order is paper until you connect a broker.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteButton href="/terminal" size="lg">
              Open the terminal
            </SiteButton>
            <SiteButton href={GITHUB_URL} size="lg" variant="outline" external icon={null}>
              Source code
            </SiteButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
