import { ScrollWords } from "@/components/motion/ScrollWords";
import { Reveal } from "@/components/motion/Reveal";

/** Scroll-read manifesto: the sentence inks in word by word as it passes through view. */
export function Manifesto() {
  return (
    <section aria-label="Why TradingWave" className="border-t border-line py-28 sm:py-40">
      <div className="container-site">
        <Reveal y={10}>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-6 bg-line-strong" aria-hidden />
            Why we built it
          </p>
        </Reveal>
        <ScrollWords
          as="h2"
          className="mt-8 max-w-[22ch] text-display-lg font-semibold leading-[1.08] sm:max-w-[24ch] lg:text-[4.25rem]"
          text="Most trading tools sell excitement. We built the opposite: an AI that *researches* first, *rehearses* on the live tape, and only then *executes*, with risk checks on every single order."
        />
      </div>
    </section>
  );
}
