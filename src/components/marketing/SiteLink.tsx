"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";
import { isSiteRoute } from "@/lib/marketing/routes";

/**
 * Link that prefetches marketing pages as usual but only warms product routes (the terminal
 * and its heavy shell) on hover or focus, so the marketing site never downloads product code
 * just because a CTA scrolled into view.
 */
export function SiteLink({ href, onPointerEnter, onFocus, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter();
  if (isSiteRoute(href)) return <Link href={href} onPointerEnter={onPointerEnter} onFocus={onFocus} {...rest} />;
  const warm = () => router.prefetch(href);
  return (
    <Link
      href={href}
      prefetch={false}
      onPointerEnter={(e) => {
        warm();
        onPointerEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      {...rest}
    />
  );
}
