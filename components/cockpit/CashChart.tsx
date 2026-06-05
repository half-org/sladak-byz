"use client";

import {
  Area,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { moneyCompact, money } from "@/lib/format";

export type CashChartPoint = {
  label: string;
  /** balance for actual months; null on projected so the solid area stops */
  actual: number | null;
  /** balance for projected months; null on actual (with one overlap to connect) */
  projected: number | null;
};

function CashTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const val = payload.find((p: any) => p.value != null)?.value;
  if (val == null) return null;
  return (
    <div className="rounded-xl border border-hairline bg-paper px-3 py-2 shadow-pop">
      <div className="text-[0.7rem] font-medium uppercase tracking-wide text-ink/45">{label}</div>
      <div className="readout text-base text-ink">{money(val)}</div>
    </div>
  );
}

export function CashChart({
  data,
  todayLabel,
  height = 260,
}: {
  data: CashChartPoint[];
  todayLabel?: string;
  height?: number;
}) {
  return (
    <div style={{ height }} className="w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="cashFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B5D4E" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#0B5D4E" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#0F1A1799" }}
            interval="preserveStartEnd"
            minTickGap={18}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 11, fill: "#0F1A1766" }}
            tickFormatter={(v) => moneyCompact(v, "").trim()}
          />
          <Tooltip content={<CashTooltip />} cursor={{ stroke: "#0B5D4E", strokeWidth: 1, strokeDasharray: "3 3" }} />
          {todayLabel && (
            <ReferenceLine
              x={todayLabel}
              stroke="#0F1A1733"
              strokeWidth={1}
              label={{ value: "today", position: "insideTopRight", fontSize: 10, fill: "#0F1A1766" }}
            />
          )}
          <Area
            type="monotone"
            dataKey="actual"
            stroke="#0B5D4E"
            strokeWidth={2.5}
            fill="url(#cashFill)"
            isAnimationActive={false}
            dot={false}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="projected"
            stroke="#0B5D4E"
            strokeWidth={2.5}
            strokeDasharray="5 4"
            dot={false}
            isAnimationActive={false}
            connectNulls={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
