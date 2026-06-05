"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Plug, RefreshCw, Settings2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLang } from "@/lib/i18n";
import { integrations, integrationStats, type Integration } from "@/lib/mock";
import { num } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_META: Record<
  Integration["status"],
  { tone: "up" | "info" | "neutral"; en: string; cs: string; dot: boolean; pulse: boolean }
> = {
  connected: { tone: "up", en: "Connected", cs: "Připojeno", dot: true, pulse: false },
  syncing: { tone: "info", en: "Syncing", cs: "Synchronizace", dot: false, pulse: true },
  available: { tone: "neutral", en: "Available", cs: "K dispozici", dot: false, pulse: false },
};

export default function IntegrationsPage() {
  const { lang } = useLang();
  const [filter, setFilter] = useState<string>("all");

  const t = {
    en: {
      title: "Integrations",
      sub: "Connect your bank, payments and tools — one map, no vendor lock-in.",
      browse: "Browse all",
      lockIn: "No vendor lock-in",
      lockInBody: "Disconnect any source in one click — your data stays exportable.",
      connected: "Connected",
      syncing: "Syncing",
      available: "Available to add",
      all: "All",
      manage: "Manage",
      connect: "Connect",
      flow: "sources",
      flowMid: "Finora",
      flowEnd: "your ledger",
      flowHint: "Everything reconciles into one ledger, in real time.",
      lastSync: "Last sync",
      empty: "No connectors in this category yet.",
    },
    cs: {
      title: "Integrace",
      sub: "Propojte banku, platby a nástroje — jedna mapa, bez vendor locku.",
      browse: "Procházet vše",
      lockIn: "Bez vendor locku",
      lockInBody: "Odpojte jakýkoli zdroj na jedno kliknutí — vaše data zůstávají exportovatelná.",
      connected: "Připojeno",
      syncing: "Synchronizace",
      available: "K přidání",
      all: "Vše",
      manage: "Spravovat",
      connect: "Připojit",
      flow: "zdrojů",
      flowMid: "Finora",
      flowEnd: "vaše účetnictví",
      flowHint: "Vše se v reálném čase srovná do jednoho účetnictví.",
      lastSync: "Poslední synchronizace",
      empty: "V této kategorii zatím nejsou žádné konektory.",
    },
  }[lang];

  const availableCount = integrationStats.total - integrationStats.connected - integrationStats.syncing;
  const activeSources = integrationStats.connected + integrationStats.syncing;

  // Unique categories keyed by category.en (stable), displayed via category[lang].
  const categories = useMemo(() => {
    const seen = new Map<string, Integration["category"]>();
    for (const it of integrations) {
      if (!seen.has(it.category.en)) seen.set(it.category.en, it.category);
    }
    return Array.from(seen.entries()).map(([key, cat]) => ({ key, label: cat }));
  }, []);

  const filtered =
    filter === "all" ? integrations : integrations.filter((it) => it.category.en === filter);

  const stats = [
    { key: "connected", label: t.connected, value: integrationStats.connected, tone: "text-up" },
    { key: "syncing", label: t.syncing, value: integrationStats.syncing, tone: "text-info" },
    { key: "available", label: t.available, value: availableCount, tone: "text-ink" },
  ];

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <button className="btn-ghost px-4 py-2">
            <Plug className="h-4 w-4" />
            {t.browse}
          </button>
        }
      />

      {/* Stats row + lock-in assurance */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
        {stats.map((s) => (
          <Card key={s.key} className="p-4">
            <div className="text-xs font-medium text-ink/55">{s.label}</div>
            <div className={cn("readout mt-1 text-2xl", s.tone)}>{num(s.value)}</div>
          </Card>
        ))}
        <Card className="flex items-center gap-3 bg-ink-900 p-4 text-white sm:col-span-2 lg:col-span-1">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime/15 text-lime">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <Badge tone="lime" className="mb-1">{t.lockIn}</Badge>
            <p className="text-[0.78rem] leading-snug text-white/60">{t.lockInBody}</p>
          </div>
        </Card>
      </div>

      {/* Connector map flourish */}
      <Card className="mt-3 bg-sand/50">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <span className="chip bg-paper text-ink/70">
            <span className="readout text-ink">{activeSources}</span>
            {t.flow}
          </span>
          <ArrowRight className="h-4 w-4 rotate-90 text-ink/35 sm:rotate-0" aria-hidden />
          <span className="chip bg-forest text-white">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-lime font-display text-[0.6rem] font-bold text-ink">
              F
            </span>
            {t.flowMid}
          </span>
          <ArrowRight className="h-4 w-4 rotate-90 text-ink/35 sm:rotate-0" aria-hidden />
          <span className="chip bg-paper text-ink/70">{t.flowEnd}</span>
        </div>
        <p className="mt-2 text-center text-xs text-ink/45">{t.flowHint}</p>
      </Card>

      {/* Category filter */}
      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip
          active={filter === "all"}
          onClick={() => setFilter("all")}
          label={t.all}
          count={integrations.length}
        />
        {categories.map((c) => (
          <FilterChip
            key={c.key}
            active={filter === c.key}
            onClick={() => setFilter(c.key)}
            label={c.label[lang]}
            count={integrations.filter((it) => it.category.en === c.key).length}
          />
        ))}
      </div>

      {/* Connector grid */}
      {filtered.length === 0 ? (
        <Card className="mt-3 grid place-items-center py-12 text-sm text-ink/45">{t.empty}</Card>
      ) : (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((it) => (
            <ConnectorCard key={it.name} it={it} lang={lang} t={t} />
          ))}
        </div>
      )}
    </>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40",
        active
          ? "border-forest bg-forest text-white shadow-sm"
          : "border-hairline bg-paper text-ink/70 hover:border-forest/40 hover:text-ink"
      )}
    >
      {label}
      <span className={cn("readout text-[0.7rem]", active ? "text-lime" : "text-ink/40")}>
        {count}
      </span>
    </button>
  );
}

