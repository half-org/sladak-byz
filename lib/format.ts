/**
 * Number / money / date formatting helpers.
 * Uses a non-breaking space for grouping so figures read cleanly in CZ and EN.
 */

const THIN = " "; // non-breaking space — visible and keeps groups together

function group(n: number): string {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(Math.round(n));
  return sign + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, THIN);
}

/** Drop trailing zeros ONLY after a decimal point ("1.20"->"1.2", "60"->"60"). */
function trimDec(s: string): string {
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s;
}

/** "1 284 500 Kč" */
export function money(n: number, currency = "Kč"): string {
  return `${group(n)}${THIN}${currency}`;
}

/** Compact money for KPI tiles: "1.28M Kč", "60M Kč", "284K Kč", "640 Kč" */
export function moneyCompact(n: number, currency = "Kč"): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 1_000_000)
    return `${sign}${trimDec((abs / 1_000_000).toFixed(abs >= 10_000_000 ? 0 : 2))}M${THIN}${currency}`;
  if (abs >= 1_000) return `${sign}${trimDec((abs / 1_000).toFixed(0))}K${THIN}${currency}`;
  return `${sign}${abs}${THIN}${currency}`;
}

/** Plain grouped integer: "12 480" */
export function num(n: number): string {
  return group(n);
}

/** "+12.4%" / "-3.1%" with explicit sign */
export function pct(n: number, digits = 1): string {
  const sign = n > 0 ? "+" : n < 0 ? "-" : "";
  return `${sign}${Math.abs(n).toFixed(digits)}%`;
}

/** Months value: "14.2" */
export function months(n: number): string {
  return `${n.toFixed(1)}`;
}

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_CS = ["led", "úno", "bře", "dub", "kvě", "čvn", "čvc", "srp", "zář", "říj", "lis", "pro"];

export function monthLabel(index: number, lang: "en" | "cs" = "en"): string {
  return (lang === "cs" ? MONTHS_CS : MONTHS_EN)[((index % 12) + 12) % 12];
}

/** Format an ISO-ish date string "2026-06-12" -> "12 Jun" / "12 čvn" */
export function shortDate(iso: string, lang: "en" | "cs" = "en"): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${monthLabel(m - 1, lang)}`;
}

/** Days from the demo "today" (2026-06-04) to an ISO date — for due-date chips. */
const DEMO_TODAY = new Date("2026-06-04T00:00:00Z").getTime();
export function daysUntil(iso: string): number {
  const t = new Date(`${iso}T00:00:00Z`).getTime();
  return Math.round((t - DEMO_TODAY) / 86_400_000);
}
