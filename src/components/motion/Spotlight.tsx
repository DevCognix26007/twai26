"use client";
import { useRef, type HTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/components/ui/cn";

/**
 * Card wrapper with a soft light that follows the pointer (CSS variables only, no
 * re-renders) and a hairline border that brightens near the cursor. Fine pointers only.
 */
export function Spotlight({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={cn("spotlight group/spot relative", className)} {...rest}>
      {children}
    </div>
  );
}
