"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark, Wordmark } from "@/components/shell/Logo";
import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon";
import { RollText } from "@/components/motion/RollText";
import { GITHUB_URL } from "./content";
import { SiteButton } from "./SiteButton";

const LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/engine", label: "Engine" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
];

/** Minimal top nav for the public site: hairline + blur appear once the page scrolls. */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-slow ease-out-expo",
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <nav aria-label="Site" className="container-site flex h-16 items-center gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="TradingWave AI home">
          <LogoMark size={26} />
          <Wordmark />
        </Link>
        <ul className="ml-4 hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={path === l.href ? "page" : undefined}
                className={cn(
                  "group/roll relative px-3 py-2 text-[14px] transition-colors duration-fast hover:text-fg",
                  path === l.href ? "text-fg" : "text-fg-secondary",
                )}
              >
                <RollText>{l.label}</RollText>
                {path === l.href ? <span aria-hidden className="absolute inset-x-3 bottom-0.5 h-px bg-fg" /> : null}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1 px-3 py-2 text-[14px] text-fg-secondary transition-colors duration-fast hover:text-fg"
            >
              GitHub
              <Icon name="arrowUpRight" size={13} />
              <span className="sr-only"> on GitHub (opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <SiteButton href="/terminal" size="sm" className="hidden sm:inline-flex" icon={null}>
            Open terminal
          </SiteButton>
          <button
            ref={btn}
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-fg hover:bg-surface-2 md:hidden"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "x" : "menu"} size={18} />
          </button>
        </div>
      </nav>
      {open ? (
        <div id="site-menu" className="container-site animate-page-in pb-6 md:hidden">
          <ul className="flex flex-col border-t border-line pt-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex h-14 items-center justify-between border-b border-line text-[22px] font-semibold tracking-tight text-fg">
                  {l.label}
                  <Icon name="chevronRight" size={18} className="text-fg-muted" />
                </Link>
              </li>
            ))}
            <li>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer noopener" className="flex h-12 items-center justify-between border-b border-line text-[15px] text-fg">
                Open source on GitHub
                <Icon name="arrowUpRight" size={16} className="text-fg-muted" />
              </a>
            </li>
          </ul>
          <SiteButton href="/terminal" className="mt-5 w-full">
            Open terminal
          </SiteButton>
        </div>
      ) : null}
    </header>
  );
}
