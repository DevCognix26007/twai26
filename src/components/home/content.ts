/**
 * Copy for the public home page. Every claim describes what the code actually does;
 * there are no invented metrics here. Counts come from the real configuration.
 */
import type { AgentId } from "@/lib/agents";
import { CRYPTO_UNIVERSE } from "@/lib/data/binance";
import { FX_PAIRS } from "@/lib/data/frankfurter";

export const GITHUB_URL = "https://github.com/devcognix24777/twai24";

export const AGENT_ORDER: AgentId[] = ["market", "strategy", "backtest", "execution", "risk", "research", "portfolio", "system"];

export const AGENT_DETAIL: Record<AgentId, { name: string; role: string; detail: string; href: string; cta: string }> = {
  market: {
    name: "Market Data AI",
    role: "Live global feeds",
    detail: "One multiplexed Binance WebSocket with host fail-over, ECB reference rates, and NSE · BSE · MCX quotes from your own broker.",
    href: "/markets",
    cta: "Open Markets",
  },
  strategy: {
    name: "Strategy AI",
    role: "Strategy creation",
    detail: "A rule-based builder: conditions over indicators, start from templates such as EMA trend-follow or RSI mean reversion.",
    href: "/strategies",
    cta: "Build a strategy",
  },
  backtest: {
    name: "Backtesting AI",
    role: "Historical simulation",
    detail: "Replays a strategy over real Binance klines or broker history and reports CAGR, max drawdown, Sharpe and win rate.",
    href: "/backtest",
    cta: "Run a backtest",
  },
  execution: {
    name: "Execution AI",
    role: "Broker connectivity",
    detail: "Paper fills at the last real price. Live orders route through Zerodha Kite only when you switch them on, server-side.",
    href: "/paper",
    cta: "Paper trade",
  },
  risk: {
    name: "Risk AI",
    role: "Risk surveillance",
    detail: "Watches exposure, concentration and drawdown. Order and position limits, a daily loss limit and a kill switch guard every order.",
    href: "/risk",
    cta: "See risk",
  },
  research: {
    name: "Research AI",
    role: "Quantitative research",
    detail: "Indicator studies on real candles: Bollinger Bands, RSI and the distribution of log returns.",
    href: "/research",
    cta: "Open Research",
  },
  portfolio: {
    name: "Portfolio AI",
    role: "Portfolio intelligence",
    detail: "Marks the paper book to live prices and brings in your Angel One or Kite holdings alongside it.",
    href: "/portfolio",
    cta: "View portfolio",
  },
  system: {
    name: "System AI",
    role: "Uptime and recovery",
    detail: "Tracks feed health, latency and reconnects, and brings streams back automatically when they go quiet.",
    href: "/system",
    cta: "System health",
  },
};

export const STATS = [
  { value: 8, label: "Specialist agents", note: "under one orchestrating core" },
  { value: CRYPTO_UNIVERSE.length, label: "Crypto pairs streamed", note: "Binance spot, pushed every second" },
  { value: FX_PAIRS.length, label: "FX reference pairs", note: "ECB daily fixings" },
  { value: 0, label: "Simulated prices", note: "every number is real or labelled" },
] as const;

export const ENGINE_STEPS = [
  {
    id: "research",
    index: "01",
    title: "Research",
    kicker: "Find an edge on real history.",
    body: "Pull real candles, study indicators, write a rule-based strategy and backtest it with fees and slippage. No synthetic data, ever.",
    points: ["Binance klines and broker history", "CAGR, drawdown, Sharpe, win rate", "Plain-language explanations (optional Gemini)"],
    href: "/research",
  },
  {
    id: "paper",
    index: "02",
    title: "Paper trading",
    kicker: "Rehearse against the live tape.",
    body: "Orders match against the last real price as it streams in. Your book is labelled paper everywhere and guarded by the same limits you'd use live.",
    points: ["Fills at the last real price", "Order, position and daily-loss limits", "One-tap kill switch"],
    href: "/paper",
  },
  {
    id: "live",
    index: "03",
    title: "Live execution",
    kicker: "Graduate through your own broker.",
    body: "When you're ready, connect your own broker account. Keys stay on the server, and live order placement stays off until you explicitly enable it.",
    points: ["Zerodha Kite Connect orders (opt-in)", "Angel One SmartAPI data and holdings", "Credentials never reach the browser"],
    href: "/settings",
  },
] as const;

