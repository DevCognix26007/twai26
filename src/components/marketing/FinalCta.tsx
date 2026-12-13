import { GITHUB_URL } from "@/components/home/content";
import { PrimaryCta, TextLink } from "./Buttons";
import { FitWordmark } from "./FitWordmark";
import { IndexLabel, MaskLines, Rise } from "./motion";
import { WaveField } from "./WaveField";

/** Closing call to action on ink with the wave field faint behind, then the full-width wordmark. */
export function FinalCta({ wordmark = true, tone = "dark" }: { wordmark?: boolean; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <section aria-labelledby="cta-title" className={`${light ? "mk-light" : "mk-dark"} relative overflow-hidden`}>
      {light ? null : <WaveField intensity={0.7} opacity={0.42} horizon={0.38} focus={0.6} lines={32} />}
      <div className={`mk-wrap relative pt-[clamp(120px,13vw,220px)] ${wordmark ? "pb-10" : "pb-[clamp(120px,13vw,220px)]"}`}>
        <IndexLabel>Start in paper</IndexLabel>
        <MaskLines id="cta-title" lines={["Test your next idea", "on today's market."]} className="mk-display mk-h2 mt-8" />
        <Rise delay={0.15} className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="mk-body mk-muted max-w-[42ch]">No account and no keys. Every order is paper until you connect your own broker.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <PrimaryCta href="/terminal" tone={tone}>
              Open the terminal
            </PrimaryCta>
            <TextLink href={GITHUB_URL} external>
              Read the source
            </TextLink>
          </div>
        </Rise>
        {wordmark ? (
          <div className="mt-[clamp(96px,12vw,200px)]">
            <FitWordmark />
          </div>
        ) : null}
      </div>
    </section>
  );
}
