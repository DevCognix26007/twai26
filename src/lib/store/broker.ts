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

interface BrokerState {
  status: ServerStatus | null;
  error: string | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

export const useBroker = create<BrokerState>((set) => ({
  status: null,
  error: null,
  loading: false,
  refresh: async () => {
    // The static GitHub Pages showcase has no server routes: report that instead of probing a 404.
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      set({ status: null, error: "No TWAI server in this static showcase (broker APIs and server storage not configured).", loading: false });
      return;
    }
    set({ loading: true });
    try {
      const res = await fetch("/api/status", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const body = (await res.json()) as Omit<ServerStatus, "checkedAt">;
      set({ status: { ...body, checkedAt: Date.now() }, error: null, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
}));

export const PROVIDER_LABEL: Record<IndiaProvider, string> = { kite: "Zerodha Kite", angel: "Angel One" };

/** Where a disconnected provider signs in: Kite redirects; Angel One signs in on the Settings form. */
export const PROVIDER_LOGIN_HREF: Record<IndiaProvider, string> = {
  kite: "/api/broker/kite/login",
  angel: "/settings#angel-login",
};
