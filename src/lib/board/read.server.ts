import { ConnectorType, type CallToolResult } from "@/lib/app-data/types";
import type { Books, BrokerBook, Fill, FuturesBook, Holding, MoneyLine, RoiBook, RoiFill, SolWallet } from "./types";

const RPCS = [
  "https://api.mainnet-beta.solana.com",
  "https://solana-rpc.publicnode.com",
  "https://rpc.ankr.com/solana",
];

const WALLETS: { id: string; label: string; address: string }[] = [
  { id: "main", label: "Main bot", address: "2h1bdnQt4wPQwWfDAy6XPeG4xPE8U9nPJ3x4HLTYJKaT" },
  { id: "2WnG", label: "Owner 2WnG", address: "2WnGf2egUKdZCrtdRCHaF9wxkHFdysKFq41TMbhvU3K2" },
  { id: "99b3", label: "Owner 99b3", address: "99b3TTjsMzDj4ReVKguouxBLB3ppnwdSUHom9AMagB3J" },
  { id: "2zWD", label: "Owner 2zWD", address: "2zWDSfnVS9SHH3vnVdAdKjp5PPxMttu7W1Cm4LMw1Ebn" },
  { id: "BTS9", label: "Owner BTS9", address: "BTS9XzbKWeYguRuZJWNmq5bDJ5yeDeYGvU1oiiAC9515" },
  { id: "QbLD", label: "Owner QbLD", address: "QbLDk2qKU9f52XABsquGb8t9MU2Hh8gnzojj2eubH5p" },
];

async function rpc(method: string, params: unknown): Promise<unknown> {
  let last = "rpc failed";
  for (const url of RPCS) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
        signal: AbortSignal.timeout(12000),
      });
      const body = (await res.json()) as { result?: unknown; error?: { message?: string } };
      if (body.error) {
        last = body.error.message || "rpc error";
        continue;
      }
      return body.result;
    } catch (err) {
      last = err instanceof Error ? err.message : "rpc failed";
    }
  }
  throw new Error(last);
}

function lamportsOf(result: unknown): number | null {
  if (result && typeof result === "object" && "value" in result) {
    const value = (result as { value?: unknown }).value;
    return typeof value === "number" ? value : null;
  }
  return null;
}

function solString(lamports: number): string {
  const whole = Math.trunc(lamports / 1e9);
  const frac = String(Math.abs(lamports % 1e9)).padStart(9, "0").replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : String(whole);
}

