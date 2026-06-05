"use client";

import { useMemo, useState } from "react";
import { Infinity as InfinityIcon, RotateCcw, TrendingUp, Users, Wallet, Banknote } from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { RunwayChart } from "@/components/cockpit/RunwayChart";
import { Card, Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slider } from "@/components/ui/Slider";
import { useLang } from "@/lib/i18n";
import { runwayBase, projectRunway, scenarios, type RunwayInputs } from "@/lib/mock";
import { money, moneyCompact, pct } from "@/lib/format";
import { cn } from "@/lib/utils";

export default function RunwayPage() {
  const { lang } = useLang();
  const [inputs, setInputs] = useState<RunwayInputs>({ ...runwayBase });
  const [active, setActive] = useState("base");

  const result = useMemo(() => projectRunway(inputs), [inputs]);
  const hitZero = result.points.some((p) => p.cash <= 0);

  const t = {
    en: {
      title: "Runway & cash-flow",
      sub: "Move the levers to see how hiring, growth and a raise reshape your cash curve — instantly.",
      reset: "Reset",
      scenarios: "Scenarios",
      levers: "Your levers",
      growth: "Monthly revenue growth",
      hires: "New hires",
      opex: "Monthly opex",
      raise: "One-off raise",
      runway: "Runway",
      months: "months",
      defaultAlive: "Default alive",
      survives: "Survives horizon",
      endCash: "Cash in 24 months",
      breakeven: "Break-even",
      month: "Month",
      none: "Not within 24 mo",
      curve: "Projected cash position",
      perHire: "per hire / mo",
      assume: "Starting from",
      cash: "cash",
      mrr: "MRR",
    },
    cs: {
      title: "Runway a cash-flow",
      sub: "Posuňte páčky a okamžitě uvidíte, jak nábor, růst a investice mění vaši hotovostní křivku.",
      reset: "Reset",
      scenarios: "Scénáře",
      levers: "Vaše páčky",
      growth: "Měsíční růst tržeb",
      hires: "Nové nábory",
      opex: "Měsíční náklady",
      raise: "Jednorázová investice",
      runway: "Runway",
      months: "měsíců",
      defaultAlive: "Soběstačné",
      survives: "Přežije horizont",
      endCash: "Hotovost za 24 měsíců",
      breakeven: "Bod zvratu",
      month: "Měsíc",
      none: "Ne do 24 měs.",
      curve: "Predikce hotovostní pozice",
      perHire: "na nábor / měs.",
      assume: "Výchozí stav",
      cash: "hotovost",
      mrr: "MRR",
    },
  }[lang];

  function patch(p: Partial<RunwayInputs>, scenarioId = "custom") {
    setInputs((prev) => ({ ...prev, ...p }));
    setActive(scenarioId);
  }
  function applyScenario(id: string, p: Partial<RunwayInputs>) {
    setInputs({ ...runwayBase, ...p });
    setActive(id);
  }
  function reset() {
    setInputs({ ...runwayBase });
    setActive("base");
  }

  const runwayDisplay = result.defaultAlive
    ? { value: "∞", icon: true, badge: t.defaultAlive, tone: "lime" as const }
    : hitZero
      ? { value: `${result.runwayMonths}`, sub: t.months, tone: result.runwayMonths < 9 ? ("down" as const) : ("forest" as const) }
      : { value: "24+", sub: t.months, badge: t.survives, tone: "forest" as const };

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <button onClick={reset} className="btn-ghost px-4 py-2">
            <RotateCcw className="h-4 w-4" />
            {t.reset}
          </button>
        }
      />

      {/* Scenario presets */}
      <div className="mb-3 flex flex-wrap gap-2">
        {scenarios.map((s) => (
          <button
            key={s.id}
            onClick={() => applyScenario(s.id, s.patch)}
            className={cn(
              "rounded-2xl border px-4 py-2.5 text-left transition-all",
              active === s.id
                ? "border-forest bg-forest/8 shadow-sm"
                : "border-hairline bg-paper hover:border-forest/40"
            )}
          >
            <div className="text-sm font-semibold text-ink">{s.label[lang]}</div>
            <div className="text-[0.72rem] text-ink/50">{s.desc[lang]}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-3 lg:grid-cols-[340px_1fr]">
        {/* Levers */}
        <Card>
          <Eyebrow>{t.levers}</Eyebrow>
          <div className="mt-4 space-y-6">
            <Lever
              icon={TrendingUp}
              label={t.growth}
              value={pct(inputs.revenueGrowthPct)}
              slider={
                <Slider
                  ariaLabel={t.growth}
                  value={inputs.revenueGrowthPct}
                  min={0}
                  max={14}
                  step={0.5}
                  onChange={(v) => patch({ revenueGrowthPct: v })}
                />
              }
            />
            <Lever
              icon={Users}
              label={t.hires}
              value={`+${inputs.newHires}`}
              hint={`${moneyCompact(inputs.costPerHire)} ${t.perHire}`}
              slider={
                <Slider
                  ariaLabel={t.hires}
                  value={inputs.newHires}
                  min={0}
                  max={12}
                  step={1}
                  onChange={(v) => patch({ newHires: v })}
                />
              }
            />
            <Lever
              icon={Wallet}
              label={t.opex}
              value={money(inputs.monthlyOpex)}
              slider={
                <Slider
                  ariaLabel={t.opex}
                  value={inputs.monthlyOpex}
                  min={Math.round(runwayBase.monthlyOpex * 0.6)}
                  max={Math.round(runwayBase.monthlyOpex * 1.5)}
                  step={25_000}
                  onChange={(v) => patch({ monthlyOpex: v })}
                />
              }
            />
            <Lever
              icon={Banknote}
              label={t.raise}
              value={inputs.newRaise > 0 ? `+${moneyCompact(inputs.newRaise)}` : "—"}
              slider={
                <Slider
                  ariaLabel={t.raise}
                  value={inputs.newRaise}
                  min={0}
                  max={60_000_000}
                  step={1_000_000}
                  onChange={(v) => patch({ newRaise: v })}
                />
              }
            />
          </div>

          <div className="mt-6 rounded-xl bg-canvas/70 p-3 text-xs text-ink/55">
            {t.assume}: <span className="readout text-ink/80">{moneyCompact(inputs.startingCash)}</span> {t.cash} ·{" "}
            <span className="readout text-ink/80">{moneyCompact(inputs.monthlyRevenue)}</span> {t.mrr}
          </div>
        </Card>

        {/* Outputs + chart */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {/* Runway headline */}
            <Card className="bg-ink-900 text-white sm:col-span-1">
              <Eyebrow className="text-lime">{t.runway}</Eyebrow>
              <div className="mt-2 flex items-end gap-2">
                {runwayDisplay.icon ? (
                  <InfinityIcon className="h-10 w-10 text-lime" strokeWidth={2.2} />
                ) : (
                  <span className="readout text-4xl text-white">{runwayDisplay.value}</span>
                )}
                {runwayDisplay.sub && <span className="mb-1 text-sm text-white/55">{runwayDisplay.sub}</span>}
              </div>
              {runwayDisplay.badge && (
                <Badge tone={runwayDisplay.tone === "lime" ? "lime" : "up"} className="mt-2">
                  {runwayDisplay.badge}
                </Badge>
              )}
            </Card>

            <Card>
              <Eyebrow>{t.endCash}</Eyebrow>
              <div className={cn("readout mt-2 text-2xl", result.endCash < 0 ? "text-down" : "text-ink")}>
                {moneyCompact(result.endCash)}
              </div>
            </Card>

            <Card>
              <Eyebrow>{t.breakeven}</Eyebrow>
              <div className="readout mt-2 text-2xl text-ink">
                {result.breakEvenMonth !== null ? `${t.month} ${result.breakEvenMonth}` : <span className="text-base text-ink/45">{t.none}</span>}
              </div>
            </Card>
          </div>

          <Card>
            <Eyebrow>{t.curve}</Eyebrow>
            <div className="mt-3">
              <RunwayChart
                points={result.points}
                runwayMonths={result.runwayMonths}
                hitZero={hitZero}
                lang={lang}
                height={300}
              />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}

function Lever({
  icon: Icon,
  label,
  value,
  hint,
  slider,
}: {
  icon: any;
  label: string;
  value: string;
  hint?: string;
  slider: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-ink/75">
          <Icon className="h-4 w-4 text-forest" />
          {label}
        </span>
        <span className="readout text-sm text-ink">{value}</span>
      </div>
      {slider}
      {hint && <div className="mt-1.5 text-[0.7rem] text-ink/45">{hint}</div>}
    </div>
  );
}
