import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Dateline } from "./Dateline";
import { GradientOrb } from "./GradientOrb";
import { OrbParallax } from "./OrbParallax";
import { Magnetic } from "@/components/motion/Magnetic";
import { PriceWave } from "./PriceWave";
import { SiteButton } from "./SiteButton";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-24 sm:pt-28">
      <OrbParallax className="pointer-events-none absolute right-[-45vw] top-[64vh] aspect-square w-[115vw] sm:right-[-30vw] sm:top-[42vh] sm:w-[80vw] lg:right-[-14vw] lg:top-[-4vh] lg:w-[min(64vw,960px)]">
        <GradientOrb className="orb-sunrise inset-0" />
      </OrbParallax>
      <div className="container-site relative z-10">
        <Reveal y={6} duration={0.7}>
          <div className="relative flex max-w-[46rem] flex-wrap items-center justify-between gap-3 pb-4">
            <span aria-hidden className="hairline-draw absolute inset-x-0 bottom-0 h-px bg-line" />
            <span className="label">Multi-asset trading intelligence</span>
            <Dateline />
          </div>
        </Reveal>
        <SplitText
          as="h1"
          id="hero-title"
          text="An AI desk that thinks before it trades."
          className="display tracking-settle mt-12 max-w-[10ch] text-display-2xl sm:mt-16"
          by="char"
          delay={0.35}
          stagger={0.026}
        />
        <div className="mt-10 flex max-w-xl flex-col gap-8 sm:mt-12">
          <Reveal delay={1.2} y={14}>
            <p className="max-w-xl text-lead text-fg-secondary">
              One AI core and eight specialist agents research, rehearse and execute across crypto, FX and Indian markets. Live prices from Binance, the ECB and
              your own broker. Paper trading until you decide otherwise.
            </p>
          </Reveal>
          <Reveal delay={1.35} y={14} className="flex flex-wrap gap-3">
            <Magnetic>
              <SiteButton href="/terminal" size="lg">
                Open the terminal
              </SiteButton>
            </Magnetic>
            <SiteButton href="/platform" size="lg" variant="outline" icon={null}>
              How it works
            </SiteButton>
          </Reveal>
        </div>
      </div>
      <div className="relative z-10 mt-14 sm:mt-16">
        <PriceWave />
      </div>
    </section>
  );
}
