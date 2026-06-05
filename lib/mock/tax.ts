import type { TaxDeadline } from "./types";

export const taxDeadlines: TaxDeadline[] = [
  { id: "t1", label: { en: "VAT return — May", cs: "Přiznání DPH — květen" }, dueDate: "2026-06-25", kind: "vat", status: "ready" },
  { id: "t2", label: { en: "OSS quarterly filing", cs: "OSS čtvrtletní podání" }, dueDate: "2026-07-31", kind: "oss", status: "upcoming" },
  { id: "t3", label: { en: "Payroll taxes — June", cs: "Mzdové odvody — červen" }, dueDate: "2026-07-20", kind: "payroll", status: "upcoming" },
  { id: "t4", label: { en: "Corporate income tax advance", cs: "Záloha na daň z příjmů PO" }, dueDate: "2026-09-15", kind: "income", status: "upcoming" },
  { id: "t5", label: { en: "VAT return — April", cs: "Přiznání DPH — duben" }, dueDate: "2026-05-25", kind: "vat", status: "filed" },
];

export const taxEstimate = {
  // running corporate income tax liability estimate
  estimatedLiability: 1_240_000,
  setAside: 980_000,
  effectiveRatePct: 19,
  vatPosition: 318_400, // net VAT owed this period
  ossCountries: 7,
  note: {
    en: "Estimated continuously from live data — no March surprises.",
    cs: "Odhadováno průběžně z živých dat — žádné překvapení v březnu.",
  },
};
