import { useEffect, useState } from "react";
import { loadBooks } from "@/lib/board/load";
import { PILLARS } from "@/lib/board/pillars";
import type { Books, MoneyLine, RoiBook } from "@/lib/board/types";

function money(line: MoneyLine | null): string {
  if (!line) return "Not reported";
  const n = Number(line.value);
  if (!Number.isFinite(n)) return `${line.value} ${line.currency}`;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: line.currency === "USD" ? "USD" : "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

function exact(line: MoneyLine | null): string {
  if (!line) return "Field absent. Not treated as zero.";
  return `Source string ${line.value} ${line.currency}`;
}

function accountLabel(type: string): string {
  if (type === "ACCOUNT_TYPE_WALLET") return "Wallet";
  if (type === "ACCOUNT_TYPE_FIAT") return "Cash";
  if (type === "ACCOUNT_TYPE_STAKED_FUNDS") return "Staked";
  if (type === "ACCOUNT_TYPE_PREDICTION_MARKETS_CFM") return "Prediction";
  if (type === "ACCOUNT_TYPE_DERIVATIVES_CASH") return "Futures cash";
  return type.replace("ACCOUNT_TYPE_", "").toLowerCase();
}

function CompoundClip() {
  const spent = 20;
  const size = 0.00033258;
  const winGross = size * 60786.34;
  const lossGross = size * 58998.51;
  const entryFee = 0.178379299629;
  const [rounds, setRounds] = useState(8);
  const [feeAgain, setFeeAgain] = useState(true);
  const exitFee = feeAgain ? entryFee : 0;
  const winNet = winGross - exitFee - spent;
  const lossNet = lossGross - exitFee - spent;
  const rate = winNet / spent;
  const lossRate = lossNet / spent;
  let fixed = spent;
  let full = spent;
  let half = spent;
  for (let i = 0; i < rounds; i += 1) {
    fixed += spent * rate;
    full *= 1 + rate;
    half += (half * rate) / 2;
  }
  const repair = winNet > 0 ? Math.abs(lossNet / winNet) : null;
  const rows = [
    ["Fixed 20", fixed, fixed + lossNet],
    ["Half the remainder", half, half * (1 + lossRate)],
    ["Full compound", full, full * (1 + lossRate)],
  ];

  return (
    <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
      <p className="text-xs tracking-wide text-muted">Compound mechanics</p>
      <h2 className="mt-2 text-2xl">Only the remainder compounds</h2>
      <p className="mt-2 text-sm text-muted">
        Arithmetic on the open clip. Not a forecast. The market does not have to repeat it.
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-muted">Spent</dt>
          <dd className="tabular-nums">20.00 USDC, fee already in</dd>
        </div>
        <div>
          <dt className="text-muted">If the 60,786.34 sell fills</dt>
          <dd className="tabular-nums">
            {winNet >= 0 ? "+" : ""}
            {winNet.toFixed(3)} USDC
          </dd>
        </div>
        <div>
          <dt className="text-muted">If the 58,998.51 stop fills</dt>
          <dd className="tabular-nums">{lossNet.toFixed(3)} USDC</dd>
        </div>
        <div>
          <dt className="text-muted">Wins to repair one stop</dt>
          <dd className="tabular-nums">{repair === null ? "Win is not positive" : repair.toFixed(1)}</dd>
        </div>
      </dl>
      <label className="mt-4 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={feeAgain}
          onChange={(event) => setFeeAgain(event.target.checked)}
        />
        Assume the exit fee matches the entry fee of 0.178 USDC
      </label>
      <label className="mt-3 block text-sm">
        If that same win is put back in, {rounds} times
        <input
          className="mt-2 block w-full"
          type="range"
          min={1}
          max={20}
          value={rounds}
          onChange={(event) => setRounds(Number(event.target.value))}
        />
      </label>
      <p className="mt-3 text-sm">Same win, {rounds} times, then one stop. Dollars, not a forecast.</p>
      <table className="mt-2 w-full text-left text-sm">
        <thead className="text-muted">
          <tr>
            <th className="py-1 pr-3 font-medium">Strategy</th>
            <th className="py-1 pr-3 text-right font-medium">After the wins</th>
            <th className="py-1 text-right font-medium">Then one stop</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, afterWins, afterStop]) => (
            <tr key={String(name)} className="border-t border-line">
              <td className="py-1.5 pr-3">{name}</td>
              <td className="py-1.5 pr-3 text-right tabular-nums">{Number(afterWins).toFixed(2)}</td>
              <td className="py-1.5 text-right tabular-nums">{Number(afterStop).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-muted">
        If the exit fee matches the entry, one stop takes about 14.7 of those wins to repair. If the
        exit is free, one stop takes about 1.7 wins. The fee is what decides whether putting the
        remainder back in builds the stake or pays the house. That 20 USDC clip is closed. A return
        measured in cents is not a reason to risk the stake again.
      </p>
    </section>
  );
}

function usdc(value: number | null, digits = 2): string {
  if (value == null || !Number.isFinite(value)) return "Not realized";
  return `${value >= 0 ? "+" : ""}${value.toFixed(digits)} USDC`;
}

function RoiTracker({ roi }: { roi: RoiBook | undefined }) {
  if (!roi) return null;
  if (roi.status !== "ok") {
    return (
      <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
        <p className="text-xs tracking-wide text-muted">ROI tracker</p>
        <h2 className="mt-2 text-2xl">Not on AirBase yet</h2>
        <p className="mt-2 text-sm text-muted">{roi.reason ?? "Coinbase did not return fills."}</p>
      </section>
    );
  }
  return (
    <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
      <p className="text-xs tracking-wide text-muted">ROI tracker · trading P&L</p>
      <h2 className="mt-2 text-2xl">A trend is not scored by the day</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-muted">Realized P&L ROI</dt>
          <dd className="tabular-nums">
            {roi.realizedPct == null ? "No closed round trip" : `${roi.realizedPct.toFixed(2)}%`}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Realized remainder</dt>
          <dd className="tabular-nums">{usdc(roi.realizedQuote)}</dd>
        </div>
        <div>
          <dt className="text-muted">Unrealized P&L ROI</dt>
          <dd className="tabular-nums">
            {roi.unrealizedPct == null ? "No open mark" : `${roi.unrealizedPct.toFixed(2)}%`}
          </dd>
        </div>
        <div>
          <dt className="text-muted">Fees on the fills</dt>
          <dd className="tabular-nums">{roi.fees.toFixed(3)} USDC</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm text-muted">{roi.pattern}</p>
      <p className="mt-2 text-xs text-muted">
        ROI is the trading P&L divided by what was spent, after fees. It is not the move in the coin price.
      </p>
    </section>
  );
}

export function BoardStrip() {
  const [books, setBooks] = useState<Books | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reading, setReading] = useState(true);

  async function read() {
    setReading(true);
    setError(null);
    try {
      setBooks(await loadBooks());
    } catch (err) {
      setBooks(null);
      setError(err instanceof Error ? err.message : "The books did not load.");
    } finally {
      setReading(false);
    }
  }

  useEffect(() => {
    void read();
  }, []);

  const broker = books?.broker;
  const futures = broker?.status === "ok" ? broker.futures : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="text-sm text-brass">Ahza Academy · AirBase of trust</p>
      <h1 className="mt-2 max-w-3xl text-4xl sm:text-5xl">AirBase of trust</h1>
      <p className="mt-4 max-w-2xl text-muted">
        The numbers come from the connected Coinbase account, and only from there. Nothing is
        invented. The 2.5% is not a profit. It is the standard for the work: show up, and be a
        better system than yesterday.
      </p>
      <section className="mt-6 max-w-2xl rounded-card border border-line bg-surface p-5">
        <p className="text-xs tracking-wide text-muted">The aim · not a forecast</p>
        <h2 className="mt-2 text-2xl">$10,000 to work toward</h2>
        <p className="mt-2 text-sm text-muted">
          The help needs a number. This is that number. It is not money already held, and the open
          clip is not a promise to reach it.
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted">On the book</dt>
            <dd className="tabular-nums">
              {books?.broker?.status === "ok" && books.broker.total
                ? money(books.broker.total)
                : "Not read yet"}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Still to go</dt>
            <dd className="tabular-nums">
              {books?.broker?.status === "ok" && books.broker.total
                ? `$${(10000 - Number(books.broker.total.value)).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}`
                : "Waits on the book"}
            </dd>
          </div>
        </dl>
      </section>
      <ol className="mt-4 max-w-2xl list-decimal space-y-1 pl-5 text-sm text-muted">
        {PILLARS.map((pillar) => (
          <li key={pillar}>{pillar}</li>
        ))}
      </ol>
      <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
        <p className="text-xs tracking-wide text-muted">Scripture · not a trade signal</p>
        <h2 className="mt-2 text-2xl">Biblical wealth views</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <span className="text-fg">Honest scales.</span>{" "}
            <span className="text-muted">
              A false balance is an abomination to the Lord. Proverbs 11:1. A missing number stays missing.
            </span>
          </li>
          <li>
            <span className="text-fg">Little by little.</span>{" "}
            <span className="text-muted">
              Wealth gained hastily will dwindle, but whoever gathers little by little will increase it. Proverbs 13:11.
            </span>
          </li>
          <li>
            <span className="text-fg">Do not hasten.</span>{" "}
            <span className="text-muted">
              Whoever hastens to be rich will not go unpunished. Proverbs 28:20. Pressure is not a reason to size up.
            </span>
          </li>
          <li>
            <span className="text-fg">Contentment is the gain.</span>{" "}
            <span className="text-muted">
              Godliness with contentment is great gain. The love of money is a root of all kinds of evils. 1 Timothy 6:6–10.
            </span>
          </li>
          <li>
            <span className="text-fg">The household is the duty.</span>{" "}
            <span className="text-muted">
              Providing for your own is faithfulness. 1 Timothy 5:8. Daily bread is the prayer. Matthew 6:11.
            </span>
          </li>
          <li>
            <span className="text-fg">Neither poverty nor riches.</span>{" "}
            <span className="text-muted">
              Give me neither poverty nor riches. Feed me with the food that is needful for me. Proverbs 30:8.
            </span>
          </li>
          <li>
            <span className="text-fg">Wealth can be a gift.</span>{" "}
            <span className="text-muted">
              The blessing of the Lord makes rich, and he adds no sorrow with it. Proverbs 10:22. The power to get wealth is his. Deuteronomy 8:18.
            </span>
          </li>
          <li>
            <span className="text-fg">Wealth can be a snare.</span>{" "}
            <span className="text-muted">
              It is hard for a rich person to enter the kingdom. Matthew 19:23. You cannot serve God and money. Matthew 6:24.
            </span>
          </li>
          <li>
            <span className="text-fg">Gold and silver are his.</span>{" "}
            <span className="text-muted">
              The silver is mine, and the gold is mine, declares the Lord of hosts. Haggai 2:8. Wisdom is still chosen over both. Proverbs 16:16.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-xs text-muted">
          None of these tell the open clip to buy or sell. They are wisdom. The market is not the provider.
        </p>
      </section>
      <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
        <p className="text-xs tracking-wide text-muted">Hebrew · not a trade signal</p>
        <h2 className="mt-2 text-2xl">Stewardship words</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <span className="text-fg">Avad and shamar.</span>{" "}
            <span className="text-muted">
              Work it and keep it. Genesis 2:15. The first task is service and care, not title.
            </span>
          </li>
          <li>
            <span className="text-fg">Ger vetoshav.</span>{" "}
            <span className="text-muted">
              You are strangers and sojourners with me. Leviticus 25:23. The land is not sold forever, because it is his.
            </span>
          </li>
          <li>
            <span className="text-fg">Paqad.</span>{" "}
            <span className="text-muted">
              Joseph was set over the house. Genesis 39:4. A steward holds what belongs to someone else.
            </span>
          </li>
          <li>
            <span className="text-fg">Emunah.</span>{" "}
            <span className="text-muted">
              Firmness. Steadiness over time. The faithful person in Proverbs 28:20 is an ish emunot.
            </span>
          </li>
          <li>
            <span className="text-fg">Cheleq and lechem chuqi.</span>{" "}
            <span className="text-muted">
              A portion, and the bread that is needful. Proverbs 30:8. Not every gain is your share.
            </span>
          </li>
          <li>
            <span className="text-fg">Lechem, beside the word.</span>{" "}
            <span className="text-muted">
              A person does not live by bread alone, but by every word from the mouth of the Lord. Deuteronomy 8:3. Bread is the livelihood. The word is not a paycheck, and the paycheck is not a substitute for the word.
            </span>
          </li>
          <li>
            <span className="text-fg">The famine in Amos.</span>{" "}
            <span className="text-muted">
              Not a famine of bread, or a thirst for water, but of hearing the words of the Lord. Amos 8:11. They seek the word and do not find it. The grain can still be for sale.
            </span>
          </li>
          <li>
            <span className="text-fg">Shemitah and yovel.</span>{" "}
            <span className="text-muted">
              Release, then jubilee. Deuteronomy 15 and Leviticus 25. What you hold can be let go. Concentration is not the goal.
            </span>
          </li>
        </ul>
      </section>
      <section className="mt-8 max-w-2xl rounded-card border border-line bg-surface p-5">
        <p className="text-xs tracking-wide text-muted">Scripture · not a forecast</p>
        <h2 className="mt-2 text-2xl">Spiritual resilience</h2>
        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <span className="text-fg">Did not charge God with wrong.</span>{" "}
            <span className="text-muted">
              In all this Job did not sin or charge God with wrong. Job 1:22. His wife said curse God. He would not. Job 2:9–10.
            </span>
          </li>
          <li>
            <span className="text-fg">Qavah. The wait that stretches.</span>{" "}
            <span className="text-muted">
              Those who wait on the Lord renew their strength. They walk and do not faint. Isaiah 40:31. Not always the eagle. Sometimes just not fainting.
            </span>
          </li>
          <li>
            <span className="text-fg">Having done all, stand.</span>{" "}
            <span className="text-muted">
              Pressed, but not crushed. Perplexed, but not driven to despair. Struck down, but not destroyed. 2 Corinthians 4:8–9. After you have done all, stand. Ephesians 6:13.
            </span>
          </li>
          <li>
            <span className="text-fg">The field can fail and the mouth still bless.</span>{" "}
            <span className="text-muted">
              Though the fig tree does not blossom and the fields yield no food, yet I will rejoice in the Lord. Habakkuk 3:17–18.
            </span>
          </li>
        </ul>
        <p className="mt-4 text-xs text-muted">
          Resilience is not the $10,000 arriving. The book is still the book. The standing is the standing.
        </p>
      </section>
      <CompoundClip />
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void read()}
          disabled={reading}
          className="inline-flex h-11 items-center rounded-md bg-brass px-4 text-sm font-medium text-brass-ink disabled:opacity-60"
        >
          {reading ? "Reading sources…" : "Read the books again"}
        </button>
        <p className="text-sm text-muted">
          {books ? `Read ${books.readAt}` : error ? "Last read failed." : "Waiting on the first read."}
        </p>
      </div>
      {error ? (
        <p className="mt-4 rounded-md border border-clay/50 bg-raised px-4 py-3 text-sm text-clay" role="alert">
          {error}
        </p>
      ) : null}
      <RoiTracker roi={books?.roi} />

      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        <section className="flex w-[min(86vw,22rem)] shrink-0 snap-start flex-col rounded-card border border-line bg-surface p-5">
          <p className="text-xs tracking-wide text-muted">01 · P&L</p>
          <h2 className="mt-2 text-2xl">Broker-reported profit</h2>
          <p className="mt-2 text-sm text-muted">
            The futures lines Coinbase reported on the default portfolio. Printed as received.
          </p>
          {broker?.status === "ok" && futures ? (
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-sm text-muted">Daily realized</dt>
                <dd className="font-display text-4xl tabular-nums">{money(futures.dailyRealized)}</dd>
                <dd className="text-xs text-muted">{exact(futures.dailyRealized)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Unrealized</dt>
                <dd className="font-display text-3xl tabular-nums">{money(futures.unrealized)}</dd>
                <dd className="text-xs text-muted">{exact(futures.unrealized)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Funding</dt>
                <dd className="font-display text-3xl tabular-nums">{money(futures.funding)}</dd>
                <dd className="text-xs text-muted">{exact(futures.funding)}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-5 text-sm text-clay">
              {broker?.status === "unavailable"
                ? broker.reason
                : "P&L is blank until Coinbase answers. Nothing is filled in."}
            </p>
          )}
        </section>

        <section className="flex w-[min(86vw,24rem)] shrink-0 snap-start flex-col rounded-card border border-line bg-surface p-5">
          <p className="text-xs tracking-wide text-muted">02 · Treasury</p>
          <h2 className="mt-2 text-2xl">What Coinbase reported</h2>
          {broker?.status === "ok" ? (
            <>
              <p className="mt-2 text-sm text-muted">
                {broker.portfolioName}. Holdings at or above $1. Sub-dollar names are counted, not listed.
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted">Total</dt>
                  <dd className="font-display text-2xl tabular-nums">{money(broker.total)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Cash equivalent</dt>
                  <dd className="font-display text-2xl tabular-nums">{money(broker.cash)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Crypto</dt>
                  <dd className="tabular-nums">{money(broker.crypto)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Equities</dt>
                  <dd className="tabular-nums">{money(broker.equities)}</dd>
                </div>
              </dl>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="text-muted">
                    <tr>
                      <th className="py-1 pr-3 font-medium">Asset</th>
                      <th className="py-1 pr-3 font-medium">Where</th>
                      <th className="py-1 text-right font-medium">USD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {broker.holdings.map((row) => (
                      <tr key={`${row.asset}-${row.accountType}`} className="border-t border-line">
                        <td className="py-1.5 pr-3">{row.asset}</td>
                        <td className="py-1.5 pr-3 text-muted">{accountLabel(row.accountType)}</td>
                        <td className="py-1.5 text-right tabular-nums">
                          {row.fiat.toLocaleString("en-US", { style: "currency", currency: "USD" })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-muted">
                {broker.belowOneDollar} positions under $1 are not itemized.
                {broker.unpriced ? ` ${broker.unpriced} had no fiat value and were not counted as zero.` : ""}
              </p>
            </>
          ) : (
            <p className="mt-4 text-sm text-clay">
              {broker?.status === "unavailable" ? broker.reason : "Treasury waits on the same Coinbase read."}
            </p>
          )}
        </section>

        <section className="flex w-[min(86vw,24rem)] shrink-0 snap-start flex-col rounded-card border border-line bg-surface p-5">
          <p className="text-xs tracking-wide text-muted">03 · Open flip</p>
          <h2 className="mt-2 text-2xl">BTC-USDC</h2>
          <p className="mt-2 text-sm text-muted">
            0.00050017 BTC. Spent 30.00 USDC. Pattern trend, not a day trade. The target is 25% ROI on the trading P&L. The sell is only the exit that produces that P&L. The stop is 53,494.80.
          </p>
          <p className="mt-4 text-xs text-muted">Order 134d47bb-bb7a-4af5-891b-36d2f1de61f1 is open.</p>
        </section>

        <section className="flex w-[min(86vw,22rem)] shrink-0 snap-start flex-col rounded-card border border-line bg-surface p-5">
          <p className="text-xs tracking-wide text-muted">04 · Not on the strip</p>
          <h2 className="mt-2 text-2xl">What we refuse to print</h2>
          <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-muted">
            <li>The old academy revenue desk. Those figures were a model.</li>
            <li>
              sample-current-window.json in temporal-snapshots. The file is a fixture, including its
              realized P&L.
            </li>
            <li>
              The Trade Blade history CSV. It lived on a private Railway volume retired December 1,
              2026, and it is not in the repository.
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted">
            The source is the connected Coinbase account. A missing line stays missing.
          </p>
        </section>
      </div>
    </div>
  );
}
