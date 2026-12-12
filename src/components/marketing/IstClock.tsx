"use client";
import { useEffect, useState } from "react";

const fmt = typeof Intl !== "undefined" ? new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }) : null;

/** Local time in India (a clock, not market data). Rendered after mount to avoid a hydration mismatch. */
export function IstClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt ? fmt.format(new Date()) : new Date().toISOString().slice(11, 19));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="mk-label mk-muted flex items-center gap-3 whitespace-nowrap">
      <span>Mumbai</span>
      <span aria-hidden className="inline-block h-px w-6 bg-[rgb(238_236_230/0.3)]" />
      <time className="tabular-nums text-bone" suppressHydrationWarning>
        {now ?? "--:--:--"}
      </time>
      <span>IST</span>
    </p>
  );
}
