export type SolWallet = {
  id: string;
  label: string;
  address: string;
  lamports: number | null;
  sol: string | null;
  error: string | null;
};

export type MoneyLine = {
  value: string;
  currency: string;
};

export type Holding = {
  asset: string;
  accountType: string;
  quantity: string | null;
  fiat: number;
};

export type Fill = {
  productId: string;
  side: string;
  price: string;
  size: string;
  commission: string;
  tradeTime: string;
  notional: string | null;
};
export type FuturesBook = {
  dailyRealized: MoneyLine | null;
  unrealized: MoneyLine | null;
  funding: MoneyLine | null;
};

export type BrokerBook =
  | {
      status: "ok";
      portfolioName: string;
      portfolioId: string;
      total: MoneyLine | null;
      cash: MoneyLine | null;
      crypto: MoneyLine | null;
      equities: MoneyLine | null;
      holdings: Holding[];
      belowOneDollar: number;
      unpriced: number;
      futures: FuturesBook;
    }
  | { status: "unavailable"; reason: string };

export type RoiFill = {
  productId: string;
  side: string;
  price: string;
  base: number | null;
  quote: number | null;
  commission: number;
  tradeTime: string;
  paired: boolean;
};

export type RoiBook = {
  status: "ok" | "unavailable";
  reason?: string;
  since: string;
  fillCount: number;
  fees: number;
  closedTrips: number;
  realizedQuote: number | null;
  realizedPct: number | null;
  openBase: number | null;
  openQuote: number | null;
  openFees: number | null;
  mark: number | null;
  unrealizedQuote: number | null;
  unrealizedPct: number | null;
  exitStatus: string | null;
  exitLimit: string | null;
  exitStop: string | null;
  withheld: string[];
  pattern: string;
  fills: RoiFill[];
};

export type Books = {
  readAt: string;
  broker: BrokerBook;
  roi: RoiBook;
};
