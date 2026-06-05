"use client";

import {
  Area,
  AreaChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { money, moneyCompact } from "@/lib/format";
import type { RunwayPoint } from "@/lib/mock";

function RunwayTooltip({ active, payload, lang }: any) {
  if (!active || !payload?.length) return null;
  const p: RunwayPoint = payload[0].payload;
  return (
    <div className="rounded-xl border border-hairline bg-paper px-3 py-2 shadow-pop">
      <div className="text-[0.7rem] font-medium uppercase tracking-wide text-ink/45">
        {lang === "cs" ? "Měsíc" : "Month"} {p.month}
      </div>
      <div className="readout text-base text-ink">{money(p.cash)}</div>
      <div className="mt-0.5 text-[0.72rem] text-ink/50">
        {lang === "cs" ? "Čistý tok" : "Net"}: {money(p.net)}
      </div>
    </div>
  );
}

export function RunwayChart({
  points,
  runwayMonths,
  hitZero,
  height = 300,
  lang = "en",
}: {
  points: RunwayPoint[];
  runwayMonths: number;
  hitZero: boolean;
  height?: number;
  lang?: "en" | "cs";
}) {
  const cashVals = points.map((p) => p.cash);
  const max = Math.max(...cashVals, 0);
  const min = Math.min(...cashVals, 0);
  const offset = max <= 0 ? 0 : min >= 0 ? 1 : max / (max - min);
  const zeroPoint = points.find((p) => p.month === runwayMonths);

  return (
    <div style={{ height }} className="w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart data={points} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="runwayFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset={0} stopColor="#0B5D4E" stopOpacity={0.3} />
              <stop offset={offset} stopColor="#0B5D4E" stopOpacity={0.04} />
              <stop offset={offset} stopColor="#E5563F" stopOpacity={0.06} />
              <stop offset={1} stopColor="#E5563F" stopOpacity={0.28} />
            </linearGradient>
            <linearGradient id="runwayStroke" x1="0" y1="0" x2="0" y2="1">
              <stop offset={offset} stopColor="#0B5D4E" />
              <stop offset={offset} stopColor="#E5563F" />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#0F1A1799" }}
            tickFormatter={(m) => `${m}`}
            minTickGap={20}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={48}
            tick={{ fontSize: 11, fill: "#0F1A1766" }}
            tickFormatter={(v) => moneyCompact(v, "").trim()}
          />
          <Tooltip content={<RunwayTooltip lang={lang} />} />
          <ReferenceLine y={0} stroke="#E5563F" strokeDasharray="4 4" strokeWidth={1} />
          <Area
            type="monotone"
            dataKey="cash"
            stroke="url(#runwayStroke)"
            strokeWidth={2.5}
            fill="url(#runwayFill)"
            isAnimationActive={false}
            dot={false}
          />
          {hitZero && zeroPoint && (
            <ReferenceDot
              x={zeroPoint.month}
              y={0}
              r={5}
              fill="#E5563F"
              stroke="#fff"
              strokeWidth={2}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
