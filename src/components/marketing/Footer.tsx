import Link from "next/link";
import { SiteLink } from "./SiteLink";
import { GITHUB_URL } from "@/components/home/content";
import { IstClock } from "./IstClock";
import { Wordmark } from "./Nav";

const COLS = [
  {
    title: "Platform",
    links: [
      { href: "/platform", label: "Platform" },
      { href: "/engine", label: "Engine" },
      { href: "/security", label: "Security" },
      { href: "/about", label: "About" },
    ],
  },
  {
    title: "Product",
    links: [
      { href: "/terminal", label: "Terminal" },
      { href: "/markets", label: "Markets" },
      { href: "/paper", label: "Paper" },
      { href: "/backtest", label: "Backtest" },
    ],
  },
  { title: "Open source", links: [{ href: GITHUB_URL, label: "GitHub", external: true }] },
] as const;

export function Footer() {
  return (
    <footer className="mk-dark relative border-t border-[rgb(238_236_230/0.12)]">
      <div className="mk-wrap pb-10 pt-20 lg:pt-28">
        <div className="mk-grid gap-y-14">
          <div className="col-span-12 lg:col-span-5">
            <Link href="/" aria-label="TradingWave AI home">
              <Wordmark className="text-[20px]" />
            </Link>
            <p className="mk-small mk-muted mt-5 max-w-[34ch]">An open-source AI trading desk for crypto, FX and Indian markets.</p>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title} className="col-span-6 sm:col-span-4 lg:col-span-2">
              <h2 className="mk-label mk-muted">{c.title}</h2>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {"external" in l ? (
                      <a href={l.href} target="_blank" rel="noreferrer noopener" className="mk-link text-[15px]">
                        {l.label} <span aria-hidden className="mk-mono text-[12px]">↗</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      <SiteLink href={l.href} className="mk-link text-[15px]">
                        {l.label}
                      </SiteLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-20 flex flex-col gap-6 border-t border-[rgb(238_236_230/0.12)] pt-6 lg:flex-row lg:items-start lg:justify-between">
          <p className="mk-small mk-muted max-w-[78ch]">
            © 2026 TradingWave AI. Market data from Binance, the European Central Bank via Frankfurter, and your connected broker. Nothing here is investment advice.
          </p>
          <IstClock />
        </div>
      </div>
    </footer>
  );
}
