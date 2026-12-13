import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { ownerLockEnabled } from "@/lib/owner-token";
import { middleware } from "@/middleware";

describe("owner lock", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is off without SESSION_SECRET and server storage (static export, local dev)", () => {
    expect(ownerLockEnabled({})).toBe(false);
    expect(ownerLockEnabled({ SESSION_SECRET: "x" })).toBe(false);
    expect(ownerLockEnabled({ KV_REST_API_URL: "https://kv" })).toBe(false);
    expect(ownerLockEnabled({ KV_REST_API_URL: "https://kv", SESSION_SECRET: "x" })).toBe(true);
  });

  it("passes every request through when the lock is off", async () => {
    vi.stubEnv("KV_REST_API_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("TWAI_OWNER_PASSWORD", "");
    const res = await middleware(new NextRequest("https://twai.test/terminal"));
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("never locks the marketing site, but locks the product and its APIs", async () => {
    vi.stubEnv("TWAI_OWNER_PASSWORD", "owner-password");
    vi.stubEnv("SESSION_SECRET", "test-secret");
    for (const p of ["/", "/platform", "/engine", "/security", "/about", "/login"]) {
      const res = await middleware(new NextRequest(`https://twai.test${p}`));
      expect(res.headers.get("x-middleware-next"), p).toBe("1");
    }
    const page = await middleware(new NextRequest("https://twai.test/terminal"));
    expect(page.status).toBe(307);
    expect(page.headers.get("location")).toContain("/login?next=%2Fterminal");
    const api = await middleware(new NextRequest("https://twai.test/api/paper/india"));
    expect(api.status).toBe(401);
  });
});
