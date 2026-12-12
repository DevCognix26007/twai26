import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { MARKETS } from "./content";
import { SectionHeading } from "./SectionHeading";

export function MarketsSection() {
  return (
    <section id="markets" aria-labelledby="markets-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="markets-title"
          index="05"
          eyebrow="Coverage"
          title="Crypto, FX and India on one screen."
          lead="Crypto and FX work as soon as the page loads. NSE, BSE and MCX come through the broker account you already use."
        />
        <RevealGroup className="mt-16 grid border-t border-line md:grid-cols-3" stagger={0.1}>
          {MARKETS.map((m) => (
            <RevealItem key={m.id} className="group flex flex-col border-b border-line py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
              <p className="label">{m.label}</p>
              <p className="display mt-6 text-display-md">{m.wordmark}</p>
              <p className="num mt-2 text-[12px] text-fg-muted">{m.feed}</p>
              <p className="mt-6 text-[14.5px] leading-relaxed text-fg-secondary">{m.body}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-8" aria-label={`${m.label} examples`}>
                {m.tags.map((t) => (
                  <li key={t} className="num rounded-sm border border-line px-2 py-0.5 text-[11.5px] text-fg-secondary">
                    {t}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
