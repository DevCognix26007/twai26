import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RotatingWords } from "@/components/motion/RotatingWords";
import { SplitText } from "@/components/motion/SplitText";
import { TextScramble } from "@/components/motion/TextScramble";
import { LiveChartCard } from "./LiveChartCard";
import { SiteButton } from "./SiteButton";

const SOURCES = ["Binance", "ECB", "NSE", "BSE", "MCX", "Angel One", "Zerodha Kite"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate pb-8 pt-28 sm:pt-32 lg:pt-40">
      <HeroBackdrop className="-z-10" />
      <div className="container-site grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-6 lg:pt-4">
          <Reveal y={12} duration={0.8}>
            <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface-1/70 py-1 pl-1 pr-3 text-[12.5px] text-fg-secondary backdrop-blur">
              <span className="relative flex h-5 items-center gap-1.5 rounded-pill bg-surface-inverse px-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-fg-inverse">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[rgb(64_205_140)] opacity-60" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[rgb(64_205_140)]" />
                </span>
                Live
              </span>
              <TextScramble text="AI CORE · 8 AGENTS · 1 ENGINE" className="font-mono text-[11px] tracking-[0.08em]" />
            </p>
          </Reveal>
          <SplitText
            as="h1"
            id="hero-title"
            by="char"
            stagger={0.018}
            text="The AI that trades with *discipline.*"
            emClassName="serif-em pr-[0.06em] text-brand-violet-text"
            className="mt-8 text-display-xl font-semibold text-fg xl:text-[5.6rem]"
            delay={0.1}
          />
          <Reveal delay={0.7} y={16}>
            <p className="mt-7 flex flex-wrap items-baseline gap-x-2 text-display-sm font-medium text-fg-secondary">
              <span>One engine for</span>
              <RotatingWords words={["research.", "paper trading.", "live execution."]} wordClassName="serif-em text-fg" />
            </p>
          </Reveal>
          <Reveal delay={0.85} y={16}>
            <p className="mt-6 max-w-[34rem] text-lead text-fg-secondary">
              TradingWave AI is a central intelligence orchestrating eight specialist agents across crypto, FX and Indian markets. Every number on screen is
              real, or clearly labelled as paper.
            </p>
          </Reveal>
          <Reveal delay={1} y={16}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <SiteButton href="/terminal" size="lg">
                  Launch Terminal
                </SiteButton>
              </Magnetic>
              <Magnetic strength={0.15}>
                <SiteButton href="/platform" size="lg" variant="outline">
                  Explore the platform
                </SiteButton>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.35} y={48} duration={1.3}>
            <Parallax range={28}>
              <div className="relative">
                <div aria-hidden className="absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(60%_60%_at_60%_40%,rgb(var(--brand-violet)/0.14),transparent_70%)] blur-2xl" />
                <LiveChartCard />
              </div>
            </Parallax>
          </Reveal>
        </div>
      </div>

      <Reveal delay={1.15} y={10}>
        <div className="container-site mt-16 sm:mt-20">
          <div className="flex flex-col items-start gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-8">
            <p className="eyebrow shrink-0">Real data from</p>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2" aria-label="Data sources">
              {SOURCES.map((s) => (
                <li key={s} className="text-[14.5px] font-medium tracking-[-0.02em] text-fg-muted transition-colors duration-base hover:text-fg">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
