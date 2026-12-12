import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Editorial page opener shared by the inner pages of the public site. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="pb-16 pt-24 sm:pb-24 sm:pt-28">
      <div className="container-site">
        <Reveal y={6} duration={0.7}>
          <div className="border-b border-line pb-4">
            <span className="label">{eyebrow}</span>
          </div>
        </Reveal>
        <SplitText as="h1" id="page-title" text={title} stagger={0.06} delay={0.1} className="display mt-12 max-w-[16ch] text-display-2xl sm:mt-16" />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.55} y={14} className="lg:col-span-7">
            <p className="max-w-2xl text-lead text-fg-secondary">{lead}</p>
          </Reveal>
          {children ? (
            <Reveal delay={0.7} y={14} className="lg:col-span-5 lg:flex lg:justify-end">
              {children}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
