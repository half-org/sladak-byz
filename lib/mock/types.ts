import type { Lang } from "@/lib/i18n";

export type Bilingual = { en: string; cs: string };

export type Stage = "seed" | "seriesA" | "scaleup";

export type Company = {
  id: string;
  name: string;
  mark: string; // 2-letter monogram
  industry: Bilingual;
  stage: Stage;
  active?: boolean;
};

export type KpiKey =
  | "cash"
  | "burn"
  | "runway"
  | "mrr"
  | "revenue"
  | "grossMargin";

export type Kpi = {
  key: KpiKey;
  label: Bilingual;
  /** Pre-formatted display value, e.g. "12.4M Kč" or "14.2 mo" */
  value: string;
  /** Period-over-period change, percent. null = no delta shown. */
  deltaPct: number | null;
  /** true when an increase is good (revenue), false when an increase is bad (burn) */
  higherIsBetter: boolean;
  spark: number[];
  hint: Bilingual;
};

export type CashPoint = {
  /** month index 0..n, with `label` resolved per-language at render */
  i: number;
  monthEn: string;
  monthCs: string;
  inflow: number;
  outflow: number;
  net: number;
  balance: number;
  projected: boolean;
};

export type CategorySlice = {
  key: string;
  label: Bilingual;
  value: number;
  color: string;
};

export type InvoiceStatus =
  | "needs_approval"
  | "in_review"
  | "approved"
  | "scheduled"
  | "paid";

export type Approver = {
  name: string;
  role: Bilingual;
  done: boolean;
};

export type Invoice = {
  id: string;
  vendor: string;
  vendorMark: string;
  amount: number;
  currency: string;
  issueDate: string; // ISO yyyy-mm-dd
  dueDate: string; // ISO
  status: InvoiceStatus;
  category: Bilingual;
  /** AI extraction confidence 0..100 */
  confidence: number;
  approvers: Approver[];
  flags?: Bilingual[];
};

export type Integration = {
  name: string;
  category: Bilingual;
  mark: string;
  color: string;
  status: "connected" | "syncing" | "available";
  lastSync?: Bilingual;
};

export type CfoInsight = {
  id: string;
  severity: "positive" | "watch" | "risk";
  title: Bilingual;
  body: Bilingual;
  metric?: string;
};

export type TaxDeadline = {
  id: string;
  label: Bilingual;
  dueDate: string; // ISO
  kind: "vat" | "oss" | "income" | "payroll";
  status: "upcoming" | "ready" | "filed";
};

export type PricingModule = {
  key: string;
  label: Bilingual;
  desc: Bilingual;
  /** monthly price in CZK */
  price: number;
  unit?: Bilingual;
  includedFrom: Stage | null; // bundled free at/above this stage
};

export type StagePlan = {
  stage: Stage;
  name: Bilingual;
  blurb: Bilingual;
  basePrice: number;
  popular?: boolean;
  modules: string[]; // module keys bundled in this plan
};

export type Person = {
  name: string;
  role: Bilingual;
  mark: string;
};

export function txt(b: Bilingual, lang: Lang): string {
  return b[lang];
}
