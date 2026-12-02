import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ChartPoint, ProgramFilter } from "@/data/ledger";
import { axisMoney, money } from "@/data/format";

type TipRow = { name?: string; value?: number | string; dataKey?: string | number };

function asNumber(value: number | string | undefined): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  return null;
}

function RevenueTip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TipRow[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const point = (payload[0] as TipRow & { payload?: ChartPoint }).payload;
  const title = point?.title ?? label;
  return (
    <div className="rounded-md border border-line bg-surface px-3 py-2 text-sm shadow-none">
      <p className="text-muted">{title}</p>
      <ul className="mt-1 space-y-1">
        {payload.map((row) => {
          const value = asNumber(row.value);
          if (value == null) return null;
          return (
            <li key={String(row.dataKey)} className="flex items-center justify-between gap-4 tabular-nums">
              <span className="text-muted">{row.name}</span>
              <span>{money(Math.round(value * 100))}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function RateTip({
  active,
  payload,
  suffix,
}: {
  active?: boolean;
  payload?: Array<TipRow & { payload?: ChartPoint }>;
  suffix: string;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload;
  const value = asNumber(payload[0]?.value);
  if (!point || value == null) return null;
  return (
    <div className="rounded-md border border-line bg-surface px-3 py-2 text-sm">
      <p className="text-muted">{point.title}</p>
      <p className="mt-1 tabular-nums">
        {value.toFixed(1)}% {suffix}
      </p>
    </div>
  );
}

const axisTick = { fill: "var(--color-muted)", fontSize: 12 };

export function TrendCharts({
  points,
  program,
  summary,
}: {
  points: ChartPoint[];
  program: ProgramFilter;
  summary: string;
}) {
  const [reduce] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const animate = !reduce;

  return (
    <div className="grid gap-3 lg:grid-cols-5">
      <section className="min-w-0 rounded-card border border-line bg-surface p-4 sm:p-5 lg:col-span-3" aria-label={summary}>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-xl">Revenue trend</h2>
          <p className="text-sm text-muted">{program === "all" ? "Stacked by program" : "This program"}</p>
        </div>
        <div className="mt-3 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="var(--color-line)" vertical={false} />
              <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} minTickGap={28} />
              <YAxis
                tick={axisTick}
                axisLine={false}
                tickLine={false}
                width={52}
                tickFormatter={axisMoney}
              />
              <Tooltip content={<RevenueTip />} cursor={{ stroke: "var(--color-line)" }} />
              {program === "all" ? (
                <>
                  <Area
                    type="monotone"
                    dataKey="foundations"
                    name="Foundations"
                    stackId="rev"
                    stroke="var(--color-brass)"
                    fill="var(--color-brass)"
                    fillOpacity={0.38}
                    isAnimationActive={animate}
                  />
                  <Area
                    type="monotone"
                    dataKey="fieldGames"
                    name="Field Games"
                    stackId="rev"
                    stroke="var(--color-sea)"
                    fill="var(--color-sea)"
                    fillOpacity={0.35}
                    isAnimationActive={animate}
                  />
                  <Area
                    type="monotone"
                    dataKey="tva"
                    name="TVA"
                    stackId="rev"
                    stroke="var(--color-fog)"
                    fill="var(--color-fog)"
                    fillOpacity={0.28}
                    isAnimationActive={animate}
                  />
                </>
              ) : (
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="var(--color-brass)"
                  fill="var(--color-brass)"
                  fillOpacity={0.32}
                  isAnimationActive={animate}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-brass" /> Foundations
          </li>
          <li className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-sea" /> Field Games
          </li>
          <li className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-fog" /> TVA
          </li>
        </ul>
      </section>

      <div className="grid min-w-0 gap-3 lg:col-span-2">
        <RateChart points={points} dataKey="growth" title="Growth" suffix="vs prior bucket" stroke="var(--color-sea)" animate={animate} />
        <RateChart points={points} dataKey="churn" title="Churn" suffix="of the open book" stroke="var(--color-clay)" animate={animate} />
      </div>
    </div>
  );
}

function RateChart({
  points,
  dataKey,
  title,
  suffix,
  stroke,
  animate,
}: {
  points: ChartPoint[];
  dataKey: "growth" | "churn";
  title: string;
  suffix: string;
  stroke: string;
  animate: boolean;
}) {
  return (
    <section className="rounded-card border border-line bg-surface p-4 sm:p-5">
      <h2 className="text-xl">{title}</h2>
      <p className="text-sm text-muted">{suffix}</p>
      <div className="mt-2 h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--color-line)" vertical={false} />
            <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} minTickGap={24} />
            <YAxis
              tick={axisTick}
              axisLine={false}
              tickLine={false}
              width={40}
              tickFormatter={(value: number) => `${Math.round(value)}%`}
            />
            <Tooltip content={<RateTip suffix={suffix} />} cursor={{ stroke: "var(--color-line)" }} />
            <Line
              type="monotone"
              dataKey={dataKey}
              name={title}
              stroke={stroke}
              strokeWidth={2}
              dot={false}
              connectNulls={false}
              isAnimationActive={animate}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
