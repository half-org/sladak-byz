"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, TriangleAlert } from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { CashChart, type CashChartPoint } from "@/components/cockpit/CashChart";
import { BreakdownBars } from "@/components/cockpit/BreakdownBars";
import { Card, CardTitle, Eyebrow } from "@/components/ui/Card";
import { KpiCard } from "@/components/ui/KpiCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Segmented } from "@/components/ui/Segmented";
import { useLang } from "@/lib/i18n";
import {
  cashSeries,
  CURRENT_INDEX,
  kpis,
  revenueStreams,
  expenseCategories,
  invoices,
  inboxStats,
  cfoInsights,
  taxDeadlines,
  financeBase,
} from "@/lib/mock";
import { money, moneyCompact, months as fmtMonths, shortDate, daysUntil } from "@/lib/format";

export default function OverviewPage() {
  const { lang } = useLang();
  const [period, setPeriod] = useState("12m");

  const chartData: CashChartPoint[] = cashSeries.map((p) => ({
    label: lang === "cs" ? p.monthCs : p.monthEn,
    actual: p.i <= CURRENT_INDEX ? p.balance : null,
    projected: p.i >= CURRENT_INDEX ? p.balance : null,
  }));
  const todayLabel = lang === "cs" ? cashSeries[CURRENT_INDEX].monthCs : cashSeries[CURRENT_INDEX].monthEn;

  const needApproval = invoices.filter((i) => i.status === "needs_approval").slice(0, 3);
  const insight = cfoInsights.find((i) => i.severity === "risk") ?? cfoInsights[0];
  const nextTax = taxDeadlines.filter((t) => t.status !== "filed").sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  const t = {
    en: {
      title: "Good morning, Eliška",
      sub: "Here's where Northwind Labs stands today — Wednesday, 4 June 2026.",
      ask: "Ask your CFO",
      cash: "Cash position",
      cashSub: `At today's burn, runway lasts ${fmtMonths(financeBase.runwayMonths)} months.`,
      actual: "Actual",
      projected: "Projected",
      approval: "Needs your approval",
      viewAll: "View all in approvals",
      revenue: "Revenue streams",
      spend: "Where the money goes",
      insightLabel: "CFO insight",
      taxLabel: "Next deadline",
      due: "due",
      approve: "Approve",
      perMonth: "this month",
    },
    cs: {
      title: "Dobré ráno, Eliško",
      sub: "Jak si Northwind Labs stojí dnes — středa 4. června 2026.",
      ask: "Zeptat se CFO",
      cash: "Hotovostní pozice",
      cashSub: `Při aktuálním spalování vydrží runway ${fmtMonths(financeBase.runwayMonths)} měsíců.`,
      actual: "Skutečnost",
      projected: "Predikce",
      approval: "Čeká na vaše schválení",
      viewAll: "Zobrazit vše ve schvalování",
      revenue: "Zdroje příjmů",
      spend: "Kam peníze míří",
      insightLabel: "CFO postřeh",
      taxLabel: "Nejbližší termín",
      due: "splatnost",
      approve: "Schválit",
      perMonth: "tento měsíc",
    },
  }[lang];

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <>
            <Segmented
              value={period}
              onChange={setPeriod}
              options={[
                { value: "30d", label: "30d" },
                { value: "90d", label: "90d" },
                { value: "12m", label: "12m" },
              ]}
            />
            <button className="btn-primary px-4 py-2">
              <Sparkles className="h-4 w-4" />
              {t.ask}
            </button>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => (
          <KpiCard key={k.key} kpi={k} accent={k.key === "cash"} />
        ))}
      </div>

      {/* Main grid */}
      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        {/* Cash chart */}
        <Card className="lg:col-span-2">
          <div className="mb-1 flex flex-wrap items-start justify-between gap-3">
            <div>
              <Eyebrow>{t.cash}</Eyebrow>
              <div className="mt-1 flex items-baseline gap-3">
                <span className="readout text-3xl text-ink">{moneyCompact(financeBase.cash)}</span>
                <span className="text-sm text-ink/50">{t.cashSub}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-ink/55">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-3 rounded-full bg-forest" /> {t.actual}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0 w-3 border-t-2 border-dashed border-forest" /> {t.projected}
              </span>
            </div>
          </div>
          <CashChart data={chartData} todayLabel={todayLabel} height={264} />
        </Card>

        {/* Approvals preview */}
        <Card className="flex flex-col">
          <CardTitle right={<Badge tone="lime" dot>{inboxStats.awaitingCount}</Badge>}>
            {t.approval}
          </CardTitle>
          <ul className="flex-1 space-y-2.5">
            {needApproval.map((inv) => (
              <li
                key={inv.id}
                className="flex items-center gap-3 rounded-xl border border-hairline bg-canvas/60 p-2.5"
              >
                <Avatar mark={inv.vendorMark} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-ink">{inv.vendor}</div>
                  <div className="text-[0.72rem] text-ink/50">
                    {inv.category[lang]} · {shortDate(inv.dueDate, lang)}
                  </div>
                </div>
                <div className="text-right">
                  <div className="readout text-sm text-ink">{money(inv.amount)}</div>
                </div>
              </li>
            ))}
          </ul>
          <Link
            href="/app/inbox"
            className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-ink-900 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
          >
            {t.viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>

      {/* Breakdowns + insight */}
      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <Card>
          <CardTitle right={<span className="readout text-sm text-ink/60">{moneyCompact(financeBase.mrr)}</span>}>
            {t.revenue}
          </CardTitle>
          <BreakdownBars items={revenueStreams} />
        </Card>

        <Card>
          <CardTitle right={<span className="readout text-sm text-ink/60">{moneyCompact(financeBase.monthlyOpex)}</span>}>
            {t.spend}
          </CardTitle>
          <BreakdownBars items={expenseCategories} />
        </Card>

        <div className="flex flex-col gap-3">
          {/* CFO insight */}
          <Card className="bg-ink-900 text-white">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-down/20 text-down">
                <TriangleAlert className="h-4 w-4" />
              </span>
              <Eyebrow className="text-lime">{t.insightLabel}</Eyebrow>
            </div>
            <h4 className="font-display text-sm font-semibold text-white">{insight.title[lang]}</h4>
            <p className="mt-1.5 text-[0.78rem] leading-relaxed text-white/60">{insight.body[lang]}</p>
            <Link href="/app/cfo" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-lime">
              {lang === "cs" ? "Otevřít CFO prostor" : "Open CFO workspace"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Card>

          {/* Next tax deadline */}
          {nextTax && (
            <Card className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest/10 font-display text-base font-bold text-forest">
                {daysUntil(nextTax.dueDate)}d
              </span>
              <div className="min-w-0 flex-1">
                <Eyebrow>{t.taxLabel}</Eyebrow>
                <div className="truncate text-sm font-semibold text-ink">{nextTax.label[lang]}</div>
              </div>
              <Badge tone={nextTax.status === "ready" ? "up" : "neutral"}>
                {nextTax.status === "ready" ? (lang === "cs" ? "Připraveno" : "Ready") : t.due}
              </Badge>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
