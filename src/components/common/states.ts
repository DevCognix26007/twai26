import type { AgentState } from "@/lib/agents";
import type { DotState } from "@/components/ui/StatusDot";
import type { ConnStatus } from "@/lib/store/health";

export function agentDot(s: AgentState): DotState {
  return s;
}

export const AGENT_STATE_LABEL: Record<AgentState, string> = {
  idle: "Idle",
  processing: "Processing",
  connected: "Connected",
  degraded: "Degraded",
  error: "Error",
  not_configured: "Not configured",
};

export function connDot(s: ConnStatus): DotState {
  switch (s) {
    case "connected":
      return "connected";
    case "connecting":
      return "connecting";
    case "degraded":
      return "degraded";
    case "disconnected":
      return "disconnected";
    case "error":
      return "error";
    case "not_configured":
      return "not_configured";
    case "not_connected":
      return "degraded";
    case "needs_server":
    default:
      return "idle";
  }
}

/** Label override for connection states the dot vocabulary has no word for (undefined = the dot's own label). */
export function connLabel(s: ConnStatus): string | undefined {
  if (s === "needs_server") return "Needs server";
  if (s === "not_connected") return "Not connected";
  return undefined;
}

/** Where a configured-but-signed-out broker signs in (both on Settings; Angel One's form renders there). */
export const CONN_SIGNIN_HREF: Record<string, string> = {
  angel: "/settings#angel-login",
  kite: "/settings#broker",
};
