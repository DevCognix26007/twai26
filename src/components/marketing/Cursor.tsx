"use client";
import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], [data-cursor], summary, label";

/**
 * Custom cursor for fine pointers: an 8px bone dot (difference blend), lerped, that grows
 * into a 56px ring with a short label over interactive elements. Off for touch and reduced
 * motion; text inputs keep the native cursor.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = dot.current;
    if (!fine || reduce || !el) return;
    const root = document.documentElement;
    root.classList.add("mk-cursor-on");
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    const REST = 8 / 56;
    let s = REST;
    let ts = REST;
    let shown = false;
    let raf = 0;
    let current: Element | null = null;

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      s += (ts - s) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${s})`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ts - s) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      const t = e.target instanceof Element ? e.target : null;
      const field = t?.closest("input, textarea, select");
      const hit = field ? null : t?.closest(INTERACTIVE) ?? null;
      el.style.opacity = field ? "0" : "1";
      if (hit !== current) {
        current = hit;
        const text = hit?.getAttribute("data-cursor") ?? "";
        ts = hit ? 1 : REST;
        el.dataset.ring = hit ? "1" : "0";
        if (label.current) label.current.textContent = text;
      }
      kick();
    };
    const onLeave = () => {
      shown = false;
      el.style.opacity = "0";
    };
    // A parked pointer should not leave a dot floating over the page while it scrolls past:
    // hide on scroll and bring it back on the next real pointer move.
    const onScroll = () => {
      if (!shown) return;
      shown = false;
      el.style.opacity = "0";
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      root.classList.remove("mk-cursor-on");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      data-ring="0"
      className="group/cur pointer-events-none fixed left-0 top-0 z-[100] flex h-14 w-14 items-center justify-center rounded-full border border-bone bg-bone opacity-0 mix-blend-difference transition-[background-color,opacity] duration-300 data-[ring=1]:bg-transparent"
      style={{ transform: "translate3d(-100px,-100px,0) scale(0.143)" }}
    >
      <span ref={label} className="mk-label whitespace-nowrap text-[10px] tracking-[0.1em] text-bone opacity-0 transition-opacity duration-300 group-data-[ring=1]/cur:opacity-100" />
    </div>
  );
}
