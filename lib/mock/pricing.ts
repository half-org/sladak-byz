import type { PricingModule, StagePlan } from "./types";

/** À-la-carte modules (inspired by DYPE's PLUS catalog + LUMALIS's cost calculator). */
export const pricingModules: PricingModule[] = [
  { key: "bookkeeping", label: { en: "Digital bookkeeping", cs: "Digitální účetnictví" }, desc: { en: "Document-to-payment automation", cs: "Automatizace od dokladu k platbě" }, price: 5_900, includedFrom: "seed" },
  { key: "payroll", label: { en: "Payroll & HR", cs: "Mzdy a HR" }, desc: { en: "Per employee, all contract types", cs: "Na zaměstnance, všechny úvazky" }, price: 350, unit: { en: "/ employee", cs: "/ zaměstnanec" }, includedFrom: "seriesA" },
  { key: "reporting", label: { en: "Live BI reporting", cs: "Živý BI reporting" }, desc: { en: "Real-time dashboards", cs: "Dashboardy v reálném čase" }, price: 2_500, includedFrom: "seriesA" },
  { key: "cfo", label: { en: "Fractional CFO", cs: "CFO na míru" }, desc: { en: "Strategic finance, monthly hours", cs: "Strategické finance, hodiny měsíčně" }, price: 9_000, includedFrom: "scaleup" },
  { key: "tax", label: { en: "Tax & VAT/OSS", cs: "Daně a DPH/OSS" }, desc: { en: "Filings + continuous estimate", cs: "Podání + průběžný odhad" }, price: 3_200, includedFrom: "seed" },
  { key: "connectors", label: { en: "Bank & tool connectors", cs: "Konektory bank a nástrojů" }, desc: { en: "Per connected source", cs: "Za propojený zdroj" }, price: 500, unit: { en: "/ connector", cs: "/ konektor" }, includedFrom: "seriesA" },
  { key: "runway", label: { en: "Runway & FP&A", cs: "Runway a FP&A" }, desc: { en: "Forecasting & scenarios", cs: "Predikce a scénáře" }, price: 3_500, includedFrom: "scaleup" },
  { key: "expansion", label: { en: "Expansion & financing", cs: "Expanze a financování" }, desc: { en: "Cross-border, grants, banking", cs: "Zahraničí, granty, bankovnictví" }, price: 4_000, includedFrom: null },
];

export const stagePlans: StagePlan[] = [
  {
    stage: "seed",
    name: { en: "Seed", cs: "Seed" },
    blurb: { en: "Get the books automated and investor-ready from day one.", cs: "Zautomatizujte účetnictví a buďte připraveni pro investory hned od začátku." },
    basePrice: 8_900,
    modules: ["bookkeeping", "tax"],
  },
  {
    stage: "seriesA",
    name: { en: "Series A", cs: "Série A" },
    blurb: { en: "Real-time reporting and a finance stack that scales with the round.", cs: "Reporting v reálném čase a finanční stack, který roste s kolem." },
    basePrice: 19_900,
    popular: true,
    modules: ["bookkeeping", "tax", "payroll", "reporting", "connectors"],
  },
  {
    stage: "scaleup",
    name: { en: "Scaleup", cs: "Scaleup" },
    blurb: { en: "A full finance department: CFO, FP&A and multi-entity control.", cs: "Kompletní finanční oddělení: CFO, FP&A a řízení více entit." },
    basePrice: 38_000,
    modules: ["bookkeeping", "tax", "payroll", "reporting", "connectors", "cfo", "runway"],
  },
];

/** Default configurator inputs */
export const configuratorDefaults = {
  documentsPerMonth: 220,
  employees: 14,
  connectors: 5,
  entities: 1,
};