async function readWallets(): Promise<{ wallets: SolWallet[]; mainSignatures: number | null; rpc: string }> {
  const wallets: SolWallet[] = [];
  for (const row of WALLETS) {
    try {
      const result = await rpc("getBalance", [row.address, { commitment: "confirmed" }]);
      const lamports = lamportsOf(result);
      wallets.push({
        ...row,
        lamports,
        sol: lamports === null ? null : solString(lamports),
        error: lamports === null ? "Balance field missing from the RPC result." : null,
      });
    } catch (err) {
      wallets.push({
        ...row,
        lamports: null,
        sol: null,
        error: err instanceof Error ? err.message : "Balance read failed.",
      });
    }
  }

  let mainSignatures: number | null = null;
  try {
    const sigs = await rpc("getSignaturesForAddress", [WALLETS[0].address, { limit: 1 }]);
    mainSignatures = Array.isArray(sigs) ? sigs.length : null;
  } catch {
    mainSignatures = null;
  }

  return { wallets, mainSignatures, rpc: RPCS[0] };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function moneyLine(value: unknown): MoneyLine | null {
  const row = asRecord(value);
  if (!row || typeof row.value !== "string" || !row.value.trim()) return null;
  return {
    value: row.value,
    currency: typeof row.currency === "string" ? row.currency : "USD",
  };
}

function unwrap(result: CallToolResult): unknown {
  const data = asRecord(result.data);
  if (data && "portfolio_balances" in data) return data;
  if (data && "futures_balance_summary" in data) return data;
  if (data && "portfolios" in data) return data;
  if (data && "data" in data) return data.data;
  return result.data;
}

async function readBroker(): Promise<BrokerBook> {
  const { callTool } = await import("@/lib/app-data/client.server");
  const listed = await callTool("coinbase_portfolios_list", {}, { connectorType: ConnectorType.Coinbase });
  if (!listed.ok) {
    return { status: "unavailable", reason: listed.errorMessage ?? "Coinbase did not answer." };
  }
  const listBody = asRecord(unwrap(listed));
  const portfolios = Array.isArray(listBody?.portfolios) ? listBody.portfolios : [];
  const first = asRecord(portfolios[0]);
  const portfolioId = typeof first?.uuid === "string" ? first.uuid : null;
  const portfolioName = typeof first?.name === "string" ? first.name : "Portfolio";
  if (!portfolioId) {
    return { status: "unavailable", reason: "Coinbase returned no portfolio id." };
  }

  const book = await callTool(
    "coinbase_portfolios_get",
    { portfolio_id: portfolioId, currency: "USD" },
    { connectorType: ConnectorType.Coinbase },
  );
  if (!book.ok) {
    return { status: "unavailable", reason: book.errorMessage ?? "Portfolio breakdown did not load." };
  }
  const body = asRecord(unwrap(book));
  const balances = asRecord(body?.portfolio_balances);
  const spots = Array.isArray(body?.spot_positions) ? body.spot_positions : [];

  const holdings: Holding[] = [];
  let belowOneDollar = 0;
  let unpriced = 0;
  for (const raw of spots) {
    const row = asRecord(raw);
    if (!row || typeof row.asset !== "string") continue;
    const fiatRaw = row.total_balance_fiat;
    const fiat = typeof fiatRaw === "number" ? fiatRaw : typeof fiatRaw === "string" ? Number(fiatRaw) : null;
    if (fiat === null || !Number.isFinite(fiat)) {
      unpriced += 1;
      continue;
    }
    if (fiat < 1) {
      belowOneDollar += 1;
      continue;
    }
    const qty = row.total_balance_crypto;
    holdings.push({
      asset: row.asset,
      accountType: typeof row.account_type === "string" ? row.account_type : "unknown",
      quantity: typeof qty === "number" || typeof qty === "string" ? String(qty) : null,
      fiat,
    });
  }
  holdings.sort((a, b) => b.fiat - a.fiat);

  const futures = await readFutures();

  return {
    status: "ok",
    portfolioName,
    portfolioId,
    total: moneyLine(balances?.total_balance),
    cash: moneyLine(balances?.total_cash_equivalent_balance),
    crypto: moneyLine(balances?.total_crypto_balance),
    equities: moneyLine(balances?.total_equities_balance),
    holdings,
    belowOneDollar,
    unpriced,
    futures,
  };
}

function startOfEtDayIso(date = new Date()): string {
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
  const noonUtc = new Date(`${day}T12:00:00Z`);
  const etHour = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      hourCycle: "h23",
    }).format(noonUtc),
  );
  const offsetHours = etHour - 12;
  return new Date(Date.parse(`${day}T00:00:00Z`) - offsetHours * 3600 * 1000).toISOString();
}

function fillsOf(value: unknown): Fill[] {
  const body = asRecord(value);
  const rows = Array.isArray(body?.fills) ? body.fills : Array.isArray(value) ? value : [];
  const fills: Fill[] = [];
  for (const raw of rows) {
    const row = asRecord(raw);
    if (!row || typeof row.product_id !== "string" || typeof row.side !== "string") continue;
    const price = typeof row.price === "string" ? row.price : null;
    const size = typeof row.size === "string" ? row.size : null;
    if (!price || !size) continue;
    const priceN = Number(price);
    const sizeN = Number(size);
    const notional =
      row.size_in_quote === true || !Number.isFinite(priceN) || !Number.isFinite(sizeN)
        ? null
        : (priceN * sizeN).toFixed(6);
    fills.push({
      productId: row.product_id,
      side: row.side,
      price,
      size,
      commission: typeof row.commission === "string" ? row.commission : "",
      tradeTime: typeof row.trade_time === "string" ? row.trade_time : "",
      notional,
    });
  }
  return fills;
}

