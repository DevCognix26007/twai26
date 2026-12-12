"use client";
import { cn } from "@/components/ui/cn";

const DIGITS = "0123456789";

/**
 * Rolling-digit number: each digit is a vertical strip that glides to its value when
 * the number changes (CSS transform transition). Non-digits (comma, dot, sign) render
 * as-is. The accessible value is the plain string.
 */
export function Odometer({ value, className }: { value: string; className?: string }) {
  return (
    <span className={cn("num relative inline-flex leading-none", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex">
        {value.split("").map((ch, i) => {
          const d = DIGITS.indexOf(ch);
          if (d < 0) return <span key={`${i}-${ch}`} className="inline-block">{ch}</span>;
          return (
            <span key={`${value.length - i}`} className="relative inline-block h-[1em] overflow-hidden">
              <span className="invisible">0</span>
              <span
                className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-[900ms] ease-out-expo motion-reduce:transition-none"
                style={{ transform: `translateY(-${d * 10}%)` }}
              >
                {DIGITS.split("").map((x) => (
                  <span key={x} className="block h-[1em]">{x}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
