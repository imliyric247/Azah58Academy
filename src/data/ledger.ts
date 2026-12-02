import { LINES, type LineDef, type ProgramId } from "@/data/academy";
import { longMonth, monthName, prettyDate } from "@/data/format";

export const AS_OF = "2026-12-02";
export const DATA_START = "2025-01-06";

export type ProgramFilter = "all" | ProgramId;

export type DayRow = {
  date: string;
  lineId: string;
  revenue: number;
  added: number;
  churned: number;
  activeStart: number;
  activeEnd: number;
};

export type ChartPoint = {
  key: string;
  label: string;
  title: string;
  foundations: number;
  fieldGames: number;
  tva: number;
  revenue: number;
  growth: number | null;
  churn: number | null;
};

export type LineBreakdown = {
  line: LineDef;
  added: number;
  activeEnd: number;
  activeStart: number;
  churned: number;
  revenue: number;
  prevRevenue: number;
  share: number;
  growth: number | null;
  churn: number | null;
};

export type DeskView = {
  from: string;
  to: string;
  days: number;
  revenue: number;
  prevRevenue: number;
  growth: number | null;
  churn: number | null;
  prevChurn: number | null;
  added: number;
  activeEnd: number;
  churned: number;
  lines: LineBreakdown[];
  points: ChartPoint[];
};

export const PRESETS = [
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "90d", label: "90D" },
  { id: "ytd", label: "YTD" },
  { id: "12m", label: "12M" },
  { id: "all", label: "All" },
] as const;

export type PresetId = (typeof PRESETS)[number]["id"];

const DAY_MS = 86400000;

