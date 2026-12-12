import type { NextConfig } from "next";

/**
 * Two targets from one codebase:
 *  - default: full server build (Vercel / Node) with broker API routes.
 *  - STATIC_EXPORT=1: static showcase for GitHub Pages (no API routes; broker
 *    features show "not configured"). BASE_PATH sets the sub-path, e.g. /twai24.
 */
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH || "";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_STATIC_EXPORT: isStatic ? "1" : "0", NEXT_PUBLIC_BASE_PATH: basePath },
  ...(isStatic
    ? { output: "export", basePath: basePath || undefined, trailingSlash: true, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
