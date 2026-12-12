"use client";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { useReduced } from "@/components/motion/useReduced";

/** Lets the hero orb drift a few pixels against the cursor and sink slightly on scroll. */
export function OrbParallax({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReduced();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 40, damping: 18, mass: 0.8 });
  const x = useTransform(sx, (v) => v * -28);
  const y = useTransform(sy, (v) => v * -20);
  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const on = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, [reduce, mx, my]);
  return (
    <motion.div aria-hidden className={className} style={reduce ? undefined : { x, y }}>
      {children}
    </motion.div>
  );
}
