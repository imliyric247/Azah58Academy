import { useEffect, useMemo, useState, type ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { LINES, PROGRAMS, programName, type ProgramId } from "@/data/academy";
import { money, pct, prettyDate, signedMoney } from "@/data/format";
import {
  AS_OF,
  DATA_START,
  PRESETS,
  buildView,
  rangeFor,
  type ChartPoint,
  type PresetId,
  type ProgramFilter,
} from "@/data/ledger";

const chipIdle = "inline-flex h-11 items-center rounded-full border border-line bg-surface px-3 text-sm text-fg hover:bg-raised";
const chipOn = "inline-flex h-11 items-center rounded-full border border-brass bg-brass px-3 text-sm font-medium text-brass-ink";

type ChartsProps = {
  points: ChartPoint[];
  program: ProgramFilter;
  summary: string;
};

export function RevenueDesk({
  program,
  onProgram,
}: {
  program: ProgramFilter;
  onProgram: (next: ProgramFilter) => void;
}) {
  const initial = rangeFor("90d");
  const [preset, setPreset] = useState<PresetId | "custom">("90d");
  const [from, setFrom] = useState(initial.from);
  const [to, setTo] = useState(initial.to);
  const [hover, setHover] = useState<string | null>(null);
  const [charts, setCharts] = useState<ComponentType<ChartsProps> | null>(null);

  useEffect(() => {
    let live = true;
    void import("@/components/charts").then((mod) => {
      if (live) setCharts(() => mod.TrendCharts);
    });
    return () => {
      live = false;
    };
  }, []);

  const view = useMemo(() => buildView(from, to, program), [from, to, program]);
  const hovered = view.lines.find((line) => line.line.id === hover) ?? null;
  const flipped = from > to;
  const churnDelta =
    view.churn != null && view.prevChurn != null ? view.churn - view.prevChurn : null;

  function applyPreset(next: PresetId) {
    const range = rangeFor(next);
    setPreset(next);
    setFrom(range.from);
    setTo(range.to);
  }

  const summary = `Revenue ${money(view.revenue)} from ${prettyDate(view.from)} to ${prettyDate(view.to)}.`;
  const Charts = charts;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm text-brass">Revenue desk</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Books for each program</h1>
          <p className="mt-3 text-muted">
            Pick a track and a window. The cards, both trends, and the breakdown follow. Sample
            ledger, so it still runs with the network off.
          </p>
        </div>
        <p className="text-sm text-muted">
          As of {prettyDate(AS_OF)}
          <span className="mt-1 block">
            <Link to="/programs" className="text-fg underline decoration-line underline-offset-4">
              Back to the three tracks
            </Link>
          </span>
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Program">
          <button type="button" className={program === "all" ? chipOn : chipIdle} aria-pressed={program === "all"} onClick={() => onProgram("all")}>
            All programs
          </button>
          {PROGRAMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={program === item.id ? chipOn : chipIdle}
              aria-pressed={program === item.id}
              onClick={() => onProgram(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Date range">
            {PRESETS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={preset === item.id ? chipOn : chipIdle}
                aria-pressed={preset === item.id}
                onClick={() => applyPreset(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="flex h-11 max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm">
            <span className="text-muted">From</span>
            <input
              type="date"
              value={from}
              min={DATA_START}
              max={AS_OF}
              onChange={(event) => {
                setPreset("custom");
                setFrom(event.target.value || DATA_START);
              }}
              className="max-w-full bg-transparent text-fg"
            />
          </label>
          <label className="flex h-11 max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm">
            <span className="text-muted">To</span>
            <input
              type="date"
              value={to}
              min={DATA_START}
              max={AS_OF}
              onChange={(event) => {
                setPreset("custom");
                setTo(event.target.value || AS_OF);
              }}
              className="max-w-full bg-transparent text-fg"
            />
          </label>
        </div>
        <p className="text-sm text-muted">
          {prettyDate(view.from)} – {prettyDate(view.to)} · {view.days} days
          {flipped ? " · that range was backward, so it is shown flipped" : ""}
          {preset === "custom" ? " · custom" : ""}
        </p>
      </div>

      <section className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Key figures">
        <Kpi
          label="Revenue"
          value={money(view.revenue)}
          note={`${signedMoney(view.revenue - view.prevRevenue)} versus the prior ${view.days} days`}
        />
        <Kpi
          label="Growth"
          value={pct(view.growth, true)}
          tone={toneOf(view.growth, false)}
          note={view.growth == null ? "No prior window to compare" : `Prior window ${money(view.prevRevenue)}`}
        />
        <Kpi
          label="Churn"
          value={pct(view.churn)}
          tone={toneOf(churnDelta, true)}
          note={`${churnDelta == null ? "" : `${churnDelta > 0 ? "+" : ""}${(churnDelta * 100).toFixed(1)} pts vs prior · `}${view.churned} left this window`}
        />
      </section>

      <div className="mt-3">
        {Charts ? (
          <Charts points={view.points} program={program} summary={summary} />
        ) : (
          <div className="grid gap-3 lg:grid-cols-5" aria-hidden="true">
            <div className="flex h-80 items-end rounded-card border border-line bg-surface p-5 text-sm text-muted lg:col-span-3">
              Preparing the revenue trend
            </div>
            <div className="grid gap-3 lg:col-span-2">
              <div className="h-40 rounded-card border border-line bg-surface" />
              <div className="h-40 rounded-card border border-line bg-surface" />
            </div>
          </div>
        )}
      </div>

      <section className="mt-3 overflow-hidden rounded-card border border-line bg-surface">
        <div className="flex items-baseline justify-between gap-3 px-4 py-4 sm:px-5">
          <h2 className="text-xl">Breakdown</h2>
          <p className="text-sm text-muted">
            {program === "all" ? "Every offering" : programName(program)} · hover a row
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-max border-t border-line text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="px-4 py-3 font-medium sm:px-5">Offering</th>
                <th className="px-3 py-3 font-medium">Program</th>
                <th className="px-3 py-3 font-medium">New</th>
                <th className="px-3 py-3 font-medium">Active</th>
                <th className="px-3 py-3 font-medium">Revenue</th>
                <th className="px-3 py-3 font-medium">Share</th>
                <th className="px-3 py-3 font-medium">Growth</th>
                <th className="px-4 py-3 font-medium sm:px-5">Churn</th>
              </tr>
            </thead>
            <tbody>
              {view.lines.map((row) => {
                const active = hover === row.line.id;
                return (
                  <tr
                    key={row.line.id}
                    tabIndex={0}
                    onMouseEnter={() => setHover(row.line.id)}
                    onMouseLeave={() => setHover((current) => (current === row.line.id ? null : current))}
                    onFocus={() => setHover(row.line.id)}
                    onClick={() => setHover(row.line.id)}
                    className={
                      "cursor-pointer border-t border-line outline-none " +
                      (active ? "bg-raised" : "hover:bg-raised")
                    }
                  >
                    <td className="px-4 py-3 sm:px-5">{row.line.name}</td>
                    <td className="px-3 py-3 text-muted">{programName(row.line.programId)}</td>
                    <td className="px-3 py-3 tabular-nums">{row.added}</td>
                    <td className="px-3 py-3 tabular-nums">{row.activeEnd}</td>
                    <td className="px-3 py-3 tabular-nums">{money(row.revenue)}</td>
                    <td className="px-3 py-3">
                      <span className="tabular-nums">{pct(row.share)}</span>
                      <span className="mt-1 block h-1 w-16 rounded-full bg-line">
                        <span
                          className="block h-1 rounded-full bg-brass"
                          style={{ width: `${Math.max(2, Math.round(row.share * 100))}%` }}
                        />
                      </span>
                    </td>
                    <td className={"px-3 py-3 tabular-nums " + toneOf(row.growth, false)}>{pct(row.growth, true)}</td>
                    <td className="px-4 py-3 tabular-nums sm:px-5">{pct(row.churn)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="min-h-20 border-t border-line bg-bg px-4 py-3 text-sm sm:px-5" aria-live="polite">
          {hovered ? <RowTip row={hovered} days={view.days} /> : <IdleTip program={program} />}
        </div>
      </section>

      <p className="mt-4 max-w-3xl text-sm text-muted">
        Illustrative price book, not a tuition schedule and not the beta count. The beta is fifty-plus
        learners. These volumes are a full house so the desk can be used offline. A year is listed at
        $4,800, which puts the ten lifetime locks — 75% off, price locked — at $1,200. New seats step up
        after Nov 1, 2026, when the school moves onto its own site.
      </p>
    </div>
  );
}

function Kpi({
  label,
  value,
  note,
  tone = "text-fg",
}: {
  label: string;
  value: string;
  note: string;
  tone?: string;
}) {
  return (
    <article className="rounded-card border border-line bg-surface p-5">
      <h2 className="text-sm font-sans font-medium tracking-normal text-muted">{label}</h2>
      <p className={"mt-3 font-display text-4xl tabular-nums " + tone}>{value}</p>
      <p className="mt-2 text-sm text-muted">{note}</p>
    </article>
  );
}

function toneOf(rate: number | null, invert: boolean): string {
  if (rate == null || Math.abs(rate) < 0.0005) return "text-fg";
  const good = invert ? rate < 0 : rate > 0;
  return good ? "text-sea" : "text-clay";
}

function RowTip({
  row,
  days,
}: {
  row: ReturnType<typeof buildView>["lines"][number];
  days: number;
}) {
  const delta = row.revenue - row.prevRevenue;
  return (
    <p>
      <span className="text-fg">{row.line.name}</span>
      <span className="text-muted"> · {row.line.blurb} </span>
      <span className="tabular-nums text-fg">
        {signedMoney(delta)} vs the prior {days} days ({money(row.prevRevenue)}). {row.churned} left
        the book, out of {row.activeStart} open plus {row.added} new.
      </span>
    </p>
  );
}

function IdleTip({ program }: { program: ProgramFilter }) {
  const count = program === "all" ? LINES.length : LINES.filter((line) => line.programId === (program as ProgramId)).length;
  return (
    <p className="text-muted">
      Hover or focus a row for the prior window and what that line sells. {count} offerings in this view.
    </p>
  );
}
