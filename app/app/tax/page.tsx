"use client";

import { useMemo, useState } from "react";
import {
  ReceiptText,
  CalendarClock,
  ShieldCheck,
  Check,
  Globe,
} from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { Card, CardTitle, Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Progress } from "@/components/ui/Progress";
import { Segmented } from "@/components/ui/Segmented";
import { useLang } from "@/lib/i18n";
import { taxEstimate, taxDeadlines, type TaxDeadline } from "@/lib/mock";
import { money, daysUntil, shortDate } from "@/lib/format";
import { cn } from "@/lib/utils";

type TaxKind = TaxDeadline["kind"];
type TaxStatus = TaxDeadline["status"];
type StatusFilter = "all" | TaxStatus;

const KIND_META: Record<TaxKind, { tone: "info" | "forest" | "warn" | "neutral"; en: string; cs: string }> = {
  vat: { tone: "info", en: "VAT", cs: "DPH" },
  oss: { tone: "forest", en: "OSS", cs: "OSS" },
  income: { tone: "warn", en: "Income", cs: "Daň z příjmů" },
  payroll: { tone: "neutral", en: "Payroll", cs: "Mzdy" },
};

export default function TaxPage() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<StatusFilter>("all");

  const t = {
    en: {
      title: "Tax & compliance",
      sub: "Estimated continuously from live data — no March surprises. Every liability is provisioned as it accrues.",
      provisioned: "Fully provisioned",
      liability: "Estimated corporate tax",
      liabilityHint: "Running estimate, accrued this year",
      setAside: "Set aside",
      covered: "covered",
      effRate: "Effective rate",
      effRateHint: "Blended across income & VAT",
      vat: "Net VAT position",
      vatHint: "Owed this period",
      reassureEyebrow: "Always-on estimate",
      ossLine: (n: number) => `OSS coverage across ${n} EU countries — one return, every market reconciled.`,
      noSurprise: "Liabilities are estimated daily and cash is ring-fenced the moment revenue lands, so the bill is already covered before it arrives.",
      ossCoverage: "OSS coverage",
      euCountries: "EU countries",
      timeline: "Deadline timeline",
      timelineRight: "next 4 months",
      filters: { all: "All", upcoming: "Upcoming", ready: "Ready", filed: "Filed" },
      due: "Due",
      empty: "Nothing in this view.",
      inDays: (d: number) => `in ${d} d`,
      filedChip: "filed",
      vatOss: "VAT & OSS",
      vatPos: "Net VAT owed",
      ossReg: "OSS registrations",
      countries: "countries",
      vatOssNote: "One-Stop-Shop consolidates EU B2C VAT into a single quarterly return — Finora reconciles each country automatically.",
    },
    cs: {
      title: "Daně a compliance",
      sub: "Odhadováno průběžně z živých dat — žádné překvapení v březnu. Každý závazek je odložen, jakmile vzniká.",
      provisioned: "Plně pokryto",
      liability: "Odhad daně z příjmů PO",
      liabilityHint: "Průběžný odhad, naběhlý letos",
      setAside: "Odloženo",
      covered: "pokryto",
      effRate: "Efektivní sazba",
      effRateHint: "Smíšeně přes příjmy a DPH",
      vat: "Čistá pozice DPH",
      vatHint: "K úhradě za období",
      reassureEyebrow: "Nepřetržitý odhad",
      ossLine: (n: number) => `Pokrytí OSS v ${n} zemích EU — jedno přiznání, každý trh sesouhlasen.`,
      noSurprise: "Závazky odhadujeme denně a hotovost odkládáme hned, jak tržba dorazí, takže je účet pokrytý dřív, než přijde.",
      ossCoverage: "Pokrytí OSS",
      euCountries: "zemí EU",
      timeline: "Časová osa termínů",
      timelineRight: "další 4 měsíce",
      filters: { all: "Vše", upcoming: "Nadcházející", ready: "Připraveno", filed: "Podáno" },
      due: "Splatnost",
      empty: "V tomto pohledu nic není.",
      inDays: (d: number) => `za ${d} d`,
      filedChip: "podáno",
      vatOss: "DPH a OSS",
      vatPos: "Čistá DPH k úhradě",
      ossReg: "Registrace OSS",
      countries: "zemí",
      vatOssNote: "One-Stop-Shop sloučí B2C DPH napříč EU do jednoho čtvrtletního přiznání — Finora každou zemi sesouhlasí automaticky.",
    },
  }[lang];

  const coveragePct = Math.round((taxEstimate.setAside / taxEstimate.estimatedLiability) * 100);

  const sorted = useMemo(
    () => [...taxDeadlines].sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
    []
  );
  const filtered = filter === "all" ? sorted : sorted.filter((d) => d.status === filter);

  const counts = useMemo(
    () => ({
      upcoming: taxDeadlines.filter((d) => d.status === "upcoming").length,
      ready: taxDeadlines.filter((d) => d.status === "ready").length,
      filed: taxDeadlines.filter((d) => d.status === "filed").length,
    }),
    []
  );

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <Badge tone="up" dot>
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.provisioned}
          </Badge>
        }
      />

      {/* 1) Metric cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {/* Estimated corporate tax */}
        <Card className="flex flex-col justify-between p-4">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-forest/10 text-forest">
              <ReceiptText className="h-4 w-4" />
            </span>
            <span className="text-xs font-medium text-ink/55">{t.liability}</span>
          </div>
          <div className="mt-3">
            <div className="readout text-2xl text-ink">{money(taxEstimate.estimatedLiability)}</div>
            <div className="mt-1 text-[0.7rem] text-ink/45">{t.liabilityHint}</div>
          </div>
        </Card>

        {/* Set aside + coverage */}
        <Card className="flex flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-ink/55">{t.setAside}</span>
            <span className="readout text-xs text-up">{coveragePct}%</span>
          </div>
          <div className="mt-3">
            <div className="readout text-2xl text-ink">{money(taxEstimate.setAside)}</div>
            <Progress value={coveragePct} tone={coveragePct >= 100 ? "lime" : "forest"} className="mt-2" />
            <div className="mt-1 text-[0.7rem] text-ink/45">
              {coveragePct}% {t.covered}
            </div>
          </div>
        </Card>

        {/* Effective rate */}
        <Card className="flex flex-col justify-between p-4">
          <span className="text-xs font-medium text-ink/55">{t.effRate}</span>
          <div className="mt-3">
            <div className="readout text-2xl text-ink">{taxEstimate.effectiveRatePct}%</div>
            <div className="mt-1 text-[0.7rem] text-ink/45">{t.effRateHint}</div>
          </div>
        </Card>

        {/* Net VAT position */}
        <Card className="flex flex-col justify-between p-4">
          <span className="text-xs font-medium text-ink/55">{t.vat}</span>
          <div className="mt-3">
            <div className="readout text-2xl text-ink">{money(taxEstimate.vatPosition)}</div>
            <div className="mt-1 text-[0.7rem] text-ink/45">{t.vatHint}</div>
          </div>
        </Card>
      </div>

      {/* 2) Reassurance card */}
      <Card className="mt-3 bg-ink-900 text-white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-lime/20 text-lime">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <Eyebrow className="text-lime">{t.reassureEyebrow}</Eyebrow>
            </div>
            <p className="font-display text-lg font-semibold leading-snug text-white">
              {taxEstimate.note[lang]}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{t.noSurprise}</p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:min-w-[200px]">
            <div className="flex items-center gap-2 text-white/55">
              <Globe className="h-4 w-4 text-lime" />
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em]">{t.ossCoverage}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="readout text-3xl text-white">{taxEstimate.ossCountries}</span>
              <span className="text-sm text-white/55">{t.euCountries}</span>
            </div>
            <p className="mt-2 text-[0.72rem] leading-relaxed text-white/50">{t.ossLine(taxEstimate.ossCountries)}</p>
          </div>
        </div>
      </Card>

      {/* Main: timeline + side */}
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.6fr_1fr]">
        {/* 3) Deadline timeline */}
        <Card>
          <CardTitle right={<span className="hidden text-xs text-ink/45 sm:inline">{t.timelineRight}</span>}>
            <span className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-forest" />
              {t.timeline}
            </span>
          </CardTitle>

          <Segmented
            size="sm"
            value={filter}
            onChange={(v) => setFilter(v as StatusFilter)}
            options={[
              { value: "all", label: t.filters.all },
              { value: "upcoming", label: t.filters.upcoming },
              { value: "ready", label: t.filters.ready },
              { value: "filed", label: t.filters.filed },
            ]}
          />

          {filtered.length === 0 ? (
            <div className="mt-6 grid place-items-center py-10 text-sm text-ink/45">{t.empty}</div>
          ) : (
            <ol className="relative mt-4">
              {/* spine */}
              <span className="absolute bottom-2 left-[15px] top-2 w-px bg-hairline" aria-hidden />
              {filtered.map((d) => (
                <DeadlineRow key={d.id} item={d} lang={lang} t={t} />
              ))}
            </ol>
          )}
        </Card>

        {/* side column */}
        <div className="flex flex-col gap-3">
          {/* status summary */}
          <Card className="p-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <SummaryStat label={t.filters.upcoming} value={counts.upcoming} tone="warn" />
              <SummaryStat label={t.filters.ready} value={counts.ready} tone="up" />
              <SummaryStat label={t.filters.filed} value={counts.filed} tone="muted" />
            </div>
          </Card>

          {/* 4) VAT & OSS */}
          <Card className="flex flex-1 flex-col">
            <CardTitle right={<Badge tone="info">{KIND_META.vat[lang]}</Badge>}>{t.vatOss}</CardTitle>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-hairline bg-canvas/60 px-3 py-2.5">
                <span className="text-sm text-ink/65">{t.vatPos}</span>
                <span className="readout text-base text-ink">{money(taxEstimate.vatPosition)}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-hairline bg-canvas/60 px-3 py-2.5">
                <span className="flex items-center gap-2 text-sm text-ink/65">
                  <Globe className="h-4 w-4 text-forest" />
                  {t.ossReg}
                </span>
                <span className="readout text-base text-ink">
                  {taxEstimate.ossCountries}{" "}
                  <span className="text-xs font-normal text-ink/45">{t.countries}</span>
                </span>
              </div>
            </div>
            <p className="mt-3 text-[0.78rem] leading-relaxed text-ink/50">{t.vatOssNote}</p>
          </Card>
        </div>
      </div>
    </>
  );
}

