"use client";

import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Check,
  Compass,
  LayoutGrid,
  Plug,
  ReceiptText,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { HeroPreview } from "@/components/marketing/HeroPreview";
import { Badge } from "@/components/ui/Badge";
import { useDict, useLang } from "@/lib/i18n";
import { stagePlans, txt } from "@/lib/mock";
import { money } from "@/lib/format";

const MARQUEE = ["Northwind", "Lumen", "Voltaic", "Káva & Co.", "Pulse", "Atlas", "Seedling", "Nordic", "Carvio", "Snug"];

export default function LandingPage() {
  const { lang } = useLang();
  const t = useDict(COPY);

  const features = [
    { icon: LayoutGrid, ...t.feat.dash, tag: t.tags.live },
    { icon: Banknote, ...t.feat.inbox, tag: t.tags.flow },
    { icon: TrendingUp, ...t.feat.runway, tag: t.tags.predict },
    { icon: ReceiptText, ...t.feat.tax },
    { icon: Compass, ...t.feat.cfo },
    { icon: Plug, ...t.feat.integrations },
  ];

  return (
    <>
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid-ink [background-size:38px_38px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <div className="absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-lime/20 blur-[120px]" />
        <div className="section grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="animate-fade-up">
            <span className="chip border border-hairline bg-paper text-ink/70">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              {t.hero.title1}{" "}
              <span className="relative whitespace-nowrap text-forest">
                {t.hero.title2}
                <span className="absolute -bottom-1 left-0 h-3 w-full -rotate-1 bg-lime/50" />
              </span>{" "}
              {t.hero.title3}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/60">{t.hero.sub}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/app" className="btn-primary px-5 py-3 text-base">
                {t.hero.cta1}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="btn-ghost px-5 py-3 text-base">
                {t.hero.cta2}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/50">
              {t.hero.bullets.map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-forest" strokeWidth={2.5} />
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <HeroPreview />
          </div>
        </div>

        {/* Logo marquee */}
        <div className="border-y border-hairline bg-paper/50 py-6">
          <p className="section mb-4 text-center text-xs font-medium uppercase tracking-[0.16em] text-ink/40">
            {t.trusted}
          </p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-12 pr-12">
              {[...MARQUEE, ...MARQUEE].map((n, i) => (
                <span key={i} className="font-display text-xl font-semibold tracking-tight text-ink/30">
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="section grid grid-cols-2 gap-4 py-14 sm:grid-cols-4">
        {t.stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="readout text-3xl text-forest sm:text-4xl">{s.value}</div>
            <div className="mt-1 text-sm text-ink/55">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Before / after */}
      <section id="why" className="bg-sand/40 py-20">
        <div className="section">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="forest" className="mb-3">{t.why.kicker}</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.why.title}</h2>
            <p className="mt-3 text-ink/55">{t.why.sub}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-hairline bg-paper p-6">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold text-ink/70">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-down/10 text-down"><X className="h-4 w-4" strokeWidth={2.5} /></span>
                {t.why.beforeTitle}
              </h3>
              <ul className="space-y-3">
                {t.why.before.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink/60">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-down/70" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-forest/30 bg-ink-900 p-6 text-white shadow-card-lg">
              <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-lime/20 text-lime"><Check className="h-4 w-4" strokeWidth={2.5} /></span>
                {t.why.afterTitle}
              </h3>
              <ul className="space-y-3">
                {t.why.after.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-white/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" strokeWidth={2.5} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product bento */}
      <section id="product" className="section py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge tone="forest" className="mb-3">{t.product.kicker}</Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.product.title}</h2>
          <p className="mt-3 text-ink/55">{t.product.sub}</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                href="/app"
                className="group relative flex flex-col rounded-3xl border border-hairline bg-paper p-6 transition-all hover:-translate-y-0.5 hover:border-forest/40 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest/8 text-forest">
                    <Icon className="h-5 w-5" />
                  </span>
                  {"tag" in f && f.tag && <Badge tone="lime">{f.tag}</Badge>}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">{f.title}</h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink/55">{f.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest opacity-0 transition-opacity group-hover:opacity-100">
                  {t.product.open} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="bg-sand/40 py-20">
        <div className="section">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="forest" className="mb-3">{t.pricing.kicker}</Badge>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{t.pricing.title}</h2>
            <p className="mt-3 text-ink/55">{t.pricing.sub}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
            {stagePlans.map((plan) => (
              <div
                key={plan.stage}
                className={`flex flex-col rounded-3xl border p-6 ${
                  plan.popular ? "border-forest bg-paper shadow-card-lg ring-1 ring-forest/20" : "border-hairline bg-paper"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-ink">{txt(plan.name, lang)}</h3>
                  {plan.popular && <Badge tone="lime">{t.pricing.popular}</Badge>}
                </div>
                <p className="mt-2 min-h-10 text-sm text-ink/55">{txt(plan.blurb, lang)}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="readout text-3xl text-ink">{money(plan.basePrice)}</span>
                  <span className="text-sm text-ink/45">/{t.pricing.mo}</span>
                </div>
                <Link
                  href="/pricing"
                  className={`mt-5 ${plan.popular ? "btn-primary" : "btn-ghost"} w-full py-2.5`}
                >
                  {t.pricing.configure}
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
              {t.pricing.build} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section py-20">
        <figure className="mx-auto max-w-3xl text-center">
          <Sparkles className="mx-auto h-7 w-7 text-lime" />
          <blockquote className="mt-5 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
            “{t.quote.text}”
          </blockquote>
          <figcaption className="mt-6 flex items-center justify-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-forest font-display font-bold text-white">JM</span>
            <span className="text-left">
              <span className="block font-semibold text-ink">{t.quote.name}</span>
              <span className="block text-sm text-ink/50">{t.quote.role}</span>
            </span>
          </figcaption>
        </figure>
      </section>

      {/* CTA band */}
      <section className="section pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 px-8 py-16 text-center text-white sm:px-16">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-forest/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-lime/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.cta.title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/60">{t.cta.sub}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/app" className="btn-accent px-6 py-3 text-base">
                {t.cta.button}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="btn px-6 py-3 text-base text-white ring-1 ring-white/20 hover:bg-white/10">
                {t.cta.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

const COPY = {
  en: {
    trusted: "Trusted by founders at fast-growing startups & scaleups",
    hero: {
      eyebrow: "The finance cockpit for startups & scaleups",
      title1: "Your whole",
      title2: "finance department",
      title3: "in one cockpit.",
      sub: "Finora unifies bookkeeping, approvals, live reporting, tax and a fractional CFO — fed by your bank, Stripe and tools in real time. No more five logins, stale spreadsheets or quarterly surprises.",
      cta1: "Open the live demo",
      cta2: "See pricing",
      bullets: ["Live in 2 weeks", "No vendor lock-in", "Mock-data demo"],
    },
    stats: [
      { value: "150+", label: "founders on Finora" },
      { value: "100k+", label: "documents automated / mo" },
      { value: "40–80%", label: "less time on finance ops" },
      { value: "24/7", label: "live data access" },
    ],
    why: {
      kicker: "Why Finora",
      title: "Finance shouldn't feel like detective work",
      sub: "Most startups run finance across a patchwork of tools. Finora replaces the patchwork.",
      beforeTitle: "Without Finora",
      afterTitle: "With Finora",
      before: [
        "Five logins for accounting, banking, payroll, BI and tax",
        "Spreadsheets that are stale the moment you open them",
        "You learn last month's numbers three weeks late",
        "A tax bill that surprises you every spring",
        "No idea what hiring two engineers does to runway",
      ],
      after: [
        "One cockpit for the entire finance function",
        "Live numbers synced from your bank, Stripe and tools",
        "Invoices approved and paid in two taps",
        "A continuous tax estimate — zero surprises",
        "Drag a slider and watch your runway change",
      ],
    },
    product: {
      kicker: "The product",
      title: "Everything finance, in one place",
      sub: "Six connected modules that turn raw transactions into decisions.",
      open: "Open in demo",
    },
    tags: { live: "Live", flow: "Automated", predict: "Predictive" },
    feat: {
      dash: { title: "Live finance dashboard", desc: "Investor-grade revenue, burn, margin and cash — refreshed in real time, readable on your phone." },
      inbox: { title: "Document-to-payment", desc: "Invoices flow in, get an AI 4-eyes check, then become a single bulk bank payment. Two taps." },
      runway: { title: "Runway & cash-flow", desc: "Move sliders for hiring, growth and a raise — and watch your cash curve redraw instantly." },
      tax: { title: "Tax & VAT/OSS", desc: "A continuous corporate-tax estimate plus VAT, OSS and a deadline calendar that never lapses." },
      cfo: { title: "Fractional CFO", desc: "A senior CFO in your cockpit: insights, fundraise readiness and hours on tap when you need them." },
      integrations: { title: "Integrations", desc: "Stripe, Shopify, Revolut, your bank and ERP — one connector map, no vendor lock-in." },
    },
    pricing: {
      kicker: "Pricing",
      title: "Packaged for your stage",
      sub: "Transparent plans that grow from your first invoice to multi-entity scale.",
      popular: "Most popular",
      mo: "mo",
      configure: "Choose plan",
      build: "Build your own with the configurator",
    },
    quote: {
      text: "Finally a finance setup a CEO actually understands. The runway slider alone has changed how we plan every board meeting.",
      name: "Jana Marešová",
      role: "Co-founder & CEO, Northwind Labs",
    },
    cta: {
      title: "Your finance cockpit, from day one.",
      sub: "Explore the full demo with mock data — dashboards, approvals and runway, in English or Czech.",
      button: "Launch the demo",
      secondary: "Configure a plan",
    },
  },
  cs: {
    trusted: "Důvěřují nám zakladatelé rychle rostoucích startupů a scaleupů",
    hero: {
      eyebrow: "Finanční kokpit pro startupy a scaleupy",
      title1: "Celé vaše",
      title2: "finanční oddělení",
      title3: "v jednom kokpitu.",
      sub: "Finora spojuje účetnictví, schvalování, živý reporting, daně a CFO na míru — napájeno z banky, Stripe a vašich nástrojů v reálném čase. Konec pěti přihlášení, zastaralých tabulek a čtvrtletních překvapení.",
      cta1: "Otevřít živé demo",
      cta2: "Zobrazit ceník",
      bullets: ["Spuštění do 2 týdnů", "Bez vendor locku", "Demo na ukázkových datech"],
    },
    stats: [
      { value: "150+", label: "zakladatelů na Finora" },
      { value: "100k+", label: "dokumentů měsíčně" },
      { value: "40–80 %", label: "méně času na finance" },
      { value: "24/7", label: "živý přístup k datům" },
    ],
    why: {
      kicker: "Proč Finora",
      title: "Finance nemají být detektivka",
      sub: "Většina startupů řídí finance přes změť nástrojů. Finora tu změť nahradí.",
      beforeTitle: "Bez Finory",
      afterTitle: "S Finorou",
      before: [
        "Pět přihlášení pro účetnictví, banku, mzdy, BI a daně",
        "Tabulky, které jsou zastaralé hned po otevření",
        "Čísla minulého měsíce se dozvíte se třítýdenním zpožděním",
        "Daňový účet, který vás každé jaro překvapí",
        "Netušíte, co s runwayem udělá nábor dvou inženýrů",
      ],
      after: [
        "Jeden kokpit pro celé finanční oddělení",
        "Živá čísla synchronizovaná z banky, Stripe a nástrojů",
        "Faktury schválené a zaplacené na dvě kliknutí",
        "Průběžný odhad daně — nula překvapení",
        "Posuňte páčku a sledujte, jak se runway mění",
      ],
    },
    product: {
      kicker: "Produkt",
      title: "Všechny finance na jednom místě",
      sub: "Šest propojených modulů, které z transakcí dělají rozhodnutí.",
      open: "Otevřít v demu",
    },
    tags: { live: "Živě", flow: "Automaticky", predict: "Predikce" },
    feat: {
      dash: { title: "Živý finanční dashboard", desc: "Tržby, spalování, marže a hotovost na úrovni investorů — v reálném čase, čitelné i v mobilu." },
      inbox: { title: "Od dokladu k platbě", desc: "Faktury přitečou, projdou AI kontrolou čtyř očí a stanou se jednou hromadnou platbou. Dvě kliknutí." },
      runway: { title: "Runway a cash-flow", desc: "Posuňte páčky náboru, růstu a investice — a sledujte, jak se hotovostní křivka okamžitě překreslí." },
      tax: { title: "Daně a DPH/OSS", desc: "Průběžný odhad daně z příjmů plus DPH, OSS a kalendář termínů, který nikdy nepropásnete." },
      cfo: { title: "CFO na míru", desc: "Seniorní CFO ve vašem kokpitu: postřehy, připravenost na fundraising a hodiny, když je potřebujete." },
      integrations: { title: "Integrace", desc: "Stripe, Shopify, Revolut, vaše banka a ERP — jedna mapa konektorů, bez vendor locku." },
    },
    pricing: {
      kicker: "Ceník",
      title: "Sestaveno pro vaši fázi",
      sub: "Transparentní plány, které rostou od první faktury po více entit.",
      popular: "Nejoblíbenější",
      mo: "měs",
      configure: "Vybrat plán",
      build: "Sestavte si vlastní v konfigurátoru",
    },
    quote: {
      text: "Konečně finance, kterým CEO opravdu rozumí. Jen ta páčka na runway změnila, jak plánujeme každou poradu boardu.",
      name: "Jana Marešová",
      role: "Spoluzakladatelka a CEO, Northwind Labs",
    },
    cta: {
      title: "Váš finanční kokpit, hned od prvního dne.",
      sub: "Prozkoumejte kompletní demo s ukázkovými daty — dashboardy, schvalování a runway, česky i anglicky.",
      button: "Spustit demo",
      secondary: "Sestavit plán",
    },
  },
};
