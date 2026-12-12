import { cn } from "@/components/ui/cn";

/**
 * Hover text roll: the label slides up and an identical copy rolls in from below.
 * Pure CSS (group-hover on the nearest `.group/roll` ancestor), transform only.
 */
export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex overflow-hidden align-top", className)}>
      <span className="block transition-transform duration-[600ms] ease-out-expo group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full motion-reduce:transition-none">
        {children}
      </span>
      <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-[600ms] ease-out-expo group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0 motion-reduce:transition-none">
        {children}
      </span>
    </span>
  );
}
