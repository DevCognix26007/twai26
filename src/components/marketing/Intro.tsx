"use client";
import { useEffect } from "react";

/** Overlay markup plus the skip handlers (click, key, wheel, touch) and a hard stop at 1.5s. */
export function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("mk-intro")) return;
    const end = () => root.classList.remove("mk-intro");
    const t = window.setTimeout(end, 1500);
    const opts = { once: true, passive: true } as const;
    window.addEventListener("pointerdown", end, opts);
    window.addEventListener("keydown", end, opts);
    window.addEventListener("wheel", end, opts);
    window.addEventListener("touchstart", end, opts);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", end);
      window.removeEventListener("keydown", end);
      window.removeEventListener("wheel", end);
      window.removeEventListener("touchstart", end);
    };
  }, []);
  return (
    <div className="mk-intro-overlay" aria-hidden>
      <div className="mk-intro-line" />
    </div>
  );
}