export const MARKETS = [
  {
    id: "crypto",
    label: "Crypto",
    wordmark: "Binance",
    feed: "Spot · WebSocket + REST",
    body: "Twelve USDT pairs stream continuously with automatic host fail-over to Binance's market-data endpoints. No keys required.",
    tags: ["BTC", "ETH", "SOL", "BNB", "XRP", "+7"],
  },
  {
    id: "fx",
    label: "Foreign exchange",
    wordmark: "ECB",
    feed: "Reference rates · via Frankfurter",
    body: "European Central Bank daily fixings for majors and INR crosses. Shown as reference rates for information. They are not tradable quotes.",
    tags: ["EUR/USD", "USD/INR", "GBP/USD", "USD/JPY"],
  },
  {
    id: "india",
    label: "India",
    wordmark: "NSE · BSE · MCX",
    feed: "Angel One SmartAPI · Zerodha Kite",
    body: "Equities, indices and MCX front-month futures through the broker you already use, with your own daily sign-in.",
    tags: ["Angel One", "Zerodha Kite"],
  },
] as const;

export const PRINCIPLES = [
  {
    title: "Real data only",
    body: "Every price comes from Binance, the ECB or your broker. If a feed drops, the screen says connecting, stale or unreachable. It never fills the gap with a guess.",
  },
  {
    title: "Paper by default",
    body: "Live order placement stays disabled until the server is explicitly configured for it. Paper is the default for everything.",
  },
  {
    title: "Keys stay server-side",
    body: "Broker credentials live in server environment variables and HTTP-only sessions. The status API reports booleans only.",
  },
  {
    title: "Risk checks on every order",
    body: "Order and position caps, a daily loss limit and a kill switch are enforced before any order is accepted.",
  },
] as const;

/** Deeper capability notes per agent for the Platform page (what the code does today). */
export const AGENT_POINTS: Record<AgentId, string[]> = {
  market: ["Multiplexed Binance WebSocket with host fail-over", "ECB reference rates via Frankfurter", "NSE · BSE · MCX through Angel One or Kite"],
  strategy: ["Conditions over EMA, SMA, RSI, MACD, Bollinger", "Templates: trend-follow, mean reversion", "Strategies saved locally in your browser"],
  backtest: ["Real Binance klines or broker history", "Fees and slippage modelled", "CAGR, max drawdown, Sharpe, win rate"],
  execution: ["Paper fills at the last real price", "Kite orders server-side, opt-in only", "Every order passes the risk gate first"],
  risk: ["Order and position caps", "Daily loss limit", "One-tap kill switch"],
  research: ["Bollinger and RSI studies", "Distribution of log returns", "Optional plain-language explanations"],
  portfolio: ["Paper book marked to live prices", "Angel One and Kite holdings", "Exposure by asset and venue"],
  system: ["Feed latency and message freshness", "Reconnect counts and recovery", "Honest states: live, stale, unreachable"],
};

export const ORDER_FLOW = [
  { k: "01", t: "Signal", d: "A strategy rule fires on a closed, real candle." },
  { k: "02", t: "Risk gate", d: "Order size, position cap, daily loss limit and kill switch are checked." },
  { k: "03", t: "Route", d: "Paper by default. Live only through your broker when the server allows it." },
  { k: "04", t: "Fill", d: "Paper fills at the last real price; live fills come back from the broker." },
  { k: "05", t: "Mark", d: "The book is marked to the live tape, and Risk AI keeps watching." },
] as const;

export const SECURITY_ITEMS = [
  { t: "Server-side credentials", d: "Broker API keys live only in server environment variables. They are never bundled into the browser." },
  { t: "HTTP-only sessions", d: "Broker sessions are AES-256-GCM encrypted inside HTTP-only cookies keyed from your SESSION_SECRET, unreadable by page scripts." },
  { t: "Booleans, never secrets", d: "The status API answers only whether something is configured or connected, never key material." },
  { t: "Live orders opt-in", d: "Order placement is disabled unless KITE_ENABLE_LIVE_ORDERS=true is set on the server." },
  { t: "Hardened headers", d: "nosniff, strict referrer policy, frame denial and a locked-down permissions policy on every response." },
  { t: "Open and auditable", d: "The whole platform is open source, so every claim on this page can be checked in the code." },
] as const;

export const VALUES = [
  { t: "Show the truth", d: "A blank chart is better than an invented one. When a feed is down, the screen says so." },
  { t: "Make discipline the default", d: "Limits, paper trading first and a kill switch are part of the product, built in from day one." },
  { t: "Built for India, open to the world", d: "NSE, BSE and MCX alongside global crypto and FX, deployed close to Mumbai." },
  { t: "Sweat the details", d: "Readable numbers, quiet motion and a terminal that is pleasant to use for eight hours straight." },
] as const;
