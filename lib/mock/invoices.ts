import type { Invoice } from "./types";

export const invoices: Invoice[] = [
  {
    id: "INV-2041",
    vendor: "Amazon Web Services",
    vendorMark: "AW",
    amount: 184_300,
    currency: "Kč",
    issueDate: "2026-06-01",
    dueDate: "2026-06-15",
    status: "needs_approval",
    category: { en: "Cloud & infra", cs: "Cloud a infra" },
    confidence: 99,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: true },
      { name: "Eliška Horáková", role: { en: "CEO", cs: "CEO" }, done: false },
    ],
  },
  {
    id: "INV-2042",
    vendor: "Productboard",
    vendorMark: "PB",
    amount: 41_900,
    currency: "Kč",
    issueDate: "2026-06-02",
    dueDate: "2026-06-18",
    status: "needs_approval",
    category: { en: "SaaS tools", cs: "SaaS nástroje" },
    confidence: 97,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: false },
    ],
  },
  {
    id: "INV-2039",
    vendor: "Heyer Studio s.r.o.",
    vendorMark: "HS",
    amount: 268_000,
    currency: "Kč",
    issueDate: "2026-05-28",
    dueDate: "2026-06-09",
    status: "needs_approval",
    category: { en: "Marketing", cs: "Marketing" },
    confidence: 86,
    approvers: [
      { name: "Marek Doležal", role: { en: "Ops", cs: "Provoz" }, done: true },
      { name: "Eliška Horáková", role: { en: "CEO", cs: "CEO" }, done: false },
    ],
    flags: [
      { en: "12% over last month — confirm scope", cs: "O 12 % více než minule — ověřte rozsah" },
    ],
  },
  {
    id: "INV-2038",
    vendor: "WeWork Praha",
    vendorMark: "WW",
    amount: 156_400,
    currency: "Kč",
    issueDate: "2026-05-30",
    dueDate: "2026-06-10",
    status: "in_review",
    category: { en: "Office & other", cs: "Kancelář a další" },
    confidence: 95,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: false },
    ],
  },
  {
    id: "INV-2035",
    vendor: "Datadog",
    vendorMark: "DD",
    amount: 73_200,
    currency: "Kč",
    issueDate: "2026-05-24",
    dueDate: "2026-06-07",
    status: "approved",
    category: { en: "Cloud & infra", cs: "Cloud a infra" },
    confidence: 99,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: true },
      { name: "Eliška Horáková", role: { en: "CEO", cs: "CEO" }, done: true },
    ],
  },
  {
    id: "INV-2034",
    vendor: "LinkedIn Ads",
    vendorMark: "LI",
    amount: 98_700,
    currency: "Kč",
    issueDate: "2026-05-22",
    dueDate: "2026-06-05",
    status: "scheduled",
    category: { en: "Marketing", cs: "Marketing" },
    confidence: 98,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: true },
    ],
  },
  {
    id: "INV-2031",
    vendor: "Notion Labs",
    vendorMark: "NO",
    amount: 22_400,
    currency: "Kč",
    issueDate: "2026-05-18",
    dueDate: "2026-06-01",
    status: "paid",
    category: { en: "SaaS tools", cs: "SaaS nástroje" },
    confidence: 99,
    approvers: [
      { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, done: true },
    ],
  },
  {
    id: "INV-2029",
    vendor: "Slevomat catering",
    vendorMark: "SC",
    amount: 14_800,
    currency: "Kč",
    issueDate: "2026-05-15",
    dueDate: "2026-05-29",
    status: "paid",
    category: { en: "Office & other", cs: "Kancelář a další" },
    confidence: 92,
    approvers: [
      { name: "Marek Doležal", role: { en: "Ops", cs: "Provoz" }, done: true },
    ],
  },
];

export const inboxStats = {
  awaitingCount: invoices.filter((i) => i.status === "needs_approval").length,
  awaitingValue: invoices
    .filter((i) => ["needs_approval", "in_review"].includes(i.status))
    .reduce((s, i) => s + i.amount, 0),
  scheduledValue: invoices
    .filter((i) => ["approved", "scheduled"].includes(i.status))
    .reduce((s, i) => s + i.amount, 0),
  avgConfidence: Math.round(
    invoices.reduce((s, i) => s + i.confidence, 0) / invoices.length
  ),
};
