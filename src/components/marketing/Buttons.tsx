import { Magnetic } from "@/components/motion/Magnetic";
import { RollText } from "@/components/motion/RollText";
import { cn } from "@/components/ui/cn";
import { SiteLink } from "./SiteLink";

/**
 * Primary CTA: solid rectangle, rolling label, magnetic on fine pointers.
 * `tone` is the section it sits on: on ink it is bone, on bone it is ink.
 */
export function PrimaryCta({
  href,
  children,
  tone = "dark",
  external,
  className,
  cursor = "Open",
}: {
  href: string;
  children: string;
  tone?: "dark" | "light";
  external?: boolean;
  className?: string;
  cursor?: string;
}) {
  const cls = cn(
    "group/roll inline-flex h-14 items-center gap-4 rounded-[4px] px-7 text-[15px] font-medium tracking-[-0.01em]",
    "transition-colors duration-500",
    tone === "dark" ? "bg-bone text-ink hover:bg-white" : "bg-ink text-bone hover:bg-black",
    className,
  );
  const inner = (
    <>
      <RollText>{children}</RollText>
      <span aria-hidden className="inline-block h-[6px] w-[6px] bg-signal transition-transform duration-500 group-hover/roll:scale-[1.6]" />
    </>
  );
  return (
    <Magnetic strength={0.18}>
      {external ? (
        <a href={href} target="_blank" rel="noreferrer noopener" className={cls} data-cursor={cursor}>
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <SiteLink href={href} className={cls} data-cursor={cursor}>
          {inner}
        </SiteLink>
      )}
    </Magnetic>
  );
}

/** Text link: rolling label, faint baseline with a signal underline that draws on hover. */
export function TextLink({
  href,
  children,
  external,
  className,
  arrow = true,
}: {
  href: string;
  children: string;
  external?: boolean;
  className?: string;
  arrow?: boolean;
}) {
  const cls = cn("mk-link group/roll text-[15px] font-medium tracking-[-0.01em]", className);
  const inner = (
    <>
      <RollText>{children}</RollText>
      {arrow ? (
        <span aria-hidden className="mk-mono text-[13px] transition-transform duration-500 group-hover/roll:translate-x-1">
          {external ? "↗" : "→"}
        </span>
      ) : null}
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cls} data-cursor="Open">
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  if (href.startsWith("#"))
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  return (
    <SiteLink href={href} className={cls}>
      {inner}
    </SiteLink>
  );
}
