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
        title="Eight specialists, coordinated by one core."
        lead="Each agent owns one job from start to finish: market data, strategy, simulation, execution, risk, research, portfolio and uptime. The core decides who works on what."
      >
        <SiteButton href="/terminal" size="lg">
          Open the Command Centre
        </SiteButton>
      </PageHero>
      <Architecture index="01" />
      <BigStatement text="Every agent reports a status taken from the subsystem it runs. Idle means idle, and not configured means not configured. Nothing on the screen is simulated." />
      <AgentDeepDive />
      <FinalCta />
    </>
  );
}