/* ---------- helper sub-components ---------- */

function DeadlineRow({
  item,
  lang,
  t,
}: {
  item: TaxDeadline;
  lang: "en" | "cs";
  t: any;
}) {
  const kind = KIND_META[item.kind];
  const filed = item.status === "filed";
  const ready = item.status === "ready";
  const days = daysUntil(item.dueDate);

  const node = filed
    ? "border-ink/15 bg-ink/8 text-ink/40"
    : ready
      ? "border-up/30 bg-up/12 text-up"
      : "border-warn/30 bg-warn/15 text-warn";

  return (
    <li className="relative flex gap-4 pb-5 last:pb-0">
      {/* node */}
      <span
        className={cn(
          "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border bg-paper",
          node
        )}
        aria-hidden
      >
        {filed ? <Check className="h-4 w-4" strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-current" />}
      </span>

      {/* content */}
      <div
        className={cn(
          "min-w-0 flex-1 rounded-xl border border-hairline bg-canvas/50 p-3 transition-colors hover:bg-sand/60",
          filed && "opacity-60"
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <div className="min-w-0">
            <div className={cn("truncate text-sm font-semibold text-ink", filed && "text-ink/55")}>
              {item.label[lang]}
            </div>
            <div className="mt-0.5 text-[0.72rem] text-ink/50">
              {t.due} · {shortDate(item.dueDate, lang)}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Badge tone={kind.tone}>{kind[lang]}</Badge>
            <CountdownChip filed={filed} ready={ready} days={days} t={t} />
          </div>
        </div>
      </div>
    </li>
  );
}

function CountdownChip({
  filed,
  ready,
  days,
  t,
}: {
  filed: boolean;
  ready: boolean;
  days: number;
  t: any;
}) {
  if (filed) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-ink/6 px-2.5 py-1 text-[0.72rem] font-medium text-ink/45">
        <Check className="h-3 w-3" strokeWidth={3} />
        {t.filedChip}
      </span>
    );
  }
  const tone = ready ? "bg-up/12 text-up" : days <= 14 ? "bg-warn/15 text-warn" : "bg-ink/6 text-ink/60";
  return (
    <span className={cn("readout rounded-full px-2.5 py-1 text-[0.72rem] font-semibold", tone)}>
      {t.inDays(days)}
    </span>
  );
}

function SummaryStat({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "warn" | "up" | "muted";
}) {
  const color = tone === "warn" ? "text-warn" : tone === "up" ? "text-up" : "text-ink/45";
  return (
    <div className="rounded-xl border border-hairline bg-canvas/50 px-2 py-3">
      <div className={cn("readout text-2xl", color)}>{value}</div>
      <div className="mt-0.5 text-[0.68rem] font-medium text-ink/50">{label}</div>
    </div>
  );
}
