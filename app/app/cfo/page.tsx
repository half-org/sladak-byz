"use client";

import { useState } from "react";
import {
  Calendar,
  Check,
  Circle,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  ShieldAlert,
  ArrowUpRight,
} from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { Card, CardTitle, Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { KpiCard } from "@/components/ui/KpiCard";
import { Progress } from "@/components/ui/Progress";
import { Avatar } from "@/components/ui/Avatar";
import { useLang } from "@/lib/i18n";
import { cfoProfile, cfoInsights, fundraiseChecklist, kpis, type CfoInsight } from "@/lib/mock";
import { shortDate, daysUntil, months as fmtMonths } from "@/lib/format";
import { cn } from "@/lib/utils";

type Severity = CfoInsight["severity"];

const SEVERITY_META: Record<
  Severity,
  { icon: any; tone: "up" | "warn" | "down"; en: string; cs: string }
> = {
  positive: { icon: TrendingUp, tone: "up", en: "On track", cs: "Daří se" },
  watch: { icon: AlertTriangle, tone: "warn", en: "Watch", cs: "Sledovat" },
  risk: { icon: ShieldAlert, tone: "down", en: "Needs action", cs: "Vyžaduje akci" },
};

const BOARD_KEYS = ["mrr", "runway", "grossMargin"] as const;

export default function CfoPage() {
  const { lang } = useLang();
  const [checklist, setChecklist] = useState(fundraiseChecklist);

  const t = {
    en: {
      title: "CFO workspace",
      sub: "A senior CFO inside your cockpit — reading every number, flagging what matters, and getting you raise-ready.",
      book: "Book CFO time",
      bookShort: "Book time",
      hoursUsed: "h used this month",
      nextCall: "Next call",
      insights: "What your CFO sees",
      insightsSub: "Reviewed against this month's actuals.",
      fundraise: "Fundraise readiness",
      ready: "ready",
      done: "Done",
      todo: "To do",
      discuss: "Discuss with CFO",
    },
    cs: {
      title: "CFO prostor",
      sub: "Zkušený CFO přímo ve vašem cockpitu — čte každé číslo, upozorní na podstatné a připraví vás na investici.",
      book: "Rezervovat čas CFO",
      bookShort: "Rezervovat čas",
      hoursUsed: "h využito tento měsíc",
      nextCall: "Příští hovor",
      insights: "Co váš CFO vidí",
      insightsSub: "Porovnáno se skutečností tohoto měsíce.",
      fundraise: "Připravenost na fundraise",
      ready: "připraveno",
      done: "Hotovo",
      todo: "Zbývá",
      discuss: "Probrat s CFO",
    },
  }[lang];

  const hoursPct = (cfoProfile.hoursUsed / cfoProfile.hoursIncluded) * 100;
  const callDays = daysUntil(cfoProfile.nextCall);

  const doneCount = checklist.filter((i) => i.done).length;
  const totalCount = checklist.length;
  const checklistPct = (doneCount / totalCount) * 100;

  const boardKpis = BOARD_KEYS.map((k) => kpis.find((kpi) => kpi.key === k)).filter(
    (k): k is NonNullable<typeof k> => Boolean(k)
  );

  // Risk first, then watch, then positive — keeps urgent items at the top.
  const order: Record<Severity, number> = { risk: 0, watch: 1, positive: 2 };
  const sortedInsights = [...cfoInsights].sort((a, b) => order[a.severity] - order[b.severity]);

  function toggle(id: string) {
    setChecklist((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done } : i)));
  }

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <button className="btn-primary px-4 py-2">
            <Calendar className="h-4 w-4" />
            {t.book}
          </button>
        }
      />

      {/* Board metrics strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {boardKpis.map((k) => (
          <KpiCard key={k.key} kpi={k} accent={k.key === "runway"} />
        ))}
      </div>

      {/* Main grid: insights (left) + profile & checklist (right) */}
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_1fr]">
        {/* Insights column */}
        <div className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3 px-1">
            <div>
              <Eyebrow>{t.insights}</Eyebrow>
              <p className="mt-1 text-sm text-ink/55">{t.insightsSub}</p>
            </div>
            <Sparkles className="h-4 w-4 shrink-0 text-forest-400" aria-hidden />
          </div>

          {sortedInsights.map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              lang={lang}
              severityWord={SEVERITY_META[insight.severity][lang]}
              discussLabel={t.discuss}
            />
          ))}
        </div>

        {/* Right column: CFO profile + checklist */}
        <div className="flex flex-col gap-3">
          {/* CFO profile */}
          <Card className="bg-ink-900 text-white">
            <div className="flex items-center gap-3">
              <Avatar mark={cfoProfile.mark} size="lg" color="#0B5D4E" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  {cfoProfile.name}
                </div>
                <div className="text-xs font-medium text-lime">{cfoProfile.title[lang]}</div>
              </div>
            </div>

            <p className="mt-3 text-[0.82rem] leading-relaxed text-white/60">
              {cfoProfile.bio[lang]}
            </p>

            {/* Hours usage */}
            <div className="mt-4">
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="text-[0.72rem] text-white/55">
                  <span className="readout text-white">{fmtMonths(cfoProfile.hoursUsed)}</span>
                  {" / "}
                  <span className="readout text-white/70">{cfoProfile.hoursIncluded}</span> {t.hoursUsed}
                </span>
                <span className="readout text-xs text-lime">{Math.round(hoursPct)}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/12">
                <div
                  className="h-full rounded-full bg-lime transition-[width] duration-500"
                  style={{ width: `${Math.max(0, Math.min(100, hoursPct))}%` }}
                />
              </div>
            </div>

            {/* Next call */}
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/8 p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-lime/15 text-lime">
                <Calendar className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[0.7rem] uppercase tracking-wide text-white/45">{t.nextCall}</div>
                <div className="readout text-sm text-white">
                  {shortDate(cfoProfile.nextCall, lang)}
                  {callDays > 0 && <span className="ml-1.5 text-white/45">· {callDays}d</span>}
                </div>
              </div>
            </div>

            <button className="btn-accent mt-4 w-full py-2.5">
              <Calendar className="h-4 w-4" />
              {t.bookShort}
            </button>
          </Card>

          {/* Fundraise readiness checklist */}
          <Card>
            <CardTitle
              right={
                <span className="readout text-sm text-ink/60">
                  {doneCount} / {totalCount} {t.ready}
                </span>
              }
            >
              {t.fundraise}
            </CardTitle>

            <Progress value={checklistPct} tone={checklistPct === 100 ? "lime" : "forest"} />

            <ul className="mt-4 space-y-1">
              {checklist.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => toggle(item.id)}
                    aria-pressed={item.done}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors hover:bg-sand/60",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
                    )}
                  >
                    {item.done ? (
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-lime">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink/25">
                        <Circle className="h-5 w-5" strokeWidth={2} />
                      </span>
                    )}
                    <span
                      className={cn(
                        "flex-1 text-sm transition-colors",
                        item.done
                          ? "text-ink/45 line-through decoration-ink/20"
                          : "font-medium text-ink"
                      )}
                    >
                      {item.label[lang]}
                    </span>
                    <Badge tone={item.done ? "up" : "neutral"}>{item.done ? t.done : t.todo}</Badge>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}

