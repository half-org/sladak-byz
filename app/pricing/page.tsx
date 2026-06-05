"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  FileText,
  Minus,
  Plug,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { Card, Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Slider } from "@/components/ui/Slider";
import { useLang } from "@/lib/i18n";
import {
  stagePlans,
  pricingModules,
  configuratorDefaults,
  txt,
  type Stage,
  type PricingModule,
} from "@/lib/mock";
import { money, num } from "@/lib/format";
import { cn } from "@/lib/utils";

/** seed < seriesA < scaleup — used to decide which modules are bundled free. */
const STAGE_ORDER: Record<Stage, number> = { seed: 0, seriesA: 1, scaleup: 2 };

/** A module is bundled free at/above its includedFrom stage. */
function isIncluded(mod: PricingModule, stage: Stage): boolean {
  if (mod.includedFrom === null) return false;
  return STAGE_ORDER[mod.includedFrom] <= STAGE_ORDER[stage];
}

const moduleByKey = Object.fromEntries(pricingModules.map((m) => [m.key, m])) as Record<
  string,
  PricingModule
>;

const DOC_THRESHOLD = 150; // documents/mo included before per-doc surcharge
const DOC_RATE = 1; // Kč per document above the threshold (bookkeeping throughput)
const ENTITY_RATE = 0.4; // each extra legal entity = 40% of the stage base price

