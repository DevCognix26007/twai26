import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { TextScramble } from "@/components/motion/TextScramble";

/** Editorial page opener shared by every inner page of the public site. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="relative isolate pb-16 pt-32 sm:pb-24 sm:pt-40 lg:pt-48">
      <HeroBackdrop className="-z-10" />
      <div className="container-site">
        <Reveal y={10}>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-6 bg-line-strong" aria-hidden />
            <TextScramble text={eyebrow.toUpperCase()} />
          </p>
        </Reveal>
        <SplitText as="h1" id="page-title" by="char" stagger={0.016} text={title} emClassName="serif-em pr-[0.06em] text-brand-violet-text" className="mt-7 max-w-5xl text-display-2xl font-semibold" />
        <Reveal delay={0.5} y={16}>
          <p className="mt-8 max-w-2xl text-lead text-fg-secondary">{lead}</p>
        </Reveal>
        {children ? (
          <Reveal delay={0.65} y={16}>
            <div className="mt-10">{children}</div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