function InsightCard({
  insight,
  lang,
  severityWord,
  discussLabel,
}: {
  insight: CfoInsight;
  lang: "en" | "cs";
  severityWord: string;
  discussLabel: string;
}) {
  const meta = SEVERITY_META[insight.severity];
  const Icon = meta.icon;
  const isRisk = insight.severity === "risk";

  return (
    <Card
      className={cn(
        "transition-shadow",
        isRisk && "border-down/30 shadow-card-lg ring-1 ring-down/10"
      )}
    >
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
            meta.tone === "up" && "bg-up/12 text-up",
            meta.tone === "warn" && "bg-warn/15 text-warn",
            meta.tone === "down" && "bg-down/12 text-down"
          )}
        >
          <Icon className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Eyebrow
              className={cn(
                meta.tone === "up" && "text-up",
                meta.tone === "warn" && "text-warn",
                meta.tone === "down" && "text-down"
              )}
            >
              {severityWord}
            </Eyebrow>
            {insight.metric && <Badge tone={meta.tone}>{insight.metric}</Badge>}
          </div>

          <h4 className="mt-1 font-display text-base font-bold tracking-tight text-ink">
            {insight.title[lang]}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{insight.body[lang]}</p>

          {isRisk && (
            <button className="btn-dark mt-3 px-3.5 py-2 text-xs">
              {discussLabel}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
