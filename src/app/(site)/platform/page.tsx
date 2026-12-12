import type { Metadata } from "next";
import { Architecture } from "@/components/home/Architecture";
import { FinalCta } from "@/components/home/FinalCta";
import { SiteButton } from "@/components/home/SiteButton";
import { AgentDeepDive } from "@/components/site/AgentDeepDive";
import { BigStatement } from "@/components/site/BigStatement";
import { PageHero } from "@/components/site/PageHero";

export const metadata: Metadata = { title: "Platform", description: "One AI core orchestrating eight specialist agents on a unified trading engine." };

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Platform"
        title="Eight specialists. *One* mind."
        lead="TradingWave AI Core orchestrates eight agents, each owning one job end to end: data, strategy, simulation, execution, risk, research, portfolio and uptime."
      >
        <div className="flex flex-wrap gap-3">
          <SiteButton href="/terminal" size="lg">Open the Command Centre</SiteButton>
          <SiteButton href="#agents" size="lg" variant="outline" icon="arrowDown">See the architecture</SiteButton>
        </div>
      </PageHero>
      <Architecture />
      <BigStatement text="Every agent reports a status derived from *real* subsystem health. Idle means idle. Not configured means not configured. Nothing is *simulated.*" />
      <AgentDeepDive />
      <FinalCta />
    </>
  );
}
