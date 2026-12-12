"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE_IO } from "./motion";

let navigated = false;

/**
 * Route change curtain: after a client-side navigation between marketing pages, an ink panel
 * lifts off the new page (0.55s). Never on the first load, so content is never covered for SEO.
 */
export function Curtain() {
  const reduce = useReducedMotion();
  const [show] = useState(() => navigated);
  useEffect(() => {
    navigated = true;
  }, []);
  if (!show || reduce) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] origin-top bg-ink"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.55, ease: EASE_IO, delay: 0.05 }}
    >
      <div className="absolute inset-x-0 bottom-0 h-px bg-signal" />
    </motion.div>
  );
}
