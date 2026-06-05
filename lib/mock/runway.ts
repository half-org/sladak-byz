import { financeBase } from "./finance";
import type { Bilingual } from "./types";

/**
 * Base assumptions for the runway / cash-flow predictor.
 * The predictor recomputes a forward cash curve from these as the user
 * moves the sliders — see components/cockpit using `projectRunway`.
 */
export const runwayBase = {
  startingCash: financeBase.cash,
  monthlyRevenue: financeBase.mrr,
  // expected monthly revenue growth (%)
  revenueGrowthPct: 6.2,
  monthlyOpex: financeBase.monthlyOpex,
  grossMarginPct: financeBase.grossMarginPct,
  // optional one-off raise
  newRaise: 0,
  newHires: 0,
  costPerHire: 165_000, // fully-loaded monthly cost per new hire
  horizonMonths: 24,
};

export type RunwayInputs = typeof runwayBase;

export type RunwayPoint = {
  month: number;
  cash: number;
  revenue: number;
  opex: number;
  net: number;
};

export type RunwayResult = {
  points: RunwayPoint[];
  runwayMonths: number; // months until cash <= 0 (capped at horizon)
  endCash: number;
  defaultAlive: boolean; // becomes cash-flow positive before zero
  breakEvenMonth: number | null;
};

/** Deterministic forward projection used by the predictor UI. */
export function projectRunway(input: RunwayInputs): RunwayResult {
  const points: RunwayPoint[] = [];
  let cash = input.startingCash + input.newRaise;
  let revenue = input.monthlyRevenue;
  const hireCost = input.newHires * input.costPerHire;
  let runwayMonths = input.horizonMonths;
  let hitZero = false;
  let breakEvenMonth: number | null = null;

  for (let m = 0; m <= input.horizonMonths; m++) {
    const opex = input.monthlyOpex + hireCost;
    const grossProfit = revenue * (input.grossMarginPct / 100);
    const net = grossProfit - opex;
    if (m > 0) cash += net;

    if (net >= 0 && breakEvenMonth === null) breakEvenMonth = m;
    if (cash <= 0 && !hitZero) {
      hitZero = true;
      runwayMonths = m;
    }

    points.push({ month: m, cash: Math.round(cash), revenue: Math.round(revenue), opex: Math.round(opex), net: Math.round(net) });
    revenue = revenue * (1 + input.revenueGrowthPct / 100);
  }

  const defaultAlive = breakEvenMonth !== null && !hitZero;
  return {
    points,
    runwayMonths: hitZero ? runwayMonths : input.horizonMonths,
    endCash: points[points.length - 1].cash,
    defaultAlive,
    breakEvenMonth,
  };
}

export type Scenario = {
  id: string;
  label: Bilingual;
  desc: Bilingual;
  patch: Partial<RunwayInputs>;
};

export const scenarios: Scenario[] = [
  {
    id: "base",
    label: { en: "Current plan", cs: "Aktuální plán" },
    desc: { en: "Today's burn and growth", cs: "Dnešní spalování a růst" },
    patch: {},
  },
  {
    id: "hire",
    label: { en: "Hire 4 engineers", cs: "Nábor 4 inženýrů" },
    desc: { en: "Scale the team to ship faster", cs: "Posílení týmu pro rychlejší vývoj" },
    patch: { newHires: 4 },
  },
  {
    id: "raise",
    label: { en: "Raise +20M Kč", cs: "Získat +20M Kč" },
    desc: { en: "Close a bridge round", cs: "Uzavřít bridge kolo" },
    patch: { newRaise: 20_000_000 },
  },
  {
    id: "efficient",
    label: { en: "Path to default-alive", cs: "Cesta k soběstačnosti" },
    desc: { en: "Trim opex, hold growth", cs: "Snížit náklady, držet růst" },
    patch: { monthlyOpex: Math.round(financeBase.monthlyOpex * 0.86), revenueGrowthPct: 5.4 },
  },
];