export default function PricingPage() {
  const { lang } = useLang();

  // Selected stage drives both the highlighted plan card and the configurator.
  const [stage, setStage] = useState<Stage>("seriesA");

  // Configurator sliders
  const [docs, setDocs] = useState(configuratorDefaults.documentsPerMonth); // 220
  const [employees, setEmployees] = useState(configuratorDefaults.employees); // 14
  const [connectors, setConnectors] = useState(configuratorDefaults.connectors); // 5
  const [entities, setEntities] = useState(configuratorDefaults.entities); // 1

  // À-la-carte add-ons (keys of flat-price modules NOT bundled in the chosen stage)
  const [addOns, setAddOns] = useState<Set<string>>(new Set());

  const t = {
    en: {
      heroEyebrow: "Pricing",
      heroTitle: "Pricing that grows with you",
      heroSub:
        "Every line is on the table — base, per-seat and per-document, all in. No opaque quotes, no “contact sales to find out the number”. Pick your stage, drag the levers and watch the exact monthly figure update live.",
      plansEyebrow: "Stage plans",
      plansTitle: "Packaged for where you are",
      includes: "Includes",
      popular: "Most popular",
      mo: "mo",
      choose: "Use this stage",
      selected: "Configuring",
      cfgEyebrow: "Instant configurator",
      cfgTitle: "Build your exact monthly price",
      cfgSub: "Adjust your volumes and add-ons — the estimate recomputes on every change.",
      stage: "Your stage",
      volumes: "Your volumes",
      docs: "Documents / month",
      employees: "Employees",
      connectors: "Bank & tool connectors",
      entities: "Legal entities",
      addOns: "Modules",
      included: "Included",
      addOnHint: "Toggle extras on top of your bundle.",
      estimate: "Your monthly estimate",
      base: "stage base",
      itemized: "What's in that number",
      docOverage: "Document volume",
      docOverageUnit: "docs over",
      payrollLine: "Payroll",
      connectorsLine: "Connectors",
      entitiesLine: "Extra entities",
      perEmp: "employees",
      perConn: "connectors",
      total: "Estimated total",
      perMonth: "/ month",
      vatNote: "Indicative, ex-VAT. Final scope confirmed on your setup call.",
      cmpEyebrow: "Compare",
      cmpTitle: "What each stage includes",
      cmpModule: "Module",
      ctaTitle: "See your real number in 30 minutes",
      ctaSub:
        "Book a short setup call — we map your tools, confirm volumes and hand you the exact monthly price. No surprises later.",
      ctaButton: "Book a 30-min setup call",
      ctaSecondary: "Open the live demo",
    },
    cs: {
      heroEyebrow: "Ceník",
      heroTitle: "Ceník, který roste s vámi",
      heroSub:
        "Každá položka je vidět — základ, za uživatele i za doklad, vše v ceně. Žádné neprůhledné nabídky, žádné „pro cenu kontaktujte obchod“. Vyberte fázi, posuňte páčky a sledujte, jak se přesná měsíční částka mění naživo.",
      plansEyebrow: "Plány dle fáze",
      plansTitle: "Sestaveno podle toho, kde jste",
      includes: "Obsahuje",
      popular: "Nejoblíbenější",
      mo: "měs",
      choose: "Použít tuto fázi",
      selected: "Konfigurujete",
      cfgEyebrow: "Okamžitý konfigurátor",
      cfgTitle: "Sestavte si přesnou měsíční cenu",
      cfgSub: "Upravte objemy a doplňky — odhad se přepočítá při každé změně.",
      stage: "Vaše fáze",
      volumes: "Vaše objemy",
      docs: "Dokladů / měsíc",
      employees: "Zaměstnanci",
      connectors: "Konektory bank a nástrojů",
      entities: "Právní entity",
      addOns: "Moduly",
      included: "V ceně",
      addOnHint: "Zapněte doplňky nad rámec balíčku.",
      estimate: "Váš měsíční odhad",
      base: "základ fáze",
      itemized: "Co je v té částce",
      docOverage: "Objem dokladů",
      docOverageUnit: "dokladů nad",
      payrollLine: "Mzdy",
      connectorsLine: "Konektory",
      entitiesLine: "Další entity",
      perEmp: "zaměstnanců",
      perConn: "konektorů",
      total: "Odhadovaná cena",
      perMonth: "/ měsíc",
      vatNote: "Orientačně, bez DPH. Finální rozsah potvrdíme na zaváděcím hovoru.",
      cmpEyebrow: "Srovnání",
      cmpTitle: "Co každá fáze obsahuje",
      cmpModule: "Modul",
      ctaTitle: "Uvidíte své reálné číslo do 30 minut",
      ctaSub:
        "Domluvte si krátký zaváděcí hovor — namapujeme nástroje, potvrdíme objemy a předáme vám přesnou měsíční cenu. Žádná pozdější překvapení.",
      ctaButton: "Domluvit 30min zaváděcí hovor",
      ctaSecondary: "Otevřít živé demo",
    },
  }[lang];

  function chooseStage(next: Stage) {
    setStage(next);
    // Drop any add-ons now bundled free by the new stage.
    setAddOns((prev) => {
      const cleaned = new Set<string>();
      prev.forEach((k) => {
        if (!isIncluded(moduleByKey[k], next)) cleaned.add(k);
      });
      return cleaned;
    });
  }

  function toggleAddOn(key: string) {
    setAddOns((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  const plan = stagePlans.find((p) => p.stage === stage)!;

  // ---- Live price engine -------------------------------------------------
  const estimate = useMemo(() => {
    const lines: { key: string; label: string; detail?: string; amount: number }[] = [];

    // 1. Stage base
    lines.push({ key: "base", label: txt(plan.name, lang), detail: t.base, amount: plan.basePrice });

    // 2. Per-employee payroll (only when payroll isn't bundled in this stage)
    const payroll = moduleByKey["payroll"];
    if (!isIncluded(payroll, stage) && employees > 0) {
      lines.push({
        key: "payroll",
        label: t.payrollLine,
        detail: `${num(employees)} ${t.perEmp} × ${money(payroll.price)}`,
        amount: payroll.price * employees,
      });
    }

    // 3. Per-connector charge (only when connectors aren't bundled)
    const conn = moduleByKey["connectors"];
    if (!isIncluded(conn, stage) && connectors > 0) {
      lines.push({
        key: "connectors",
        label: t.connectorsLine,
        detail: `${num(connectors)} ${t.perConn} × ${money(conn.price)}`,
        amount: conn.price * connectors,
      });
    }

    // 4. Document-volume surcharge (bookkeeping throughput above the included tier)
    const overDocs = Math.max(0, docs - DOC_THRESHOLD);
    if (overDocs > 0) {
      lines.push({
        key: "docs",
        label: t.docOverage,
        detail: `${num(overDocs)} ${t.docOverageUnit} ${num(DOC_THRESHOLD)} × ${money(DOC_RATE)}`,
        amount: overDocs * DOC_RATE,
      });
    }

    // 5. Extra legal entities (consolidated multi-entity control)
    const extraEntities = Math.max(0, entities - 1);
    if (extraEntities > 0) {
      const perEntity = Math.round(plan.basePrice * ENTITY_RATE);
      lines.push({
        key: "entities",
        label: t.entitiesLine,
        detail: `${num(extraEntities)} × ${money(perEntity)}`,
        amount: extraEntities * perEntity,
      });
    }

    // 6. Toggled à-la-carte add-on modules (flat-price ones only)
    Array.from(addOns).forEach((key) => {
      const m = moduleByKey[key];
      if (!m || isIncluded(m, stage)) return;
      if (m.unit) return; // per-unit modules are billed via the volume lines above
      lines.push({ key: `addon-${key}`, label: txt(m.label, lang), amount: m.price });
    });

    const total = lines.reduce((s, l) => s + l.amount, 0);
    return { lines, total };
  }, [plan, stage, employees, connectors, docs, entities, addOns, lang, t]);

  // Split modules into "bundled in this stage" vs toggleable add-ons.
  const stageBundled = pricingModules.filter((m) => isIncluded(m, stage));
  const stageAddOns = pricingModules.filter((m) => !isIncluded(m, stage));

  return (
    <>
      <SiteHeader />

      {/* 1 — Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid-ink [background-size:38px_38px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -right-32 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-lime/20 blur-[120px]" />
        <div className="section py-16 text-center sm:py-20">
          <span className="chip border border-hairline bg-paper text-ink/70">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            {t.heroEyebrow}
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-[2.5rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/60">{t.heroSub}</p>
        </div>
      </section>

      {/* 2 — Stage plan cards */}
      <section className="section pb-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <Badge tone="forest" className="mb-3">
            {t.plansEyebrow}
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.plansTitle}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {stagePlans.map((p) => {
            const active = p.stage === stage;
            return (
              <div
                key={p.stage}
                className={cn(
                  "flex flex-col rounded-3xl border bg-paper p-6 transition-all",
                  p.popular ? "border-forest shadow-card-lg ring-1 ring-forest/20" : "border-hairline",
                  active && "ring-2 ring-forest/40"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-ink">{txt(p.name, lang)}</h3>
                  {p.popular && <Badge tone="lime">{t.popular}</Badge>}
                </div>
                <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-ink/55">
                  {txt(p.blurb, lang)}
                </p>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="readout text-3xl text-ink">{money(p.basePrice)}</span>
                  <span className="text-sm text-ink/45">/{t.mo}</span>
                </div>

                <div className="mt-5 border-t border-hairline pt-4">
                  <div className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-ink/45">
                    {t.includes}
                  </div>
                  <ul className="space-y-2">
                    {p.modules.map((key) => {
                      const m = moduleByKey[key];
                      if (!m) return null;
                      return (
                        <li key={key} className="flex items-start gap-2 text-sm text-ink/70">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" strokeWidth={2.5} />
                          {txt(m.label, lang)}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <button
                  onClick={() => chooseStage(p.stage)}
                  aria-pressed={active}
                  className={cn(
                    "mt-6 w-full py-2.5",
                    active ? "btn-dark" : p.popular ? "btn-primary" : "btn-ghost"
                  )}
                >
                  {active ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      {t.selected}
                    </>
                  ) : (
                    t.choose
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 — Interactive configurator */}
      <section className="section py-12">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <Badge tone="forest" className="mb-3">
            {t.cfgEyebrow}
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t.cfgTitle}
          </h2>
          <p className="mt-3 text-ink/55">{t.cfgSub}</p>
        </div>

        <Card className="p-0 shadow-card-lg">
          <div className="grid gap-0 lg:grid-cols-[1.5fr_1fr]">
            {/* Controls */}
            <div className="border-b border-hairline p-6 lg:border-b-0 lg:border-r">
              {/* Stage picker */}
              <Eyebrow>{t.stage}</Eyebrow>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {stagePlans.map((p) => {
                  const active = p.stage === stage;
                  return (
                    <button
                      key={p.stage}
                      onClick={() => chooseStage(p.stage)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-2xl border px-3 py-2.5 text-left transition-all",
                        active
                          ? "border-forest bg-forest/8 shadow-sm"
                          : "border-hairline bg-paper hover:border-forest/40"
                      )}
                    >
                      <div className="text-sm font-semibold text-ink">{txt(p.name, lang)}</div>
                      <div className="readout mt-0.5 text-xs text-ink/55">{money(p.basePrice)}</div>
                    </button>
                  );
                })}
              </div>

              {/* Sliders */}
              <div className="mt-7">
                <Eyebrow>{t.volumes}</Eyebrow>
                <div className="mt-4 space-y-6">
                  <SliderRow
                    icon={FileText}
                    label={t.docs}
                    value={num(docs)}
                    slider={
                      <Slider
                        ariaLabel={t.docs}
                        value={docs}
                        min={0}
                        max={1000}
                        step={20}
                        onChange={setDocs}
                      />
                    }
                  />
                  <SliderRow
                    icon={Users}
                    label={t.employees}
                    value={num(employees)}
                    slider={
                      <Slider
                        ariaLabel={t.employees}
                        value={employees}
                        min={0}
                        max={120}
                        step={1}
                        onChange={setEmployees}
                      />
                    }
                  />
                  <SliderRow
                    icon={Plug}
                    label={t.connectors}
                    value={num(connectors)}
                    slider={
                      <Slider
                        ariaLabel={t.connectors}
                        value={connectors}
                        min={0}
                        max={20}
                        step={1}
                        onChange={setConnectors}
                      />
                    }
                  />
                  <SliderRow
                    icon={Building2}
                    label={t.entities}
                    value={num(entities)}
                    slider={
                      <Slider
                        ariaLabel={t.entities}
                        value={entities}
                        min={1}
                        max={6}
                        step={1}
                        onChange={setEntities}
                      />
                    }
                  />
                </div>
              </div>

              {/* Module toggles */}
              <div className="mt-7">
                <div className="flex items-center justify-between gap-2">
                  <Eyebrow>{t.addOns}</Eyebrow>
                  <span className="text-[0.7rem] text-ink/45">{t.addOnHint}</span>
                </div>
                <div className="mt-3 space-y-2">
                  {stageBundled.map((m) => (
                    <div
                      key={m.key}
                      className="flex items-center gap-3 rounded-xl border border-hairline bg-canvas/60 p-3"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-forest/10 text-forest">
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-ink">
                          {txt(m.label, lang)}
                        </div>
                        <div className="truncate text-[0.72rem] text-ink/50">{txt(m.desc, lang)}</div>
                      </div>
                      <Badge tone="forest">{t.included}</Badge>
                    </div>
                  ))}

                  {stageAddOns.map((m) => {
                    const on = addOns.has(m.key);
                    const perUnit = !!m.unit;
                    return (
                      <button
                        key={m.key}
                        onClick={() => !perUnit && toggleAddOn(m.key)}
                        aria-pressed={on}
                        disabled={perUnit}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all",
                          perUnit
                            ? "cursor-default border-hairline bg-paper"
                            : on
                              ? "border-forest bg-forest/8 shadow-sm"
                              : "border-hairline bg-paper hover:border-forest/40"
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors",
                            on ? "bg-forest text-white" : "bg-ink/6 text-ink/40"
                          )}
                        >
                          {on ? (
                            <Check className="h-4 w-4" strokeWidth={2.5} />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-current" />
                          )}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-ink">
                            {txt(m.label, lang)}
                          </div>
                          <div className="truncate text-[0.72rem] text-ink/50">
                            {txt(m.desc, lang)}
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="readout text-sm text-ink">{money(m.price)}</div>
                          {m.unit && (
                            <div className="text-[0.66rem] text-ink/45">{txt(m.unit, lang)}</div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live price panel */}
            <div className="flex flex-col bg-ink-900 p-6 text-white lg:rounded-r-2xl">
              <Eyebrow className="text-lime">{t.estimate}</Eyebrow>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="readout text-[2.75rem] leading-none text-white">
                  {money(estimate.total)}
                </span>
              </div>
              <div className="mt-1 text-sm text-white/55">{t.perMonth}</div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-lime/90">
                  {t.itemized}
                </div>
                <ul className="space-y-2.5">
                  {estimate.lines.map((line) => (
                    <li key={line.key} className="flex items-start justify-between gap-3 text-sm">
                      <span className="min-w-0">
                        <span className="block text-white/85">{line.label}</span>
                        {line.detail && (
                          <span className="block text-[0.72rem] text-white/45">{line.detail}</span>
                        )}
                      </span>
                      <span className="readout shrink-0 text-white">{money(line.amount)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-display text-sm font-semibold text-white">{t.total}</span>
                <span className="readout text-2xl text-lime">{money(estimate.total)}</span>
              </div>

              <p className="mt-4 text-[0.72rem] leading-relaxed text-white/45">{t.vatNote}</p>

              <Link href="/app" className="btn-accent mt-6 w-full py-3 text-base">
                {t.ctaSecondary}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Card>
      </section>

      {/* 4 — Comparison table */}
      <section className="bg-sand/40 py-16">
        <div className="section">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <Badge tone="forest" className="mb-3">
              {t.cmpEyebrow}
            </Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {t.cmpTitle}
            </h2>
          </div>

          <Card className="overflow-x-auto p-0">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-hairline">
                  <th className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-ink/45">
                    {t.cmpModule}
                  </th>
                  {stagePlans.map((p) => (
                    <th
                      key={p.stage}
                      className={cn(
                        "px-4 py-3.5 text-center font-display text-sm font-bold text-ink",
                        p.stage === stage && "bg-forest/5"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {txt(p.name, lang)}
                        {p.popular && <Badge tone="lime">{t.popular}</Badge>}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pricingModules.map((m) => (
                  <tr key={m.key} className="border-b border-hairline last:border-0 hover:bg-sand/40">
                    <td className="px-4 py-3">
                      <div className="font-medium text-ink">{txt(m.label, lang)}</div>
                      <div className="text-[0.72rem] text-ink/50">{txt(m.desc, lang)}</div>
                    </td>
                    {stagePlans.map((p) => {
                      const has = p.modules.includes(m.key);
                      return (
                        <td
                          key={p.stage}
                          className={cn("px-4 py-3 text-center", p.stage === stage && "bg-forest/5")}
                        >
                          {has ? (
                            <Check
                              className="mx-auto h-5 w-5 text-forest"
                              strokeWidth={2.5}
                              aria-label="Included"
                            />
                          ) : (
                            <Minus className="mx-auto h-4 w-4 text-ink/20" aria-label="Not included" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </section>

      {/* 5 — CTA band */}
      <section className="section py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 px-8 py-16 text-center text-white sm:px-16">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-forest/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-lime/20 blur-3xl" />
          <div className="relative">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-lime/15 text-lime">
              <CalendarClock className="h-6 w-6" />
            </span>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
              {t.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/60">{t.ctaSub}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/app" className="btn-accent px-6 py-3 text-base">
                {t.ctaButton}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/app"
                className="btn px-6 py-3 text-base text-white ring-1 ring-white/20 hover:bg-white/10"
              >
                {t.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

/** One labelled slider row inside the configurator. */
function SliderRow({
  icon: Icon,
  label,
  value,
  slider,
}: {
  icon: any;
  label: string;
  value: string;
  slider: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-medium text-ink/75">
          <Icon className="h-4 w-4 text-forest" />
          {label}
        </span>
        <span className="readout text-sm text-ink">{value}</span>
      </div>
      {slider}
    </div>
  );
}
