"use client";
import { ColorType, CrosshairMode, LineSeries, LineStyle, createChart, type IChartApi, type ISeriesApi, type MouseEventParams, type Time, type UTCTimestamp } from "lightweight-charts";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { tickFormatter, tzFormatter } from "@/components/charts/PriceChart";
import { useChartTheme } from "@/components/charts/useChartTheme";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { Skeleton } from "@/components/ui/Skeleton";
import { Tabs } from "@/components/ui/Tabs";
import { fetchKlines } from "@/lib/data/binance";
import { DEFAULT_TZ, tzLabel } from "@/lib/format";
import { useMounted } from "@/lib/hooks/useNow";
import type { Interval } from "@/lib/market/types";
import { useSettings } from "@/lib/store/settings";
import { SectionHeading } from "./SectionHeading";

const ASSETS = [
  { id: "BTCUSDT", label: "Bitcoin", short: "BTC", token: "brand-violet-text" },
  { id: "ETHUSDT", label: "Ethereum", short: "ETH", token: "agent-backtest" },
  { id: "SOLUSDT", label: "Solana", short: "SOL", token: "agent-market" },
  { id: "BNBUSDT", label: "BNB", short: "BNB", token: "agent-portfolio" },
  { id: "XRPUSDT", label: "XRP", short: "XRP", token: "agent-risk" },
  { id: "ADAUSDT", label: "Cardano", short: "ADA", token: "agent-research" },
] as const;
type AssetId = (typeof ASSETS)[number]["id"];

const RANGES = {
  "7D": { interval: "1h" as Interval, limit: 168, label: "7 days · hourly closes" },
  "30D": { interval: "4h" as Interval, limit: 180, label: "30 days · 4-hour closes" },
  "90D": { interval: "1d" as Interval, limit: 90, label: "90 days · daily closes" },
};
type RangeId = keyof typeof RANGES;

type Series = { id: AssetId; points: { time: number; value: number }[] };
type Load = { state: "loading" } | { state: "error"; message: string } | { state: "ready"; series: Series[]; at: number };

function tokenColor(name: string) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim();
  const [r, g, b] = raw.split(/\s+/).map(Number);
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Home chart: relative performance of six crypto majors, rebased to 0% at the start of
 * the window, from real Binance spot closes. Toggle assets in the legend; hover to read
 * every line at one moment. No synthetic data: if Binance is unreachable, it says so.
 */
