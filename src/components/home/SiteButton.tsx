import Link from "next/link";
import { RollText } from "@/components/motion/RollText";
import { cn } from "@/components/ui/cn";
import { Icon, type IconName } from "@/components/ui/Icon";

const VARIANT = {
  ink: "bg-surface-inverse text-fg-inverse hover:bg-fg/85",
  outline: "border border-line-strong bg-surface-1 text-fg hover:border-fg",
  ghost: "text-fg hover:bg-surface-2",
} as const;

/** Rectangular CTA: rolling label on hover, arrow nudges. */
export function SiteButton({
  href,
  children,
  variant = "ink",
  size = "md",
  icon = "arrowUpRight",
  external,
  className,
}: {
  href: string;
  children: string;
  variant?: keyof typeof VARIANT;
  size?: "sm" | "md" | "lg";
  icon?: IconName | null;
  external?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group/roll relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-md font-medium",
    "transition-[background-color,border-color,transform] duration-base ease-out-expo active:scale-[0.98]",
    size === "sm" ? "h-9 px-3.5 text-[13px]" : size === "lg" ? "h-12 px-5 text-[15px]" : "h-10 px-4 text-[14px]",
    VARIANT[variant],
    className,
  );
  const inner = (
    <>
      <RollText>{children}</RollText>
      {icon ? <Icon name={icon} size={15} className="transition-transform duration-slow ease-out-expo group-hover/roll:translate-x-0.5 group-hover/roll:-translate-y-0.5" /> : null}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer noopener">
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
