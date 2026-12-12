"use client";
import { useMounted, useNow } from "@/lib/hooks/useNow";

/** Newspaper-style dateline in India time, ticking every second (client only). */
export function Dateline() {
  const now = useNow(1000);
  const mounted = useMounted();
  if (!mounted || now === null) return <span className="label">Markets open somewhere</span>;
  const d = new Date(now);
  const date = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Kolkata" });
  return (
    <span className="label">
      {date} · <span className="num">{time}</span> IST
    </span>
  );
}
