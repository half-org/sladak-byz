import type { CfoInsight } from "./types";

export const cfoInsights: CfoInsight[] = [
  {
    id: "ins-1",
    severity: "risk",
    title: { en: "Marketing spend outpacing pipeline", cs: "Marketing roste rychleji než pipeline" },
    body: {
      en: "Paid acquisition rose 18% MoM while qualified pipeline grew 6%. Blended CAC is up to 41,200 Kč. Consider reallocating ~120k Kč toward the channels with sub-12-month payback.",
      cs: "Placená akvizice vzrostla o 18 % MoM, kvalifikovaná pipeline jen o 6 %. CAC stoupl na 41 200 Kč. Zvažte přesun ~120 tis. Kč do kanálů s návratností do 12 měsíců.",
    },
    metric: "CAC 41,2k Kč",
  },
  {
    id: "ins-2",
    severity: "positive",
    title: { en: "Gross margin improving with scale", cs: "Hrubá marže se s růstem zlepšuje" },
    body: {
      en: "Cloud cost per customer fell 9% after the infra migration. At current trajectory gross margin reaches 81% by Q4 — ahead of the board plan.",
      cs: "Náklady na cloud na zákazníka klesly o 9 % po migraci infry. Při aktuálním vývoji dosáhne hrubá marže 81 % do Q4 — před plánem.",
    },
    metric: "+1.4 pts",
  },
  {
    id: "ins-3",
    severity: "watch",
    title: { en: "Receivables aging past 45 days", cs: "Pohledávky stárnou přes 45 dní" },
    body: {
      en: "3 enterprise invoices worth 612,000 Kč are 45+ days overdue. Automated reminders are queued; flag for a personal nudge from the founder.",
      cs: "3 enterprise faktury za 612 000 Kč jsou 45+ dní po splatnosti. Automatické upomínky jsou ve frontě; doporučujeme osobní urgenci od zakladatele.",
    },
    metric: "612k Kč",
  },
];

export const fundraiseChecklist: { id: string; label: { en: string; cs: string }; done: boolean }[] = [
  { id: "f1", label: { en: "Cap table cleaned & verified", cs: "Cap table vyčištěn a ověřen" }, done: true },
  { id: "f2", label: { en: "18-month financial model", cs: "18měsíční finanční model" }, done: true },
  { id: "f3", label: { en: "Cohort & retention analysis", cs: "Analýza kohort a retence" }, done: true },
  { id: "f4", label: { en: "Data room — financial statements", cs: "Data room — účetní výkazy" }, done: false },
  { id: "f5", label: { en: "Unit economics one-pager", cs: "One-pager unit economics" }, done: false },
  { id: "f6", label: { en: "Tax & compliance clearance", cs: "Daňová a compliance kontrola" }, done: false },
];

export const cfoProfile = {
  name: "Adéla Krásná",
  title: { en: "Your fractional CFO", cs: "Váš CFO na míru" },
  mark: "AK",
  bio: {
    en: "Ex-CFO at two venture-backed scaleups. 6 hours / month included on your plan.",
    cs: "Bývalá CFO ve dvou venture-backed scaleupech. 6 hodin měsíčně v ceně vašeho plánu.",
  },
  hoursUsed: 3.5,
  hoursIncluded: 6,
  nextCall: "2026-06-11",
};
