import type { Metadata } from "next";
import { AgentIndex } from "@/components/marketing/AgentIndex";
import { PrimaryCta } from "@/components/marketing/Buttons";
import { FinalCta } from "@/components/marketing/FinalCta";
import { PageHero } from "@/components/marketing/PageHero";

export const metadata: Metadata = {
  title: "Platform",
  description: "One AI core directs eight specialist agents on a single engine: market data, strategy, backtesting, execution, risk, research, portfolio and system health.",
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        label="Platform"
        lines={["Eight agents.", "One core.", "One engine."]}
        lead="The AI Core assigns work, weighs each agent's view and keeps every decision inside your limits. Each agent does one job and does it well."
      >
        <PrimaryCta href="/terminal">Open the terminal</PrimaryCta>
      </PageHero>
      <AgentIndex />
      <FinalCta wordmark={false} />
    </>
  );
}
