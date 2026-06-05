import { moneyCompact, months as fmtMonths } from "@/lib/format";
import type { CashPoint, CategorySlice, Kpi } from "./types";

const MONTHS: [string, string][] = [
  ["Jul", "čvc"], ["Aug", "srp"], ["Sep", "zář"], ["Oct", "říj"],
  ["Nov", "lis"], ["Dec", "pro"], ["Jan", "led"], ["Feb", "úno"],
  ["Mar", "bře"], ["Apr", "dub"], ["May", "kvě"], ["Jun", "čvn"],
  ["Jul", "čvc"], ["Aug", "srp"], ["Sep", "zář"], ["Oct", "říj"],
  ["Nov", "lis"], ["Dec", "pro"],
];

// Index 11 == "current" month (Jun 2026). 0..11 actual, 12..17 projected.
const CURRENT_INDEX = 11;
const START_BALANCE = 33_000_000;

function buildSeries(): CashPoint[] {
  const out: CashPoint[] = [];
  let balance = START_BALANCE;
  for (let i = 0; i < MONTHS.length; i++) {
    const inflow = Math.round(1_450_000 * Math.pow(1.062, i));
    const outflow = Math.round(3_300_000 * Math.pow(1.016, i));
    const net = inflow - outflow;
    balance += net;
    out.push({
      i,
      monthEn: MONTHS[i][0],
      monthCs: MONTHS[i][1],
      inflow,
      outflow,
      net,
      balance,
      projected: i > CURRENT_INDEX,
    });
  }
  return out;
}

export const cashSeries: CashPoint[] = buildSeries();

const current = cashSeries[CURRENT_INDEX];
const prev = cashSeries[CURRENT_INDEX - 1];

// Net burn = average of the last 3 actual months (absolute).
const recentBurn =
  Math.abs(
    cashSeries
      .slice(CURRENT_INDEX - 2, CURRENT_INDEX + 1)
      .reduce((s, p) => s + p.net, 0) / 3
  ) || 1;

/** Raw numeric truth shared by KPIs + runway predictor. */
export const financeBase = {
  cash: current.balance,
  monthlyRevenue: current.inflow,
  monthlyOpex: current.outflow,
  monthlyBurn: recentBurn,
  runwayMonths: current.balance / recentBurn,
  grossMarginPct: 78,
  mrr: 3_180_000,
  prevMrr: 2_980_000,
  arr: 3_180_000 * 12,
  currentIndex: CURRENT_INDEX,
  startBalance: START_BALANCE,
};

function spark(base: number, drift: number): number[] {
  return Array.from({ length: 12 }, (_, k) => Math.round(base * (1 + drift * (k - 6) / 12 + (k % 3 === 0 ? 0.015 : -0.01))));
}

export const kpis: Kpi[] = [
  {
    key: "cash",
    label: { en: "Cash on hand", cs: "Hotovost" },
    value: moneyCompact(financeBase.cash),
    deltaPct: -5.4,
    higherIsBetter: true,
    spark: cashSeries.slice(0, 12).map((p) => p.balance),
    hint: { en: "Across 3 connected bank accounts", cs: "Na 3 propojených bankovních účtech" },
  },
  {
    key: "mrr",
    label: { en: "MRR", cs: "MRR" },
    value: moneyCompact(financeBase.mrr),
    deltaPct: 6.7,
    higherIsBetter: true,
    spark: spark(financeBase.mrr, 0.5),
    hint: { en: "Monthly recurring revenue", cs: "Měsíční opakovaný příjem" },
  },
  {
    key: "burn",
    label: { en: "Net burn", cs: "Čisté spalování" },
    value: moneyCompact(financeBase.monthlyBurn),
    deltaPct: -8.1,
    higherIsBetter: false,
    spark: cashSeries.slice(0, 12).map((p) => Math.abs(p.net)),
    hint: { en: "3-month trailing average", cs: "Klouzavý průměr za 3 měsíce" },
  },
  {
    key: "runway",
    label: { en: "Runway", cs: "Runway" },
    value: `${fmtMonths(financeBase.runwayMonths)} mo`,
    deltaPct: 3.2,
    higherIsBetter: true,
    spark: cashSeries.slice(0, 12).map((p, k) => Math.round(p.balance / (Math.abs(p.net) || 1) + k)),
    hint: { en: "At current burn, runway to zero cash", cs: "Při aktuálním spalování do nuly" },
  },
  {
    key: "grossMargin",
    label: { en: "Gross margin", cs: "Hrubá marže" },
    value: `${financeBase.grossMarginPct}%`,
    deltaPct: 1.4,
    higherIsBetter: true,
    spark: spark(financeBase.grossMarginPct, 0.08),
    hint: { en: "Revenue minus cost of revenue", cs: "Tržby minus náklady na tržby" },
  },
  {
    key: "revenue",
    label: { en: "Revenue (MTD)", cs: "Tržby (MTD)" },
    value: moneyCompact(financeBase.monthlyRevenue),
    deltaPct: 5.9,
    higherIsBetter: true,
    spark: cashSeries.slice(0, 12).map((p) => p.inflow),
    hint: { en: "Recognised month-to-date", cs: "Uznáno od začátku měsíce" },
  },
];

export const revenueStreams: CategorySlice[] = [
  { key: "subs", label: { en: "Subscriptions", cs: "Předplatné" }, value: 2_540_000, color: "#0B5D4E" },
  { key: "services", label: { en: "Services", cs: "Služby" }, value: 430_000, color: "#1B8E76" },
  { key: "usage", label: { en: "Usage / overages", cs: "Spotřeba" }, value: 210_000, color: "#C7F25B" },
];

export const expenseCategories: CategorySlice[] = [
  { key: "payroll", label: { en: "Payroll", cs: "Mzdy" }, value: 2_350_000, color: "#0B5D4E" },
  { key: "marketing", label: { en: "Marketing", cs: "Marketing" }, value: 540_000, color: "#1B8E76" },
  { key: "cloud", label: { en: "Cloud & infra", cs: "Cloud a infra" }, value: 410_000, color: "#3FAE96" },
  { key: "tools", label: { en: "SaaS tools", cs: "SaaS nástroje" }, value: 220_000, color: "#C7F25B" },
  { key: "office", label: { en: "Office & other", cs: "Kancelář a další" }, value: 360_000, color: "#E4DCC9" },
];

export { CURRENT_INDEX };
