import { PRINCIPLES } from "@/components/home/content";
import { IndexLabel, MaskLines, Rise, RiseNumber, Rule } from "../motion";

export function Principles({ index = "05" }: { index?: string }) {
  return (
    <section aria-labelledby="principles-title" className="mk-light mk-section">
      <div className="mk-wrap">
        <IndexLabel index={index}>Principles</IndexLabel>
        <MaskLines id="principles-title" lines={["Discipline is", "the product."]} className="mk-display mk-h2 mt-8" />
        <ol className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <Rule delay={i * 0.1} />
              <Rise delay={0.1 + i * 0.08} y={16}>
                <RiseNumber value={String(i + 1).padStart(2, "0")} delay={i * 0.08} className="mk-mono mt-6 text-[clamp(48px,4.4vw,72px)] leading-none tracking-[-0.04em]" />
                <h3 className="mt-8 text-[24px] font-medium leading-[1.1] tracking-[-0.03em]">{p.title}</h3>
                <p className="mk-small mk-muted mt-4 max-w-[36ch]">{p.body}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
