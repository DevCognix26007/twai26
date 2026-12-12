"use client";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { Odometer } from "@/components/motion/Odometer";
import { useReduced } from "@/components/motion/useReduced";
import { fetchKlines } from "@/lib/data/binance";
import { formatPrice } from "@/lib/format";
import { changePct, useMarket } from "@/lib/store/market";

const W = 1200;
const H = 320;

/**
 * The "wave" in TradingWave: seven days of real BTC/USDT hourly closes drawn as one
 * line across the page. The stroke draws itself in, the area fades up under it, and the
 * end point carries the live price on a rolling odometer. If Binance can't be reached,
 * nothing is drawn.
 */
export function PriceWave() {
  const [closes, setCloses] = useState<number[] | null>(null);
  const reduce = useReduced();
  const ticker = useMarket((s) => s.tickers["BTCUSDT"]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetchKlines("BTCUSDT", "1h", { limit: 168, signal: ctrl.signal })
      .then((c) => setCloses(c.map((k) => k.close)))
      .catch(() => setCloses([]));
    return () => ctrl.abort();
  }, []);

  const geo = useMemo(() => {
    if (!closes || closes.length < 2) return null;
    const lo = Math.min(...closes);
    const hi = Math.max(...closes);
    const pad = (hi - lo) * 0.12 || 1;
    const y = (v: number) => H - ((v - (lo - pad)) / (hi + pad - (lo - pad))) * H;
    const pts = closes.map((v, i) => [(i / (closes.length - 1)) * W, y(v)] as const);
    const d = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ");
    const last = pts[pts.length - 1]!;
    return { d, area: `${d} L${W} ${H} L0 ${H} Z`, endY: (last[1] / H) * 100, first: closes[0]!, lastClose: closes[closes.length - 1]! };
  }, [closes]);

  if (closes && closes.length === 0) return null;

  const price = ticker?.price ?? geo?.lastClose ?? null;
  const ch = changePct(ticker);
  const weekCh = geo && price ? ((price - geo.first) / geo.first) * 100 : null;

  return (
    <figure aria-label="Bitcoin price, last seven days, hourly closes from Binance" className="w-full">
      <div className="relative h-[30vh] min-h-[200px] w-full sm:h-[38vh]">
      {geo ? (
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="wave-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgb(var(--wave-stroke))" stopOpacity="0.10" />
              <stop offset="100%" stopColor="rgb(var(--wave-stroke))" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={geo.area}
            fill="url(#wave-fill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : 1.6 }}
          />
          <motion.path
            d={geo.d}
            fill="none"
            stroke="rgb(var(--wave-stroke))"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 2.4, ease: [0.65, 0, 0.35, 1], delay: reduce ? 0 : 0.3 }}
          />
        </svg>
      ) : null}
      {geo && price !== null ? (
        <motion.div
          className="absolute right-0 flex translate-y-[-50%] items-center gap-3"
          style={{ top: `${geo.endY}%` }}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 2.5 }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-[rgb(var(--wave-stroke))] opacity-30 motion-reduce:hidden" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-[rgb(var(--wave-stroke))]" />
          </span>
        </motion.div>
      ) : null}
      </div>
      <figcaption className="container-site flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4">
        <span className="label">BTC / USDT · 7 days · hourly closes · Binance</span>
        <span className="flex items-baseline gap-3">
          {price !== null ? <Odometer value={formatPrice(price, 2)} className="text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] font-medium tracking-tight" /> : null}
          {weekCh !== null ? (
            <span className={weekCh >= 0 ? "num text-[13px] text-bull" : "num text-[13px] text-bear"}>
              {weekCh >= 0 ? "+" : ""}
              {weekCh.toFixed(2)}% 7d
            </span>
          ) : null}
          {ch !== null ? <span className="sr-only">{(ch * 100).toFixed(2)} percent over 24 hours</span> : null}
        </span>
      </figcaption>
    </figure>
  );
}
