import { describe, expect, it } from "vitest";
import { connDot, connLabel } from "@/components/common/states";
import { deriveAgents, type AgentInputs } from "@/lib/agents";
import { DEFAULT_CONNECTIONS } from "@/lib/store/health";

const NOW = 1_800_000_000_000;
const idleJob = { state: "idle" as const, startedAt: null, finishedAt: null, message: null };
const base: AgentInputs = {
  now: NOW,
  binanceWs: { ...DEFAULT_CONNECTIONS["binance-ws"]!, status: "connected", lastMessageAt: NOW - 500 },
  binanceRest: { ...DEFAULT_CONNECTIONS["binance-rest"]!, status: "connected" },
  ecb: { ...DEFAULT_CONNECTIONS.ecb!, status: "connected", lastMessageAt: NOW - 3600_000 },
  activeStreams: 6,
  strategies: 0,
  backtest: idleJob,
  research: idleJob,
  broker: null,
  paper: { openOrders: 0, positions: 0, unpriced: 0, killSwitch: false, dailyLossHit: false },
};

describe("no-server and signed-out broker states are never errors", () => {
  it("needs_server shows a neutral dot labelled Needs server", () => {
    expect(connDot("needs_server")).toBe("idle");
    expect(connLabel("needs_server")).toBe("Needs server");
  });
  it("not_connected shows Not connected, not Error", () => {
    expect(connDot("not_connected")).not.toBe("error");
    expect(connLabel("not_connected")).toBe("Not connected");
    expect(connLabel("error")).toBeUndefined();
  });
  it("Execution AI stops 'checking' when there is no server", () => {
    const ex = (i: AgentInputs) => deriveAgents(i).find((a) => a.id === "execution")!;
    expect(ex(base).state).toBe("processing");
    expect(ex({ ...base, brokerNoServer: true }).state).toBe("not_configured");
  });
});
