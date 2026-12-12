import { Architecture } from "@/components/home/Architecture";
import { EngineStory } from "@/components/home/EngineStory";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { LiveDesk } from "@/components/home/LiveDesk";
import { MarketPulse } from "@/components/home/MarketPulse";
import { MarketsSection } from "@/components/home/MarketsSection";
import { Principles } from "@/components/home/Principles";
import { TickerMarquee } from "@/components/home/TickerMarquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mt-10">
        <TickerMarquee />
      </div>
      <LiveDesk />
      <Architecture />
      <MarketPulse />
      <EngineStory />
      <MarketsSection />
      <Principles />
      <FinalCta />
    </>
  );
}