function ConnectorCard({
  it,
  lang,
  t,
}: {
  it: Integration;
  lang: "en" | "cs";
  t: { manage: string; connect: string; lastSync: string };
}) {
  const meta = STATUS_META[it.status];
  const isActive = it.status === "connected" || it.status === "syncing";

  return (
    <Card className="flex flex-col p-4 transition-all hover:-translate-y-0.5 hover:shadow-card">
      <div className="flex items-start gap-3">
        {/* Brand-color logo tile — the visual highlight */}
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-base font-bold text-white shadow-sm"
          style={{ background: it.color }}
          aria-hidden
        >
          {it.mark}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate font-semibold text-ink">{it.name}</div>
          <div className="truncate text-[0.72rem] text-ink/50">{it.category[lang]}</div>
        </div>
        <Badge tone={meta.tone} dot={meta.dot} className="shrink-0">
          {meta.pulse && (
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
            </span>
          )}
          {meta[lang]}
        </Badge>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-1.5 text-[0.72rem] text-ink/45">
          {it.lastSync ? (
            <>
              <RefreshCw
                className={cn("h-3 w-3 shrink-0", it.status === "syncing" && "animate-spin text-info")}
                aria-hidden
              />
              <span className="truncate">
                {t.lastSync}: {it.lastSync[lang]}
              </span>
            </>
          ) : (
            <span className="text-ink/30">—</span>
          )}
        </span>

        {isActive ? (
          <button
            className="btn-ghost shrink-0 px-3 py-1.5 text-xs"
            aria-label={`${t.manage} ${it.name}`}
          >
            <Settings2 className="h-3.5 w-3.5" />
            {t.manage}
          </button>
        ) : (
          <button
            className="btn-primary shrink-0 px-3 py-1.5 text-xs"
            aria-label={`${t.connect} ${it.name}`}
          >
            <Plug className="h-3.5 w-3.5" />
            {t.connect}
          </button>
        )}
      </div>
    </Card>
  );
}
