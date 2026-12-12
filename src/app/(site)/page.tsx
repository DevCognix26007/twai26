import { Architecture } from "@/components/home/Architecture";
import { EngineStory } from "@/components/home/EngineStory";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { MarketPulse } from "@/components/home/MarketPulse";
import { MarketsSection } from "@/components/home/MarketsSection";
import { Principles } from "@/components/home/Principles";
import { StatsBand } from "@/components/home/StatsBand";
import { TickerMarquee } from "@/components/home/TickerMarquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mt-6 sm:mt-10">
        <TickerMarquee />
      </div>
      <StatsBand />
      <Manifesto />
      <Architecture />
      <MarketPulse />
      <EngineStory />
      <MarketsSection />
      <Principles />
      <FinalCta />
    </>
  );
}
