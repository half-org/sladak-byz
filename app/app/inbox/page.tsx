"use client";

import { useMemo, useState } from "react";
import {
  Banknote,
  Check,
  CircleDashed,
  FileText,
  Flag,
  Scan,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader } from "@/components/cockpit/PageHeader";
import { Card, Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Segmented } from "@/components/ui/Segmented";
import { Progress } from "@/components/ui/Progress";
import { useLang } from "@/lib/i18n";
import { invoices as seedInvoices, type Invoice, type InvoiceStatus } from "@/lib/mock";
import { money, shortDate, daysUntil } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_META: Record<InvoiceStatus, { tone: any; en: string; cs: string }> = {
  needs_approval: { tone: "warn", en: "Needs approval", cs: "Ke schválení" },
  in_review: { tone: "info", en: "In review", cs: "V kontrole" },
  approved: { tone: "up", en: "Approved", cs: "Schváleno" },
  scheduled: { tone: "forest", en: "Scheduled", cs: "Naplánováno" },
  paid: { tone: "neutral", en: "Paid", cs: "Zaplaceno" },
};

export default function InboxPage() {
  const { lang } = useLang();
  const [list, setList] = useState<Invoice[]>(seedInvoices);
  const [filter, setFilter] = useState<"all" | InvoiceStatus>("needs_approval");
  const [selectedId, setSelectedId] = useState<string>(
    seedInvoices.find((i) => i.status === "needs_approval")?.id ?? seedInvoices[0].id
  );

  const t = {
    en: {
      title: "Approvals",
      sub: "Every invoice flows in automatically, gets a 4-eyes check, then becomes a bulk bank payment.",
      payApproved: "Pay approved",
      filters: { all: "All", needs_approval: "To approve", in_review: "In review", approved: "Approved", scheduled: "Scheduled", paid: "Paid" },
      stat: { awaiting: "Awaiting approval", value: "Value to approve", scheduled: "Scheduled to pay", conf: "Avg AI accuracy" },
      pipe: { captured: "Captured", review: "4-eyes review", approved: "Approved", paid: "Scheduled / paid" },
      extracted: "AI-extracted from PDF",
      confidence: "Extraction confidence",
      chain: "Approval chain",
      net: "Net",
      vat: "VAT 21%",
      total: "Total",
      approve: "Approve",
      requestChange: "Request change",
      schedule: "Schedule payment",
      paidLabel: "Payment scheduled in bulk run",
      due: "Due",
      issued: "Issued",
      pickInvoice: "Select an invoice to review",
      flagged: "Flagged",
    },
    cs: {
      title: "Schvalování",
      sub: "Každá faktura přiteče automaticky, projde kontrolou čtyř očí a stane se hromadnou platbou.",
      payApproved: "Zaplatit schválené",
      filters: { all: "Vše", needs_approval: "Ke schválení", in_review: "V kontrole", approved: "Schváleno", scheduled: "Naplánováno", paid: "Zaplaceno" },
      stat: { awaiting: "Čeká na schválení", value: "Hodnota ke schválení", scheduled: "Naplánováno k platbě", conf: "Prům. přesnost AI" },
      pipe: { captured: "Zachyceno", review: "Kontrola 4 očí", approved: "Schváleno", paid: "Naplánováno / zaplaceno" },
      extracted: "Vytěženo AI z PDF",
      confidence: "Spolehlivost vytěžení",
      chain: "Schvalovací řetězec",
      net: "Základ",
      vat: "DPH 21 %",
      total: "Celkem",
      approve: "Schválit",
      requestChange: "Vrátit k úpravě",
      schedule: "Naplánovat platbu",
      paidLabel: "Platba zařazena do hromadného běhu",
      due: "Splatnost",
      issued: "Vystaveno",
      pickInvoice: "Vyberte fakturu ke kontrole",
      flagged: "Označeno",
    },
  }[lang];

  const stats = useMemo(() => {
    const awaiting = list.filter((i) => i.status === "needs_approval");
    const review = list.filter((i) => ["needs_approval", "in_review"].includes(i.status));
    const scheduled = list.filter((i) => ["approved", "scheduled"].includes(i.status));
    return {
      awaitingCount: awaiting.length,
      awaitingValue: review.reduce((s, i) => s + i.amount, 0),
      scheduledValue: scheduled.reduce((s, i) => s + i.amount, 0),
      avgConfidence: Math.round(list.reduce((s, i) => s + i.confidence, 0) / list.length),
      approvedCount: list.filter((i) => i.status === "approved").length,
    };
  }, [list]);

  const filtered = filter === "all" ? list : list.filter((i) => i.status === filter);
  const selected = list.find((i) => i.id === selectedId) ?? filtered[0] ?? list[0];

  function approve(id: string) {
    setList((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv;
        const approvers = inv.approvers.map((a, idx) =>
          idx === inv.approvers.findIndex((x) => !x.done) ? { ...a, done: true } : a
        );
        const allDone = approvers.every((a) => a.done);
        return { ...inv, approvers, status: allDone ? "approved" : "in_review" };
      })
    );
  }

  function schedule(id: string) {
    setList((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status: "scheduled" } : inv)));
  }

  const pipeline = [
    { key: "captured", icon: Scan, count: list.length, tone: "forest" },
    { key: "review", icon: ShieldCheck, count: list.filter((i) => ["needs_approval", "in_review"].includes(i.status)).length, tone: "warn" },
    { key: "approved", icon: Check, count: list.filter((i) => i.status === "approved").length, tone: "up" },
    { key: "paid", icon: Banknote, count: list.filter((i) => ["scheduled", "paid"].includes(i.status)).length, tone: "info" },
  ] as const;

  const net = selected ? Math.round(selected.amount / 1.21) : 0;
  const vat = selected ? selected.amount - net : 0;

  return (
    <>
      <PageHeader
        title={t.title}
        subtitle={t.sub}
        actions={
          <button className="btn-primary px-4 py-2" disabled={stats.approvedCount === 0}>
            <Banknote className="h-4 w-4" />
            {t.payApproved} {stats.approvedCount > 0 && `(${stats.approvedCount})`}
          </button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: t.stat.awaiting, value: String(stats.awaitingCount), tone: "text-warn" },
          { label: t.stat.value, value: money(stats.awaitingValue), tone: "text-ink" },
          { label: t.stat.scheduled, value: money(stats.scheduledValue), tone: "text-forest" },
          { label: t.stat.conf, value: `${stats.avgConfidence}%`, tone: "text-info" },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <div className="text-xs font-medium text-ink/55">{s.label}</div>
            <div className={cn("readout mt-1 text-xl", s.tone)}>{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Pipeline */}
      <Card className="mt-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {pipeline.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.key} className="flex flex-1 items-center gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid h-10 w-10 place-items-center rounded-xl",
                      step.tone === "forest" && "bg-forest/10 text-forest",
                      step.tone === "warn" && "bg-warn/15 text-warn",
                      step.tone === "up" && "bg-up/12 text-up",
                      step.tone === "info" && "bg-info/12 text-info"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="readout text-lg text-ink">{step.count}</div>
                    <div className="text-[0.72rem] text-ink/55">{(t.pipe as any)[step.key]}</div>
                  </div>
                </div>
                {idx < pipeline.length - 1 && (
                  <div className="hidden h-px flex-1 bg-gradient-to-r from-hairline to-transparent sm:block" />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* List + detail */}
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.35fr_1fr]">
        {/* List */}
        <Card className="p-0">
          <div className="border-b border-hairline p-3">
            <Segmented
              size="sm"
              value={filter}
              onChange={(v) => setFilter(v as any)}
              options={[
                { value: "all", label: t.filters.all },
                { value: "needs_approval", label: t.filters.needs_approval },
                { value: "approved", label: t.filters.approved },
                { value: "scheduled", label: t.filters.scheduled },
              ]}
            />
          </div>
          <ul className="divide-y divide-hairline">
            {filtered.map((inv) => {
              const meta = STATUS_META[inv.status];
              const active = inv.id === selected?.id;
              return (
                <li key={inv.id}>
                  <button
                    onClick={() => setSelectedId(inv.id)}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-sand/60",
                      active && "bg-sand"
                    )}
                  >
                    <Avatar mark={inv.vendorMark} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-ink">{inv.vendor}</span>
                        {inv.flags && <Flag className="h-3.5 w-3.5 shrink-0 text-warn" />}
                      </div>
                      <div className="text-[0.72rem] text-ink/50">
                        {inv.id} · {inv.category[lang]}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="readout text-sm text-ink">{money(inv.amount)}</div>
                      <Badge tone={meta.tone} className="mt-0.5">{meta[lang]}</Badge>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>

        {/* Detail */}
        {selected ? (
          <Card className="flex flex-col p-0">
            <div className="flex items-start gap-3 border-b border-hairline p-4">
              <Avatar mark={selected.vendorMark} size="lg" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-lg font-bold tracking-tight text-ink">{selected.vendor}</div>
                <div className="text-xs text-ink/50">{selected.id}</div>
              </div>
              <Badge tone={STATUS_META[selected.status].tone}>{STATUS_META[selected.status][lang]}</Badge>
            </div>

            <div className="space-y-4 p-4">
              {/* AI extraction */}
              <div className="rounded-xl bg-canvas/70 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-ink/60">
                    <Sparkles className="h-3.5 w-3.5 text-forest" /> {t.extracted}
                  </span>
                  <span className="readout text-xs text-forest">{selected.confidence}%</span>
                </div>
                <Progress value={selected.confidence} tone={selected.confidence > 90 ? "forest" : "warn"} />
                <div className="mt-1 text-[0.7rem] text-ink/45">{t.confidence}</div>
              </div>

              {/* Amounts */}
              <div className="space-y-1.5 text-sm">
                <Row label={t.net} value={money(net)} />
                <Row label={t.vat} value={money(vat)} />
                <div className="my-1 border-t border-dashed border-hairline" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-ink">{t.total}</span>
                  <span className="readout text-lg text-ink">{money(selected.amount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <Meta label={t.issued} value={shortDate(selected.issueDate, lang)} />
                <Meta
                  label={t.due}
                  value={`${shortDate(selected.dueDate, lang)} · ${daysUntil(selected.dueDate)}d`}
                />
              </div>

              {/* Flags */}
              {selected.flags?.map((f, i) => (
                <div key={i} className="flex items-start gap-2 rounded-xl bg-warn/10 p-2.5 text-xs text-warn">
                  <Flag className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{f[lang]}</span>
                </div>
              ))}

              {/* Approval chain */}
              <div>
                <Eyebrow>{t.chain}</Eyebrow>
                <ul className="mt-2 space-y-2">
                  {selected.approvers.map((a, i) => (
                    <li key={i} className="flex items-center gap-2.5">
                      {a.done ? (
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-up/15 text-up">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                      ) : (
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-ink/8 text-ink/40">
                          <CircleDashed className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <span className="text-sm text-ink">{a.name}</span>
                      <span className="text-[0.72rem] text-ink/45">{a.role[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto border-t border-hairline p-4">
              {selected.status === "needs_approval" || selected.status === "in_review" ? (
                <div className="flex gap-2">
                  <button onClick={() => approve(selected.id)} className="btn-primary flex-1 py-2.5">
                    <Check className="h-4 w-4" /> {t.approve}
                  </button>
                  <button className="btn-ghost px-4 py-2.5">{t.requestChange}</button>
                </div>
              ) : selected.status === "approved" ? (
                <button onClick={() => schedule(selected.id)} className="btn-accent w-full py-2.5">
                  <Banknote className="h-4 w-4" /> {t.schedule}
                </button>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-full bg-forest/8 py-2.5 text-sm font-medium text-forest">
                  <Check className="h-4 w-4" /> {t.paidLabel}
                </div>
              )}
            </div>
          </Card>
        ) : (
          <Card className="grid place-items-center text-sm text-ink/45">
            <div className="flex flex-col items-center gap-2 py-12">
              <FileText className="h-6 w-6" />
              {t.pickInvoice}
            </div>
          </Card>
        )}
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-ink/65">
      <span>{label}</span>
      <span className="readout text-ink/80">{value}</span>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-canvas/60 p-2.5">
      <div className="text-[0.68rem] uppercase tracking-wide text-ink/45">{label}</div>
      <div className="mt-0.5 font-medium text-ink">{value}</div>
    </div>
  );
}
