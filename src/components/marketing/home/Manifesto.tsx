import { ScrollLit } from "../motion";

export const MANIFESTO =
  "Every second the market throws off thousands of signals. Most of them are noise. TradingWave puts eight specialists on the tape, a core that weighs what they find, and a risk gate that always has the final word.";

export function Manifesto() {
  return (
    <section aria-label="Manifesto" className="mk-dark mk-section">
      <div className="mk-wrap">
        <ScrollLit
          text={MANIFESTO}
          className="max-w-[24ch] text-[clamp(2rem,0.9rem+3.4vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.04em] lg:max-w-[22ch]"
        />
      </div>
    </section>
  );
}
