"use client";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useMemo, useRef } from "react";
import { cn } from "@/components/ui/cn";
import { parseEmphasis, plainText } from "@/lib/motion/text";
import { useReduced } from "./useReduced";

function Word({ children, progress, range, em }: { children: string; progress: MotionValue<number>; range: [number, number]; em?: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={cn("inline-block will-change-[opacity,transform]", em && "serif-em text-brand-violet-text")}>
      {children}
    </motion.span>
  );
}

/**
 * Scroll-linked reading: each word inks in from faint to full as the paragraph moves
 * through the viewport, so the sentence is "read" by scrolling. `*word*` becomes the
 * serif accent. Reduced motion renders the finished sentence.
 */
export function ScrollWords({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" | "h3" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = useMemo(
    () => parseEmphasis(text).flatMap((t) => (t.text + (t.suffix ?? "")).split(/\s+/).filter(Boolean).map((w) => ({ w, em: t.em }))),
    [text],
  );
  return (
    <div ref={ref}>
      <Tag className={className}>
        <span className="sr-only">{plainText(text)}</span>
        <span aria-hidden>
          {words.map((t, i) =>
            reduce ? (
              <span key={i} className={cn(t.em && "serif-em text-brand-violet-text")}>
                {t.w}{" "}
              </span>
            ) : (
              <span key={i}>
                <Word progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]} em={t.em}>
                  {t.w}
                </Word>{" "}
              </span>
            ),
          )}
        </span>
      </Tag>
    </div>
  );
}
