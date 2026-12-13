"use client";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { fitFontSize } from "@/lib/marketing/noise";

const useIso = typeof window === "undefined" ? () => {} : useLayoutEffect;

/** "TradingWave" set to span the container exactly; letters rise with a stagger on enter (CSS reveal). */
export function FitWordmark({ text = "TradingWave" }: { text?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useIso(() => {
    const fit = () => {
      if (!box.current || !probe.current) return;
      setSize(fitFontSize(box.current.clientWidth, probe.current.getBoundingClientRect().width, 100) * 0.985);
    };
    fit();
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="relative w-full" aria-hidden>
      <span ref={probe} className="invisible absolute left-0 top-0 whitespace-nowrap text-[100px] font-medium tracking-[-0.06em]">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="inline-block">
            {ch}
          </span>
        ))}
      </span>
      <p
        data-reveal="mask"
        className="-mb-[0.16em] overflow-hidden whitespace-nowrap pb-[0.16em] font-medium leading-[0.86] tracking-[-0.06em]"
        style={{ fontSize: size ? `${size}px` : "15.5vw" }}
      >
        {Array.from(text).map((ch, i) => (
          <span key={i} className="mk-ch" style={{ "--d": `${Math.round(i * 45) / 1000}s` } as CSSProperties}>
            {ch}
          </span>
        ))}
      </p>
    </div>
  );
}
