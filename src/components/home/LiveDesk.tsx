"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";
import { fetch24h } from "@/lib/data/binance";
import { formatPrice } from "@/lib/format";
import { changePct, useMarket, type LiveTicker } from "@/lib/store/market";
import { LiveChartCard } from "./LiveChartCard";
import { SectionHeading } from "./SectionHeading";

const BOARD = ["BTCUSDT", "ETHUSDT", "SOLUSDT", "BNBUSDT", "XRPUSDT", "ADAUSDT", "DOGEUSDT", "AVAXUSDT"] as const;

/** Section 01: the interactive chart beside a quote board of real Binance prices. */
export function LiveDesk() {
  const live = useMarket((s) => s.tickers);
  const meta = useMarket((s) => s.meta);
  const [seed, setSeed] = useState<Record<string, LiveTicker>>({});
  useEffect(() => {
    const ctrl = new AbortController();
    fetch24h(BOARD, ctrl.signal)
      .then((rows) => {
        const out: Record<string, LiveTicker> = {};
        for (const r of rows)
          out[r.symbol] = { symbol: r.symbol, price: r.lastPrice, open24h: r.openPrice, high24h: r.highPrice, low24h: r.lowPrice, volume24h: r.volume, quoteVolume24h: r.quoteVolume, eventTime: r.closeTime, receivedAt: Date.now() };
        setSeed(out);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  const t = { ...seed, ...live };

  return (
    <section id="desk" aria-labelledby="desk-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading index="01" eyebrow="Live desk" id="desk-title" title="Real prices, the moment you arrive." lead="No sign-up and no keys. Crypto streams from Binance and FX comes from the European Central Bank. Pick a market and a range, then hover to read any point." />
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal y={28} className="lg:col-span-8">
            <LiveChartCard />
          </Reveal>
          <Reveal y={28} delay={0.1} className="lg:col-span-4">
            <div className="h-full rounded-xl border border-line bg-surface-1">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <span className="text-[14px] font-medium">Quote board</span>
                <span className="label">24h</span>
              </div>
              <ul>
                {BOARD.map((s) => {
                  const x = t[s];
                  const ch = changePct(x);
                  const dec = meta[s]?.priceDecimals ?? (x && x.price < 1 ? 4 : 2);
                  return (
                    <li key={s} className="border-b border-line last:border-b-0">
                      <Link href={`/markets/crypto-${s}`} className="grid grid-cols-[1fr_auto_4.5rem] items-baseline gap-3 px-5 py-3 transition-colors duration-base hover:bg-surface-2">
                        <span className="text-[14px] font-medium">{s.replace("USDT", "")}</span>
                        <span className="num text-[13.5px] text-fg">{x ? formatPrice(x.price, dec) : "—"}</span>
                        <span className={cn("num text-right text-[12.5px]", ch === null ? "text-fg-muted" : ch >= 0 ? "text-bull" : "text-bear")}>
                          {ch === null ? "—" : `${ch >= 0 ? "+" : ""}${(ch * 100).toFixed(2)}%`}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
