import { MARKETS } from "@/components/home/content";
import { IndexLabel, MaskLines, Rise } from "../motion";

/** Coverage: three full-width rows, giant label word left, venue detail right. No prices. */
export function Markets() {
  return (
    <section aria-labelledby="markets-title" className="mk-dark mk-section">
      <div className="mk-wrap">
        <IndexLabel index="04">Coverage</IndexLabel>
        <MaskLines
          id="markets-title"
          lines={["Global crypto and FX.", "India's exchanges", "through your broker."]}
          className="mk-display mk-h2 mt-8"
        />
        <ul className="mt-20 border-t border-[rgb(238_236_230/0.12)] lg:mt-28">
          {MARKETS.map((m) => (
            <li key={m.id} className="group relative border-b border-[rgb(238_236_230/0.12)]">
              <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
              <Rise>
              <div className="mk-grid items-end gap-y-6 py-10 transition-transform duration-700 ease-out-expo lg:py-14 lg:group-hover:translate-x-6">
                <h3 className="col-span-12 text-[clamp(3rem,1rem+7vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.055em] lg:col-span-7">{m.label}</h3>
                <div className="col-span-12 lg:col-span-5">
                  <p className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <span className="text-[22px] font-medium tracking-[-0.03em]">{m.wordmark}</span>
                    <span className="mk-label mk-muted">{m.feed}</span>
                  </p>
                  <p className="mk-small mk-muted mt-4 max-w-[52ch]">{m.body}</p>
                  <p className="mk-label mt-5 text-bone">{m.tags.join(" · ")}</p>
                </div>
              </div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
