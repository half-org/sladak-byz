# Finora — finance cockpit (presentational MVP)

A bilingual (EN/CZ) demo web app for a unified **finance cockpit** aimed at startups & scaleups.
It fuses the strongest ideas from two Czech "digital finance department" firms — **dype.cz**
(proprietary automation + fractional CFO depth) and **lumalis.cz** (document-to-payment flow +
interactive calculators) — into one branded product surface. **All data is mock.**

## Run

```bash
npm install
npm run dev      # http://localhost:3000
# production:
npm run build && npm run start
```

## What's inside

**Marketing**
- `/` — landing: hero with live product preview, before/after, product bento, pricing teaser, testimonial, CTA
- `/pricing` — stage plans + an instant, transparent pricing **configurator** (the answer to both companies' opaque pricing)

**Cockpit** (`/app`)
- `/app` — Overview dashboard: KPI tiles, cash curve (actual + projected), approvals preview, breakdowns, CFO insight
- `/app/inbox` — Document-to-payment **approvals**: AI extraction confidence, 4-eyes chain, approve → schedule → pay
- `/app/runway` — **Runway predictor**: live sliders + scenario presets that redraw the cash curve, default-alive detection
- `/app/tax` — Tax & compliance: continuous liability estimate, VAT/OSS, deadline timeline
- `/app/cfo` — Fractional CFO workspace: insights, hours, fundraise-readiness checklist
- `/app/integrations` — Connector map with brand-color tiles, status, "no vendor lock-in"

## Stack

Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Recharts · lucide-react.

## Conventions

- **Branding** lives in `lib/brand.ts` — rename the product in one edit.
- **Language**: `lib/i18n/` provides a lightweight `useLang()` / `useDict()`; every component carries its own
  inline `{ en, cs }` dictionary, so there is no global translation file to maintain. Toggle is in the header.
- **Design tokens** are in `tailwind.config.ts` (palette: evergreen `forest`, electric `lime`, near-black `ink`,
  warm `sand`/`canvas`; fonts: Space Grotesk display, Hanken Grotesk UI, JetBrains Mono).
- **Mock data** lives in `lib/mock/` (one file per domain). The dashboard KPIs and the runway predictor are derived
  from the same `cashSeries` so they never disagree.
- **Formatting** helpers are in `lib/format.ts` (money, compact money, percent, dates).

> Finora is a presentational concept. All figures, companies and logos are fictional.
