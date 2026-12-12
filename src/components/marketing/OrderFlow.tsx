"use client";
import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/components/ui/cn";
import { ORDER_FLOW } from "@/components/home/content";
import { Rise } from "./motion";

/**
 * Order flow: five stations on one hairline; a small signal pulse travels the line on a loop
 * while it is in view (horizontal on lg+, vertical below).
 */
export function OrderFlow({ tone = "light", title = "Order flow" }: { tone?: "light" | "dark"; title?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const line = tone === "light" ? "bg-[rgb(10_11_15/0.16)]" : "bg-[rgb(238_236_230/0.16)]";
  const node = tone === "light" ? "border-ink bg-bone" : "border-bone bg-ink";
  return (
    <div ref={ref}>
      <h3 className="mk-label mk-muted">{title}</h3>
      {/* lg+: horizontal */}
      <div className="relative mt-10 hidden lg:block">
        <div aria-hidden className="absolute left-0 right-0 top-[4px] h-[5px] overflow-hidden">
          <span className={cn("absolute inset-x-0 top-[2px] h-px", line)} />
          <div className={cn("mk-travel-x absolute inset-0", !inView && "mk-paused")}>
            <span className="absolute left-0 top-0 h-[5px] w-12 -translate-x-full bg-signal" />
          </div>
        </div>
        <ol className="relative grid grid-cols-5 gap-8">
          {ORDER_FLOW.map((s, i) => (
            <li key={s.k}>
              <span aria-hidden className={cn("block h-[13px] w-[13px] rounded-full border", node)} />
              <Rise delay={i * 0.08} y={14}>
                <p className="mk-label mk-muted mt-7">{s.k}</p>
                <p className="mt-3 text-[22px] font-medium tracking-[-0.03em]">{s.t}</p>
                <p className="mk-small mk-muted mt-3 max-w-[30ch]">{s.d}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
      {/* below lg: vertical */}
      <div className="relative mt-10 lg:hidden">
        <div aria-hidden className="absolute bottom-2 left-[4px] top-2 w-[5px] overflow-hidden">
          <span className={cn("absolute inset-y-0 left-[2px] w-px", line)} />
          <div className={cn("mk-travel-y absolute inset-0", !inView && "mk-paused")}>
            <span className="absolute left-0 top-0 h-12 w-[5px] -translate-y-full bg-signal" />
          </div>
        </div>
        <ol className="relative space-y-10">
          {ORDER_FLOW.map((s) => (
            <li key={s.k} className="flex gap-6">
              <span aria-hidden className={cn("mt-1 block h-[13px] w-[13px] shrink-0 rounded-full border", node)} />
              <div>
                <p className="mk-label mk-muted">{s.k}</p>
                <p className="mt-2 text-[22px] font-medium tracking-[-0.03em]">{s.t}</p>
                <p className="mk-small mk-muted mt-2 max-w-[44ch]">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
