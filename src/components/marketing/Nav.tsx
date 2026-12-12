"use client";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RollText } from "@/components/motion/RollText";
import { cn } from "@/components/ui/cn";
import { GITHUB_URL } from "@/components/home/content";
import { PrimaryCta } from "./Buttons";
import { EASE } from "./motion";

export const SITE_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/engine", label: "Engine" },
  { href: "/security", label: "Security" },
  { href: "/about", label: "About" },
] as const;

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.035em]", className)}>
      <span aria-hidden className="inline-block h-2 w-2 bg-signal" />
      TradingWave
    </span>
  );
}

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

/**
 * Fixed site nav: transparent over the hero, solid ink with a hairline after 40px,
 * hides while scrolling down and returns on scroll up. Phones get a full-screen ink menu.
 */
export function Nav() {
  const path = norm(usePathname() ?? "/");
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    const on = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLink.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-500 ease-out-expo",
        solid || open ? "border-[rgb(238_236_230/0.12)] bg-ink" : "border-transparent bg-transparent",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <nav aria-label="Site" className="mk-wrap flex h-[72px] items-center gap-8 text-bone">
        <Link href="/" aria-label="TradingWave AI home" className="relative">
          <Wordmark />
        </Link>
        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {SITE_LINKS.map((l) => {
            const active = path === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group/roll relative flex items-center gap-2 px-3 py-2 text-[14px] transition-colors duration-300 hover:text-bone",
                    active ? "text-bone" : "text-bone/70",
                  )}
                >
                  {active ? <span aria-hidden className="h-[5px] w-[5px] bg-signal" /> : null}
                  <RollText>{l.label}</RollText>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="ml-auto hidden lg:ml-4 lg:block">
          <PrimaryCta href="/terminal" className="h-11 px-5 text-[14px]">
            Open the terminal
          </PrimaryCta>
        </div>
        <button
          ref={toggle}
          type="button"
          className="relative ml-auto flex h-11 items-center gap-3 px-1 lg:hidden"
          aria-expanded={open}
          aria-controls="mk-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="mk-label">{open ? "Close" : "Menu"}</span>
          <span aria-hidden className="relative block h-3 w-6">
            <span className={cn("absolute left-0 right-0 top-[2px] h-px bg-bone transition-transform duration-500 ease-out-expo", open && "top-[6px] rotate-45")} />
            <span className={cn("absolute left-0 right-0 top-[9px] h-px bg-bone transition-transform duration-500 ease-out-expo", open && "top-[6px] -rotate-45")} />
          </span>
        </button>
      </nav>
    </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mk-menu"
            data-lenis-prevent
            className="fixed inset-0 z-[45] flex flex-col bg-ink pt-[96px] text-bone lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="mk-wrap flex flex-col">
              {[{ href: "/", label: "Home" }, ...SITE_LINKS].map((l, i) => (
                <li key={l.href} className="overflow-hidden border-b border-[rgb(238_236_230/0.12)]">
                  <motion.div initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.8, ease: EASE, delay: 0.12 + i * 0.06 }}>
                    <Link
                      ref={i === 0 ? firstLink : undefined}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={path === l.href ? "page" : undefined}
                      className="flex items-baseline justify-between py-3 text-[clamp(2.5rem,12vw,4.5rem)] font-medium leading-[1] tracking-[-0.045em]"
                    >
                      {l.label}
                      <span className="mk-label text-bone/70">0{i + 1}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="mk-wrap mt-auto flex flex-col gap-6 pb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <PrimaryCta href="/terminal">Open the terminal</PrimaryCta>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer noopener" className="mk-label text-bone/70">
                Source on GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
