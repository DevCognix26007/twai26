import type { Metadata } from "next";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Agents } from "@/components/marketing/home/Agents";
import { Core } from "@/components/marketing/home/Core";
import { Engine } from "@/components/marketing/home/Engine";
import { Hero } from "@/components/marketing/home/Hero";
import { Manifesto } from "@/components/marketing/home/Manifesto";
import { Markets } from "@/components/marketing/home/Markets";
import { Principles } from "@/components/marketing/home/Principles";

export const metadata: Metadata = {
  title: { absolute: "TradingWave AI · The AI trading desk with discipline built in" },
  description:
    "Markets are noise. TradingWave AI is an AI trading desk: one core, eight specialist agents and one engine for research, paper trading and live orders through your own broker.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <Core />
      <Agents />
      <Engine />
      <Markets />
      <Principles />
      <FinalCta />
    </>
  );
}
