/**
 * Single source of truth for product branding.
 * Rename the product in one place by editing `name` + `tagline`.
 */
export const brand = {
  name: "Finora",
  // Short product descriptor shown in nav / meta
  kicker: {
    en: "The finance cockpit for founders",
    cs: "Finanční kokpit pro zakladatele",
  },
  tagline: {
    en: "Your whole finance department — in one cockpit.",
    cs: "Celé finanční oddělení — v jednom kokpitu.",
  },
  domain: "finora.app",
  email: "hello@finora.app",
  // Default currency for the demo (both source companies operate in CZK / CEE)
  currency: "CZK",
} as const;
