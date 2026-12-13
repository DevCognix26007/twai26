"use client";
import { useEffect } from "react";
import { REVEAL_SCRIPT } from "./intro-script";

/**
 * Boots the shared reveal observer when the site is reached by client-side navigation (inline
 * scripts in a streamed layout do not execute then). On a full load the inline copy already ran.
 * Also scopes native smooth anchor scrolling (`html.mk-site`) to the marketing site.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("mk-site");
    if (!(window as Window & { __mkReveal?: number }).__mkReveal) {
      const s = document.createElement("script");
      s.textContent = REVEAL_SCRIPT;
      document.head.appendChild(s);
    }
    // Leaving the site for the product: drop the site-only smooth scrolling.
    return () => root.classList.remove("mk-site");
  }, []);
  return null;
}
