import type { Integration } from "./types";

export const integrations: Integration[] = [
  { name: "Stripe", category: { en: "Payments", cs: "Platby" }, mark: "St", color: "#635BFF", status: "connected", lastSync: { en: "2 min ago", cs: "před 2 min" } },
  { name: "Revolut Business", category: { en: "Banking", cs: "Bankovnictví" }, mark: "Re", color: "#0666EB", status: "connected", lastSync: { en: "5 min ago", cs: "před 5 min" } },
  { name: "Shopify", category: { en: "E-commerce", cs: "E-commerce" }, mark: "Sh", color: "#5E8E3E", status: "connected", lastSync: { en: "12 min ago", cs: "před 12 min" } },
  { name: "Fakturoid", category: { en: "Invoicing", cs: "Fakturace" }, mark: "Fa", color: "#0B7285", status: "connected", lastSync: { en: "1 h ago", cs: "před 1 h" } },
  { name: "ČSOB", category: { en: "Banking", cs: "Bankovnictví" }, mark: "Čs", color: "#003DA5", status: "syncing", lastSync: { en: "syncing…", cs: "synchronizuje…" } },
  { name: "Shoptet", category: { en: "E-commerce", cs: "E-commerce" }, mark: "Št", color: "#E2001A", status: "connected", lastSync: { en: "20 min ago", cs: "před 20 min" } },
  { name: "Pleo", category: { en: "Cards & expenses", cs: "Karty a výdaje" }, mark: "Pl", color: "#1D1D1B", status: "connected", lastSync: { en: "8 min ago", cs: "před 8 min" } },
  { name: "Gusto Payroll", category: { en: "Payroll", cs: "Mzdy" }, mark: "Gu", color: "#F45D48", status: "available" },
  { name: "QuickBooks", category: { en: "Accounting", cs: "Účetnictví" }, mark: "Qb", color: "#2CA01C", status: "available" },
  { name: "HubSpot", category: { en: "CRM", cs: "CRM" }, mark: "Hu", color: "#FF7A59", status: "available" },
];

export const integrationStats = {
  connected: integrations.filter((i) => i.status === "connected").length,
  syncing: integrations.filter((i) => i.status === "syncing").length,
  total: integrations.length,
};