export function MarketPulse() {
  const [range, setRange] = useState<RangeId>("30D");
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [hidden, setHidden] = useState<Set<AssetId>>(new Set());
  const [hover, setHover] = useState<{ time: number; values: Partial<Record<AssetId, number>> } | null>(null);
  const [reload, setReload] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const chart = useRef<IChartApi | null>(null);
  const lines = useRef<Map<AssetId, ISeriesApi<"Line">>>(new Map());
  const palette = useChartTheme();
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();
  const storedTz = useSettings((s) => s.tz);
  const tz = mounted ? storedTz : DEFAULT_TZ;
  const cfg = RANGES[range];

  useEffect(() => {
    const ctrl = new AbortController();
    setLoad({ state: "loading" });
    Promise.all(
      ASSETS.map(async (a) => {
        const c = await fetchKlines(a.id, cfg.interval, { limit: cfg.limit, signal: ctrl.signal });
        const base = c[0]?.close;
        if (!base) throw new Error(`No ${a.short} history returned`);
        return { id: a.id, points: c.map((k) => ({ time: k.time, value: ((k.close - base) / base) * 100 })) } as Series;
      }),
    )
      .then((series) => setLoad({ state: "ready", series, at: Date.now() }))
      .catch((e: Error) => {
        if (e.name !== "AbortError") setLoad({ state: "error", message: e.message || "Binance unreachable" });
      });
    return () => ctrl.abort();
  }, [cfg.interval, cfg.limit, reload]);

  const colors = useMemo(() => {
    if (!mounted) return null;
    return Object.fromEntries(ASSETS.map((a) => [a.id, tokenColor(a.token)])) as Record<AssetId, string>;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, resolvedTheme, palette]);

  useEffect(() => {
    if (!host.current || !palette || !colors || load.state !== "ready") return;
    const c = createChart(host.current, {
      autoSize: true,
      layout: { background: { type: ColorType.Solid, color: "transparent" }, textColor: palette.muted, fontFamily: palette.fontMono, fontSize: 11, attributionLogo: true },
      grid: { vertLines: { visible: false }, horzLines: { color: palette.grid } },
      rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.1, bottom: 0.1 } },
      timeScale: { borderVisible: false, timeVisible: range !== "90D", secondsVisible: false, fixLeftEdge: true, fixRightEdge: true, tickMarkFormatter: tickFormatter(tz) },
      handleScroll: false,
      handleScale: false,
      localization: {
        timeFormatter: (t: Time) => `${tzFormatter(tz, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })(t)} ${tzLabel(tz)}`,
        priceFormatter: (p: number) => `${p > 0 ? "+" : ""}${p.toFixed(1)}%`,
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: palette.crosshair, width: 1, style: LineStyle.Dashed, labelBackgroundColor: palette.ink },
        horzLine: { visible: false, labelVisible: false },
      },
    });
    chart.current = c;
    const map = lines.current;
    map.clear();
    for (const s of load.series) {
      const ln = c.addSeries(LineSeries, {
        color: colors[s.id],
        lineWidth: s.id === "BTCUSDT" ? 3 : 2,
        priceLineVisible: false,
        lastValueVisible: true,
        crosshairMarkerRadius: 3,
        priceFormat: { type: "custom", formatter: (p: number) => `${p > 0 ? "+" : ""}${p.toFixed(1)}%` },
      });
      ln.setData(s.points.map((p) => ({ time: p.time as UTCTimestamp, value: p.value })));
      map.set(s.id, ln);
    }
    const zero = lines.current.get("BTCUSDT");
    zero?.createPriceLine({ price: 0, color: palette.crosshair, lineWidth: 1, lineStyle: LineStyle.Dotted, axisLabelVisible: false, title: "" });
    c.timeScale().fitContent();
    const onMove = (param: MouseEventParams) => {
      if (param.time === undefined) return setHover(null);
      const values: Partial<Record<AssetId, number>> = {};
      lines.current.forEach((ln, id) => {
        const d = param.seriesData.get(ln) as { value?: number } | undefined;
        if (d?.value !== undefined) values[id] = d.value;
      });
      setHover({ time: param.time as number, values });
    };
    c.subscribeCrosshairMove(onMove);
    return () => {
      c.unsubscribeCrosshairMove(onMove);
      c.remove();
      chart.current = null;
      map.clear();
    };
  }, [load, palette, colors, tz, range]);

  useEffect(() => {
    lines.current.forEach((ln, id) => ln.applyOptions({ visible: !hidden.has(id) }));
  }, [hidden, load, palette, colors]);

  const last = useMemo(() => {
    if (load.state !== "ready") return null;
    return Object.fromEntries(load.series.map((s) => [s.id, s.points[s.points.length - 1]?.value ?? 0])) as Record<AssetId, number>;
  }, [load]);
  const leader = last ? (Object.entries(last).sort((a, b) => b[1] - a[1])[0] as [AssetId, number]) : null;
  const shown = hover?.values ?? last ?? {};

  const toggle = (id: AssetId) =>
    setHidden((h) => {
      const n = new Set(h);
      if (n.has(id)) n.delete(id);
      else if (n.size < ASSETS.length - 1) n.add(id);
      return n;
    });

  return (
    <section id="pulse" aria-labelledby="pulse-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            id="pulse-title"
            eyebrow="Market pulse"
            title="See who's *leading*, live."
            lead="Six crypto majors rebased to zero at the start of the window, so performance compares fairly. Real Binance spot closes, redrawn whenever you open the page."
          />
          <Reveal className="lg:col-span-5 lg:justify-self-end" delay={0.2}>
            <div className="rounded-xl border border-line bg-surface-1/70 px-5 py-4 backdrop-blur">
              <p className="eyebrow">Leader · {range}</p>
              {leader ? (
                <p className="mt-2 flex items-baseline gap-3">
                  <span className="text-display-sm font-semibold">{ASSETS.find((a) => a.id === leader[0])!.label}</span>
                  <span className={cn("num text-[18px] font-medium", leader[1] >= 0 ? "text-bull" : "text-bear")}>
                    {leader[1] >= 0 ? "+" : ""}
                    {leader[1].toFixed(2)}%
                  </span>
                </p>
              ) : (
                <Skeleton className="mt-2 h-7 w-48" label="Waiting for real data" />
              )}
            </div>
          </Reveal>
        </div>

        <Reveal y={36} duration={1.1}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-line bg-surface-1 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
              <ul className="flex flex-wrap gap-1.5" aria-label="Toggle assets">
                {ASSETS.map((a) => {
                  const off = hidden.has(a.id);
                  const v = shown[a.id as keyof typeof shown];
                  return (
                    <li key={a.id}>
                      <button
                        type="button"
                        aria-pressed={!off}
                        onClick={() => toggle(a.id)}
                        className={cn(
                          "inline-flex h-8 items-center gap-2 rounded-pill border px-3 text-[12.5px] transition-[opacity,border-color,background-color] duration-base",
                          off ? "border-line text-fg-muted opacity-60" : "border-line-strong bg-surface-2/60 text-fg",
                        )}
                      >
                        <span className="h-2 w-2 rounded-full" style={{ background: colors?.[a.id] ?? "currentColor", opacity: off ? 0.35 : 1 }} aria-hidden />
                        <span className="font-medium">{a.short}</span>
                        <span className={cn("num text-[11.5px]", v === undefined ? "text-fg-muted" : v >= 0 ? "text-bull" : "text-bear")}>
                          {v === undefined ? "—" : `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <Tabs
                idBase="pulse-range"
                label="Window"
                size="sm"
                controlsPanels={false}
                value={range}
                onChange={(id) => setRange(id as RangeId)}
                items={(Object.keys(RANGES) as RangeId[]).map((r) => ({ id: r, label: r }))}
              />
            </div>
            <div className="relative h-[320px] sm:h-[420px]">
              {load.state === "ready" ? (
                <div role="img" aria-label={`Relative performance of six crypto assets over ${cfg.label}`} className="absolute inset-0">
                  <div ref={host} className="absolute inset-0" />
                </div>
              ) : load.state === "loading" ? (
                <div className="flex h-full p-6">
                  <Skeleton className="h-full w-full rounded-lg opacity-60" label="Loading market history" />
                </div>
              ) : (
                <div role="alert" className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                  <p className="text-[15px] font-medium">Binance is unreachable right now</p>
                  <p className="max-w-sm text-[13px] text-fg-secondary">{load.message}. Nothing is drawn rather than something made up.</p>
                  <Button size="sm" variant="outline" icon="refresh" onClick={() => setReload((n) => n + 1)}>
                    Retry
                  </Button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-[12px] text-fg-muted sm:px-6">
              <span>Source: Binance spot · {cfg.label}</span>
              <span className="num">{hover ? `${tzFormatter(tz, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })(hover.time as never)} ${tzLabel(tz)}` : "Hover to compare"}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
