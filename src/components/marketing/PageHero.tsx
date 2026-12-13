import type { ReactNode } from "react";
import { MaskLines, Rise } from "./motion";
import { WaveField } from "./WaveField";

/** Inner-page hero: ink, faint wave field, masked headline, short lead. Entrance is CSS from first paint. */
export function PageHero({ label, lines, lead, children }: { label: string; lines: string[]; lead?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="page-title" className="mk-dark relative flex min-h-[min(72svh,760px)] flex-col overflow-hidden">
      <WaveField intensity={0.7} opacity={0.5} horizon={0.6} focus={0.62} lines={36} />
      {/* Scrim: ink fades in from the left and bottom so the copy stays AA over the field. */}
      <div aria-hidden className="mk-hero-scrim pointer-events-none absolute inset-0" />
      <div className="mk-wrap relative flex flex-1 flex-col pb-14 pt-[clamp(132px,20vh,200px)] lg:pb-20">
        <Rise auto y={12}>
          <p className="mk-label mk-muted flex items-center gap-3">
            <span aria-hidden className="inline-block h-[6px] w-[6px] bg-signal" />
            {label}
          </p>
        </Rise>
        <MaskLines as="h1" id="page-title" words auto lines={lines} delay={0.1} className="mk-display mk-h1 mt-7" />
        {lead || children ? (
          <Rise auto delay={0.4} className="mt-auto flex flex-col gap-8 pt-16 lg:flex-row lg:items-end lg:justify-between">
            {lead ? <p className="mk-body mk-muted max-w-[52ch]">{lead}</p> : <span />}
            {children ? <div className="flex flex-wrap items-center gap-x-8 gap-y-5">{children}</div> : null}
          </Rise>
        ) : null}
      </div>
    </section>
  );
}
