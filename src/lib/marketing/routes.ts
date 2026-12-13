const SITE_ROUTES = new Set(["/", "/platform", "/engine", "/security", "/about"]);

/** True for the public marketing pages (cheap to prefetch); product routes are not. */
export function isSiteRoute(href: string): boolean {
  const path = href.split(/[?#]/)[0] || "/";
  return SITE_ROUTES.has(path.length > 1 ? path.replace(/\/$/, "") : path);
}
