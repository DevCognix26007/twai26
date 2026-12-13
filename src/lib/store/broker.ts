"use client";
import { create } from "zustand";

export type IndiaProvider = "kite" | "angel";

export interface BrokerLinkStatus {
  configured: boolean;
  connected: boolean;
  userName: string | null;
  liveOrdersEnabled: boolean;
}

export interface ServerStatus {
  kite: BrokerLinkStatus;
  angel: BrokerLinkStatus;
  /** The broker currently feeding NSE / BSE / MCX (null when none is configured). */
  india: BrokerLinkStatus & { provider: IndiaProvider | null };
  /** Server-side India paper book (Redis + cron) is configured. */
  paperServer?: boolean;
  gemini: { configured: boolean; model: string | null };
  checkedAt: number;
}

/** Built for the static GitHub Pages showcase: no server routes exist. */
export const STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

/** Shown wherever a broker-backed feature has no TWAI server to run on. */
export const NO_SERVER_NOTE = "Runs on the TWAI server deploy";
export const NO_SERVER_INDIA = "India quotes need a broker connection on the TWAI server.";

interface BrokerState {
  status: ServerStatus | null;
  error: string | null;
  /** True when there is no TWAI server to ask (static export, or /api/status unreachable / not deployed). */
  noServer: boolean;
  loading: boolean;
  refresh: () => Promise<void>;
}

export const useBroker = create<BrokerState>((set) => ({
  status: null,
  error: null,
  noServer: STATIC_EXPORT,
  loading: false,
  refresh: async () => {
    // The static GitHub Pages showcase has no server routes: report that instead of probing a 404.
    if (STATIC_EXPORT) {
      set({ status: null, noServer: true, error: "No TWAI server in this static showcase (broker APIs and server storage not configured).", loading: false });
      return;
    }
    set({ loading: true });
    let res: Response;
    try {
      res = await fetch("/api/status", { cache: "no-store" });
    } catch (e) {
      // Network failure: the server is unreachable.
      set({ status: null, noServer: true, error: `TWAI server unreachable (${(e as Error).message})`, loading: false });
      return;
    }
    if (res.status === 404 || res.status === 405) {
      // No /api/status route on this host (a static deploy).
      set({ status: null, noServer: true, error: `No TWAI server on this host (HTTP ${res.status})`, loading: false });
      return;
    }
    if (!res.ok) {
      set({ noServer: false, error: `HTTP ${res.status}`, loading: false });
      return;
    }
    try {
      const body = (await res.json()) as Omit<ServerStatus, "checkedAt">;
      if (!body || typeof body !== "object" || !("india" in body)) throw new Error("not a TWAI status response");
      set({ status: { ...body, checkedAt: Date.now() }, error: null, noServer: false, loading: false });
    } catch (e) {
      // A page that is not JSON (e.g. a static host's fallback HTML): no server routes here.
      set({ status: null, noServer: true, error: `No TWAI server on this host (${(e as Error).message})`, loading: false });
    }
  },
}));

export const PROVIDER_LABEL: Record<IndiaProvider, string> = { kite: "Zerodha Kite", angel: "Angel One" };

/** Where a disconnected provider signs in: Kite redirects; Angel One signs in on the Settings form. */
export const PROVIDER_LOGIN_HREF: Record<IndiaProvider, string> = {
  kite: "/api/broker/kite/login",
  angel: "/settings#angel-login",
};
