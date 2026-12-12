"use client";
import { useRef } from "react";
import { ScrollLit } from "../motion";

export const MANIFESTO =
  "Every second the market throws off thousands of signals. Most of them are noise. TradingWave puts eight specialists on the tape, a core that weighs what they find, and a risk gate that always has the final word.";

/**
 * Manifesto: a short pin. The sentence sits near the top of the stage so it is on screen
 * from the moment the section enters; words start faint and light up through the pin.
 * Reduced motion: no pin, full-strength text.
 */
export function Manifesto() {
  const pin = useRef<HTMLElement>(null);
  return (
    <section ref={pin} aria-label="Manifesto" className="mk-dark relative h-[150svh] motion-reduce:h-auto">
      <div className="sticky top-0 flex min-h-[100svh] items-center py-[clamp(88px,12vh,140px)] motion-reduce:static motion-reduce:min-h-0 motion-reduce:py-[clamp(104px,11vw,208px)]">
        <div className="mk-wrap">
          <ScrollLit
            text={MANIFESTO}
            target={pin}
            offset={["start 0.75", "end end"]}
            min={0.2}
            className="max-w-[24ch] text-[clamp(2rem,0.9rem+3.4vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em] lg:max-w-[22ch]"
          />
        </div>
      </div>
    </section>
  );
}