async function readFutures(): Promise<FuturesBook> {
  const empty: FuturesBook = { dailyRealized: null, unrealized: null, funding: null };
  const { callTool } = await import("@/lib/app-data/client.server");
  const result = await callTool("coinbase_balance", { limit: 1 }, { connectorType: ConnectorType.Coinbase });
  if (!result.ok) return empty;
  const body = asRecord(unwrap(result));
  const summary = asRecord(body?.futures_balance_summary);
  if (!summary) return empty;
  return {
    dailyRealized: moneyLine(summary.daily_realized_pnl),
    unrealized: moneyLine(summary.unrealized_pnl),
    funding: moneyLine(summary.funding_pnl),
  };
}

async function readRoi(): Promise<RoiBook> {
  const since = startOfEtDayIso();
  const empty = (reason: string): RoiBook => ({
    status: "unavailable",
    reason,
    since,
    fillCount: 0,
    fees: 0,
    closedTrips: 0,
    realizedQuote: null,
    realizedPct: null,
    openBase: null,
    openQuote: null,
    openFees: null,
    mark: null,
    unrealizedQuote: null,
    unrealizedPct: null,
    exitStatus: null,
    exitLimit: null,
    exitStop: null,
    withheld: [],
    pattern: "No Coinbase fills were read, so there is no pattern yet.",
    fills: [],
  });

  const { callTool } = await import("@/lib/app-data/client.server");
  const listed = await callTool(
    "coinbase_orders_fills",
    { start: since, limit: 100 },
    { connectorType: ConnectorType.Coinbase },
  );
  if (!listed.ok) return empty(listed.errorMessage ?? "Coinbase fills did not answer.");

  const body = asRecord(unwrap(listed)) ?? asRecord(listed.data);
  const rows = Array.isArray(body?.fills) ? body.fills : [];
  const fills: RoiFill[] = [];
  const withheld = new Set<string>();
  let fees = 0;
  let buyBase = 0;
  let buyQuote = 0;
  let buyFee = 0;
  let sellBase = 0;
  let sellQuote = 0;
  let closedTrips = 0;
  let realizedQuote = 0;

  for (const raw of rows) {
    const row = asRecord(raw);
    if (!row || typeof row.product_id !== "string" || typeof row.side !== "string") continue;
    const price = Number(row.price);
    const size = Number(row.size);
    const commission = Number(row.commission);
    const fee = Number.isFinite(commission) ? commission : 0;
    fees += fee;
    const quoteSized = row.size_in_quote === true;
    const product = row.product_id;
    const spot = /^[A-Z0-9]+-[A-Z0-9]+$/.test(product);
    let base: number | null = null;
    let quote: number | null = null;
    if (Number.isFinite(price) && price > 0 && Number.isFinite(size) && size > 0) {
      if (quoteSized) {
        quote = size;
        base = size / price;
      } else {
        base = size;
        quote = size * price;
      }
    }
    const paired = spot && base != null && quote != null;
    if (!paired) withheld.add(product);
    fills.push({
      productId: product,
      side: row.side,
      price: typeof row.price === "string" ? row.price : "",
      base,
      quote,
      commission: fee,
      tradeTime: typeof row.trade_time === "string" ? row.trade_time : "",
      paired,
    });
    if (!paired || base == null || quote == null) continue;
    if (row.side === "BUY") {
      buyBase += base;
      buyQuote += quote;
      buyFee += fee;
    } else if (row.side === "SELL") {
      sellBase += base;
      sellQuote += quote;
      closedTrips += 1;
      realizedQuote += quote - fee;
    }
  }

  let openBase: number | null = null;
  let openQuote: number | null = null;
  let openFees: number | null = null;
  if (buyBase > 0) {
    const closable = Math.min(sellBase, buyBase);
    const costOfClosed = closable > 0 ? ((buyQuote + buyFee) * closable) / buyBase : 0;
    if (closable > 0) realizedQuote -= costOfClosed;
    const remain = buyBase - closable;
    if (remain > 1e-12) {
      openBase = remain;
      const remainShare = remain / buyBase;
      openQuote = buyQuote * remainShare;
      openFees = buyFee * remainShare;
    }
  }

  let mark: number | null = null;
  if (openBase != null) {
    const ticker = await callTool(
      "coinbase_products_ticker",
      { product_id: "BTC-USDC", product_type: "SPOT", limit: 1 },
      { connectorType: ConnectorType.Coinbase },
    );
    if (ticker.ok) {
      const tick = asRecord(unwrap(ticker)) ?? asRecord(ticker.data);
      const bid = Number(tick?.best_bid);
      if (Number.isFinite(bid) && bid > 0) mark = bid;
    }
  }

  const cost = openQuote != null && openFees != null ? openQuote + openFees : null;
  const unrealizedQuote = mark != null && openBase != null && cost != null ? mark * openBase - cost : null;
  const unrealizedPct = unrealizedQuote != null && cost ? (unrealizedQuote / cost) * 100 : null;
  const realizedPct = closedTrips > 0 && buyQuote + buyFee > 0 ? (realizedQuote / (buyQuote + buyFee)) * 100 : null;

  let exitStatus: string | null = null;
  let exitLimit: string | null = null;
  let exitStop: string | null = null;
  const orders = await callTool(
    "coinbase_orders_list",
    { product_ids: "BTC-USDC", product_type: "SPOT", status: "OPEN", limit: 5 },
    { connectorType: ConnectorType.Coinbase },
  );
  if (orders.ok) {
    const orderBody = asRecord(unwrap(orders)) ?? asRecord(orders.data);
    const list = Array.isArray(orderBody?.orders) ? orderBody.orders : [];
    const first = asRecord(list[0]);
    if (first) {
      exitStatus = typeof first.status === "string" ? first.status : "OPEN";
      const config = asRecord(first.order_configuration);
      const bracket = asRecord(config?.trigger_bracket_gtc);
      exitLimit = typeof bracket?.limit_price === "string" ? bracket.limit_price : null;
      exitStop = typeof bracket?.stop_trigger_price === "string" ? bracket.stop_trigger_price : null;
    }
  }

  const withheldList = [...withheld];
  const priceUp = mark != null && openQuote != null && openBase ? mark > openQuote / openBase : false;
  const pattern =
    fills.length === 0
      ? "No fills since midnight ET. Nothing to adapt to yet."
      : closedTrips === 0
        ? `Today has ${fills.length} fills and no closed round trip, so realized ROI is not available. ${
            priceUp
              ? "The open BTC price is above the entry, and the fee is still larger than that move."
              : "The open BTC clip has not cleared its fee."
          }${withheldList.length ? " Other contracts are not paired, so their ROI is withheld." : ""}`
        : `${closedTrips} sell fill${closedTrips === 1 ? "" : "s"} closed against buys. Realized is the remainder after fees.`;

  return {
    status: "ok",
    since,
    fillCount: fills.length,
    fees,
    closedTrips,
    realizedQuote: closedTrips > 0 ? realizedQuote : null,
    realizedPct: closedTrips > 0 ? realizedPct : null,
    openBase,
    openQuote,
    openFees,
    mark,
    unrealizedQuote,
    unrealizedPct,
    exitStatus,
    exitLimit,
    exitStop,
    withheld: withheldList,
    pattern,
    fills,
  };
}

export async function readBooks(): Promise<Books> {
  const [broker, roi] = await Promise.all([
    readBroker().catch((err: unknown) => ({
      status: "unavailable" as const,
      reason: err instanceof Error ? err.message : "Broker read failed.",
    })),
    readRoi().catch((err: unknown) => ({
      status: "unavailable" as const,
      reason: err instanceof Error ? err.message : "ROI read failed.",
      since: "",
      fillCount: 0,
      fees: 0,
      closedTrips: 0,
      realizedQuote: null,
      realizedPct: null,
      openBase: null,
      openQuote: null,
      openFees: null,
      mark: null,
      unrealizedQuote: null,
      unrealizedPct: null,
      exitStatus: null,
      exitLimit: null,
      exitStop: null,
      withheld: [],
      pattern: "The ROI read failed, so there is no pattern yet.",
      fills: [],
    })),
  ]);

  return {
    readAt: new Date().toISOString(),
    broker,
    roi,
  };
}