export function parseISO(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

export function formatISO(ms: number): string {
  const date = new Date(ms);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(iso: string, n: number): string {
  return formatISO(parseISO(iso) + n * DAY_MS);
}

export function diffDays(a: string, b: string): number {
  return Math.round((parseISO(b) - parseISO(a)) / DAY_MS);
}

function eachDay(from: string, to: string): string[] {
  const out: string[] = [];
  const span = diffDays(from, to);
  for (let i = 0; i <= span; i++) out.push(addDays(from, i));
  return out;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function poisson(rand: () => number, lambda: number): number {
  if (lambda <= 0) return 0;
  const limit = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k += 1;
    p *= rand();
  } while (p > limit && k < 40);
  return k - 1;
}

function binomial(rand: () => number, n: number, p: number): number {
  if (n <= 0 || p <= 0) return 0;
  if (p >= 1) return n;
  if (n > 60) {
    const mean = n * p;
    const sd = Math.sqrt(Math.max(n * p * (1 - p), 1e-9));
    const u1 = Math.max(rand(), 1e-9);
    const u2 = rand();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Math.max(0, Math.min(n, Math.round(mean + z * sd)));
  }
  let count = 0;
  for (let i = 0; i < n; i++) if (rand() < p) count += 1;
  return count;
}

function season(i: number): number {
  const angle = ((i + 6) / 365) * Math.PI * 2;
  return 0.84 + 0.2 * Math.cos(angle);
}

function weekendFactor(iso: string): number {
  const dow = new Date(parseISO(iso)).getUTCDay();
  return dow === 0 || dow === 6 ? 0.42 : 1;
}

type Bucket = { remain: number; age: number };
type Contract = { age: number };

function stepCohort(buckets: Bucket[], added: number, dropout: number, span: number, rand: () => number) {
  let activeStart = 0;
  let churned = 0;
  const next: Bucket[] = [];
  for (const bucket of buckets) {
    activeStart += bucket.remain;
    const drop = binomial(rand, bucket.remain, dropout);
    churned += drop;
    const remain = bucket.remain - drop;
    if (bucket.age + 1 < span && remain > 0) next.push({ remain, age: bucket.age + 1 });
  }
  if (added > 0) next.push({ remain: added, age: 0 });
  const activeEnd = next.reduce((sum, bucket) => sum + bucket.remain, 0);
  return { next, activeStart, activeEnd, churned };
}

const LOCK_DATES = new Set([
  "2025-09-22",
  "2025-11-03",
  "2025-12-15",
  "2026-01-26",
  "2026-03-09",
  "2026-04-20",
  "2026-06-08",
  "2026-08-03",
  "2026-09-21",
  "2026-11-16",
]);

function buildLedger(): DayRow[] {
  const days = eachDay(DATA_START, AS_OF);
  const rand = mulberry32(589_421);
  const rows: DayRow[] = [];

  let cohorts: Bucket[] = [];
  let labs: Bucket[] = [];
  let bench = 0;
  let drill = 0;
  let scouts = 0;
  let locks = 0;
  let contracts: Contract[] = [];

  const push = (
    date: string,
    lineId: string,
    revenue: number,
    added: number,
    churned: number,
    activeStart: number,
    activeEnd: number,
  ) => {
    rows.push({ date, lineId, revenue, added, churned, activeStart, activeEnd });
  };

  for (let i = 0; i < days.length; i++) {
    const date = days[i];
    const wave = season(i);
    const week = weekendFactor(date);
    const lift = date >= "2026-11-01" ? 1.22 : 1;
    const ramp = Math.min(1, i / 180);

    const cohortLambda = (0.22 + 0.62 * ramp) * wave * week * lift;
    const cohortAdded = poisson(rand, cohortLambda);
    const cohortStep = stepCohort(cohorts, cohortAdded, 0.0022, 42, rand);
    cohorts = cohortStep.next;
    push(date, "foundations-cohort", cohortAdded * 24000, cohortAdded, cohortStep.churned, cohortStep.activeStart, cohortStep.activeEnd);

    if (i >= 18) {
      const benchStart = bench;
      const benchChurn = binomial(rand, bench, 0.0015);
      const benchAdded = poisson(rand, (0.18 + cohortAdded * 0.45) * week * lift);
      bench = benchStart - benchChurn + benchAdded;
      push(date, "foundations-bench", Math.round(bench * (2900 / 30)), benchAdded, benchChurn, benchStart, bench);
    }

    if (i >= 64) {
      const labRamp = Math.min(1, (i - 64) / 120);
      const labAdded = poisson(rand, (0.16 + 0.48 * labRamp) * wave * week * lift);
      const labStep = stepCohort(labs, labAdded, 0.0018, 28, rand);
      labs = labStep.next;
      push(date, "games-lab", labAdded * 18000, labAdded, labStep.churned, labStep.activeStart, labStep.activeEnd);

      const drillStart = drill;
      const drillChurn = binomial(rand, drill, 0.0016);
      const drillAdded = poisson(rand, (0.08 + labAdded * 0.35) * week);
      drill = Math.max(0, drillStart - drillChurn + drillAdded);
      push(date, "games-drill", Math.round(drill * (1900 / 30)), drillAdded, drillChurn, drillStart, drill);
    }

    if (i >= 250) {
      const openStart = contracts.length;
      let renewed = 0;
      let churned = 0;
      const kept: Contract[] = [];
      for (const contract of contracts) {
        if (contract.age + 1 >= 365) {
          if (rand() < 0.8) {
            renewed += 1;
            kept.push({ age: 0 });
          } else {
            churned += 1;
          }
        } else {
          kept.push({ age: contract.age + 1 });
        }
      }
      const room = Math.max(0, 90 - kept.length);
      const tvaRamp = Math.min(1, (i - 250) / 90);
      const opened = Math.min(room, poisson(rand, 0.055 * tvaRamp * wave * week * (date >= "2026-11-01" ? 1.15 : 1)));
      for (let n = 0; n < opened; n++) kept.push({ age: 0 });
      contracts = kept;
      push(date, "tva-year", (opened + renewed) * 480000, opened, churned, openStart, contracts.length);

      const lockAdded = locks < 10 && LOCK_DATES.has(date) ? 1 : 0;
      const lockStart = locks;
      locks += lockAdded;
      push(date, "tva-lock", lockAdded * 120000, lockAdded, 0, lockStart, locks);

      const scoutStart = scouts;
      const scoutChurn = binomial(rand, scouts, 0.0012);
      const scoutRoom = Math.max(0, 8 - (scoutStart - scoutChurn));
      const scoutAdded = Math.min(scoutRoom, poisson(rand, 0.03 * week));
      scouts = scoutStart - scoutChurn + scoutAdded;
      push(date, "tva-scout", Math.round(scouts * (60000 / 30)), scoutAdded, scoutChurn, scoutStart, scouts);
    }
  }

  return rows;
}

export const LEDGER: DayRow[] = buildLedger();

const rowsByLine: Record<string, DayRow[]> = {};
for (const row of LEDGER) {
  (rowsByLine[row.lineId] ??= []).push(row);
}

function lowerBound(rows: DayRow[], date: string): number {
  let lo = 0;
  let hi = rows.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (rows[mid].date < date) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

type WindowStat = {
  revenue: number;
  added: number;
  churned: number;
  activeStart: number;
  activeEnd: number;
  churn: number | null;
};

function emptyStat(): WindowStat {
  return { revenue: 0, added: 0, churned: 0, activeStart: 0, activeEnd: 0, churn: 0 };
}

function statFor(rows: DayRow[] | undefined, from: string, to: string): WindowStat {
  if (!rows || rows.length === 0) return emptyStat();
  const start = lowerBound(rows, from);
  const end = lowerBound(rows, addDays(to, 1));
  if (start >= end) return emptyStat();
  let revenue = 0;
  let added = 0;
  let churned = 0;
  const activeStart = rows[start].activeStart;
  let activeEnd = rows[start].activeEnd;
  for (let i = start; i < end; i++) {
    revenue += rows[i].revenue;
    added += rows[i].added;
    churned += rows[i].churned;
    activeEnd = rows[i].activeEnd;
  }
  const base = activeStart + added;
  const churn = base > 0 ? churned / base : 0;
  return { revenue, added, churned, activeStart, activeEnd, churn };
}

function growthOf(current: number, previous: number): number | null {
  if (previous <= 0) return current === 0 ? 0 : null;
  return (current - previous) / previous;
}

function clampRange(from: string, to: string): { from: string; to: string } {
  let start = from < DATA_START ? DATA_START : from;
  let end = to > AS_OF ? AS_OF : to;
  if (start > end) {
    const swap = start;
    start = end;
    end = swap;
  }
  return { from: start, to: end };
}

export function rangeFor(preset: PresetId): { from: string; to: string } {
  if (preset === "all") return { from: DATA_START, to: AS_OF };
  if (preset === "ytd") return { from: "2026-01-01", to: AS_OF };
  const span = preset === "7d" ? 7 : preset === "30d" ? 30 : preset === "90d" ? 90 : 365;
  return { from: addDays(AS_OF, -(span - 1)), to: AS_OF };
}

function bucketOf(date: string, mode: "day" | "week" | "month"): string {
  if (mode === "day") return date;
  if (mode === "month") return date.slice(0, 7);
  const dow = new Date(parseISO(date)).getUTCDay();
  const delta = dow === 0 ? -6 : 1 - dow;
  return addDays(date, delta);
}

type Acc = {
  key: string;
  start: string;
  foundations: number;
  fieldGames: number;
  tva: number;
  revenue: number;
  churned: number;
  added: number;
  activeStart: number;
  based: Set<string>;
};

function programField(id: ProgramId): "foundations" | "fieldGames" | "tva" {
  if (id === "field-games") return "fieldGames";
  if (id === "tva") return "tva";
  return "foundations";
}

export function buildView(fromInput: string, toInput: string, program: ProgramFilter): DeskView {
  const { from, to } = clampRange(fromInput, toInput);
  const days = diffDays(from, to) + 1;
  const prevTo = addDays(from, -1);
  const prevFrom = addDays(prevTo, -(days - 1));
  const lines = LINES.filter((line) => program === "all" || line.programId === program);

  const currentByLine = new Map<string, WindowStat>();
  const prevByLine = new Map<string, WindowStat>();
  let revenue = 0;
  let prevRevenue = 0;
  let added = 0;
  let churned = 0;
  let activeStart = 0;
  let activeEnd = 0;
  let prevChurned = 0;
  let prevActiveStart = 0;

  for (const line of lines) {
    const rows = rowsByLine[line.id];
    const current = statFor(rows, from, to);
    const prev = statFor(rows, prevFrom < DATA_START ? DATA_START : prevFrom, prevTo);
    currentByLine.set(line.id, current);
    prevByLine.set(line.id, prev);
    revenue += current.revenue;
    prevRevenue += prev.revenue;
    added += current.added;
    churned += current.churned;
    activeStart += current.activeStart;
    activeEnd += current.activeEnd;
    prevChurned += prev.churned;
    prevActiveStart += prev.activeStart;
  }

  const openBook = activeStart + added;
  const prevOpen = prevActiveStart + lines.reduce((sum, line) => sum + (prevByLine.get(line.id)?.added ?? 0), 0);
  const churn = openBook > 0 ? churned / openBook : 0;
  const prevChurn = prevOpen > 0 ? prevChurned / prevOpen : 0;

  const breakdown: LineBreakdown[] = lines.map((line) => {
    const current = currentByLine.get(line.id) ?? emptyStat();
    const prev = prevByLine.get(line.id) ?? emptyStat();
    return {
      line,
      added: current.added,
      activeEnd: current.activeEnd,
      activeStart: current.activeStart,
      churned: current.churned,
      revenue: current.revenue,
      prevRevenue: prev.revenue,
      share: revenue > 0 ? current.revenue / revenue : 0,
      growth: growthOf(current.revenue, prev.revenue),
      churn: current.churn,
    };
  });

  const mode: "day" | "week" | "month" = days <= 45 ? "day" : days <= 200 ? "week" : "month";
  const multiYear = from.slice(0, 4) !== to.slice(0, 4);
  const buckets = new Map<string, Acc>();

  for (const date of eachDay(from, to)) {
    const key = bucketOf(date, mode);
    if (!buckets.has(key)) {
      buckets.set(key, {
        key,
        start: date,
        foundations: 0,
        fieldGames: 0,
        tva: 0,
        revenue: 0,
        churned: 0,
        added: 0,
        activeStart: 0,
        based: new Set(),
      });
    }
  }

  for (const line of lines) {
    const rows = rowsByLine[line.id];
    if (!rows) continue;
    const field = programField(line.programId);
    const start = lowerBound(rows, from);
    const end = lowerBound(rows, addDays(to, 1));
    for (let i = start; i < end; i++) {
      const row = rows[i];
      const key = bucketOf(row.date, mode);
      const acc = buckets.get(key);
      if (!acc) continue;
      const dollars = row.revenue / 100;
      acc.revenue += dollars;
      acc[field] += dollars;
      acc.churned += row.churned;
      acc.added += row.added;
      if (!acc.based.has(line.id)) {
        acc.based.add(line.id);
        acc.activeStart += row.activeStart;
      }
    }
  }

  const ordered = [...buckets.values()];
  const points: ChartPoint[] = ordered.map((acc, index) => {
    const previous = index > 0 ? ordered[index - 1].revenue : null;
    let label = prettyDate(acc.start);
    let title = prettyDate(acc.start);
    if (mode === "month") {
      label = monthName(`${acc.key}-01`, multiYear);
      title = longMonth(`${acc.key}-01`);
    } else if (mode === "week") {
      label = prettyDate(acc.key).replace(/, \d{4}$/, "");
      title = `Week of ${prettyDate(acc.key)}`;
    } else {
      label = prettyDate(acc.start).replace(/, \d{4}$/, "");
      title = prettyDate(acc.start);
    }
    const growth = previous == null ? null : growthOf(acc.revenue, previous);
    const bucketBase = acc.activeStart + acc.added;
    const churnRate = bucketBase > 0 ? (acc.churned / bucketBase) * 100 : 0;
    return {
      key: acc.key,
      label,
      title,
      foundations: Math.round(acc.foundations),
      fieldGames: Math.round(acc.fieldGames),
      tva: Math.round(acc.tva),
      revenue: Math.round(acc.revenue),
      growth: growth == null ? null : Math.round(growth * 1000) / 10,
      churn: Math.round(churnRate * 10) / 10,
    };
  });

  return {
    from,
    to,
    days,
    revenue,
    prevRevenue,
    growth: growthOf(revenue, prevRevenue),
    churn,
    prevChurn,
    added,
    activeEnd,
    churned,
    lines: breakdown,
    points,
  };
}
