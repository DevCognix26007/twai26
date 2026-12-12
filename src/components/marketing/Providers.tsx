"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Motion respects the OS reduced-motion setting across the marketing site. */
export function MarketingProviders({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
