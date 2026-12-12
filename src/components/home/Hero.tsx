import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Dateline } from "./Dateline";
import { PriceWave } from "./PriceWave";
import { SiteButton } from "./SiteButton";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-24 sm:pt-28">
      <div className="container-site">
        <Reveal y={6} duration={0.7}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <span className="label">Multi-asset trading intelligence</span>
            <Dateline />
          </div>
        </Reveal>
        <SplitText
          as="h1"
          id="hero-title"
          text="An AI trading desk that thinks before it trades."
          className="display mt-12 max-w-[15ch] text-display-2xl sm:mt-16"
          delay={0.15}
          stagger={0.06}
        />
        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.7} y={14} className="lg:col-span-6">
            <p className="max-w-xl text-lead text-fg-secondary">
              One AI core and eight specialist agents research, rehearse and execute across crypto, FX and Indian markets. Live prices from Binance, the ECB and
              your own broker. Paper trading until you decide otherwise.
            </p>
          </Reveal>
          <Reveal delay={0.85} y={14} className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <SiteButton href="/terminal" size="lg">
              Open the terminal
            </SiteButton>
            <SiteButton href="/platform" size="lg" variant="outline" icon={null}>
              How it works
            </SiteButton>
          </Reveal>
        </div>
      </div>
      <div className="mt-14 sm:mt-20">
        <PriceWave />
      </div>
    </section>
  );
}
