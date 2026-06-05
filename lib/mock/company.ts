import type { Company, Person } from "./types";

export const companies: Company[] = [
  {
    id: "northwind",
    name: "Northwind Labs",
    mark: "NW",
    industry: { en: "B2B SaaS", cs: "B2B SaaS" },
    stage: "seriesA",
    active: true,
  },
  {
    id: "kavekava",
    name: "Káva & Co.",
    mark: "KC",
    industry: { en: "E-commerce", cs: "E-commerce" },
    stage: "scaleup",
  },
  {
    id: "pulse",
    name: "Pulse Robotics",
    mark: "PR",
    industry: { en: "Hardware / Deeptech", cs: "Hardware / Deeptech" },
    stage: "seed",
  },
];

export const activeCompany = companies.find((c) => c.active) ?? companies[0];

/** Team members used for approval chains & CFO workspace. */
export const people: Person[] = [
  { name: "Eliška Horáková", role: { en: "CEO", cs: "CEO" }, mark: "EH" },
  { name: "Tomáš Beneš", role: { en: "Finance Lead", cs: "Vedoucí financí" }, mark: "TB" },
  { name: "Marek Doležal", role: { en: "Ops", cs: "Provoz" }, mark: "MD" },
  { name: "Finora CFO", role: { en: "Fractional CFO", cs: "CFO na míru" }, mark: "FC" },
];
