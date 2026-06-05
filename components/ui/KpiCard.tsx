"use client";

import { useLang } from "@/lib/i18n";
import type { Kpi } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { DeltaChip } from "./DeltaChip";
import { Sparkline } from "./Sparkline";

export function KpiCard({ kpi, accent }: { kpi: Kpi; accent?: boolean }) {
  const { lang } = useLang();
  const sparkColor = accent ? "#C7F25B" : "#0B5D4E";
  return (
    <div
      className={cn(
        "surface flex min-w-0 flex-col gap-3 p-4",
        accent && "border-forest/30 bg-ink-900 text-white shadow-card-lg"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={cn(
            "text-xs font-medium",
            accent ? "text-white/60" : "text-ink/55"
          )}
        >
          {kpi.label[lang]}
        </span>
        {kpi.deltaPct !== null && (
          <DeltaChip value={kpi.deltaPct} higherIsBetter={kpi.higherIsBetter} />
        )}
      </div>
      <div className={cn("readout whitespace-nowrap text-[1.7rem] leading-none", accent ? "text-white" : "text-ink")}>
        {kpi.value}
      </div>
      <div className="-mx-1">
        <Sparkline data={kpi.spark} color={sparkColor} height={34} />
      </div>
      <p className={cn("text-[0.72rem] leading-tight", accent ? "text-white/45" : "text-ink/45")}>
        {kpi.hint[lang]}
      </p>
    </div>
  );
}
