"use client";

import { Check } from "lucide-react";
import { Sparkline } from "@/components/ui/Sparkline";
import { useLang } from "@/lib/i18n";
import { financeBase, cashSeries, CURRENT_INDEX } from "@/lib/mock";
import { moneyCompact, money, months as fmtMonths } from "@/lib/format";

/** A faux cockpit snapshot shown in the hero — the real product, not an illustration. */
export function HeroPreview() {
  const { lang } = useLang();
  const balanceSpark = cashSeries.slice(0, CURRENT_INDEX + 1).map((p) => p.balance);

  const tiles = [
    { label: lang === "cs" ? "Hotovost" : "Cash", value: moneyCompact(financeBase.cash), delta: "-5.4%", up: false },
    { label: "Runway", value: `${fmtMonths(financeBase.runwayMonths)} mo`, delta: "+3.2%", up: true },
    { label: "MRR", value: moneyCompact(financeBase.mrr), delta: "+6.7%", up: true },
  ];

  return (
    <div className="relative">
      {/* glow */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-forest/10 blur-2xl" />
      <div className="overflow-hidden rounded-3xl border border-hairline bg-paper shadow-card-lg">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-hairline bg-canvas/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-down/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-warn/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-up/60" />
          <span className="ml-3 flex items-center gap-1.5 text-xs font-medium text-ink/50">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-up" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-up" />
            </span>
            app.finora · {lang === "cs" ? "živě" : "live"}
          </span>
        </div>

        <div className="space-y-3 p-4">
          {/* KPI tiles */}
          <div className="grid grid-cols-3 gap-2">
            {tiles.map((tl) => (
              <div key={tl.label} className="rounded-xl border border-hairline bg-canvas/50 p-2.5">
                <div className="text-[0.65rem] text-ink/50">{tl.label}</div>
                <div className="readout mt-0.5 text-[0.95rem] text-ink">{tl.value}</div>
                <div className={tl.up ? "text-[0.65rem] font-semibold text-up" : "text-[0.65rem] font-semibold text-down"}>
                  {tl.delta}
                </div>
              </div>
            ))}
          </div>

          {/* cash chart */}
          <div className="rounded-xl border border-hairline bg-canvas/50 p-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[0.7rem] font-medium text-ink/55">
                {lang === "cs" ? "Hotovostní pozice" : "Cash position"}
              </span>
              <span className="readout text-xs text-forest">{moneyCompact(financeBase.cash)}</span>
            </div>
            <Sparkline data={balanceSpark} height={64} />
          </div>

          {/* approval row */}
          <div className="flex items-center gap-3 rounded-xl border border-hairline bg-canvas/50 p-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest font-display text-[0.7rem] font-bold text-white">
              AW
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-ink">Amazon Web Services</div>
              <div className="text-[0.65rem] text-ink/45">{lang === "cs" ? "Cloud · ke schválení" : "Cloud · needs approval"}</div>
            </div>
            <span className="readout text-xs text-ink">{money(184_300)}</span>
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-lime text-ink">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
