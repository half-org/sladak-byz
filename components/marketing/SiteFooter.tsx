"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { brand } from "@/lib/brand";
import { useDict, useLang } from "@/lib/i18n";

export function SiteFooter() {
  const { lang } = useLang();
  const t = useDict({
    en: {
      tag: "The finance cockpit that replaces the patchwork of accounting logins, spreadsheets and quarterly surprises.",
      product: "Product",
      company: "Company",
      legal: "Legal",
      demo: "Live demo",
      pricing: "Pricing",
      about: "About",
      careers: "Careers",
      privacy: "Privacy",
      terms: "Terms",
      rights: "Demo build · mock data only",
      note: "Finora is a presentational concept. All figures, companies and logos are fictional.",
    },
    cs: {
      tag: "Finanční kokpit, který nahradí změť účetních přihlášení, tabulek a čtvrtletních překvapení.",
      product: "Produkt",
      company: "Společnost",
      legal: "Právní",
      demo: "Živé demo",
      pricing: "Ceník",
      about: "O nás",
      careers: "Kariéra",
      privacy: "Soukromí",
      terms: "Podmínky",
      rights: "Demo build · pouze ukázková data",
      note: "Finora je prezentační koncept. Všechna čísla, firmy a loga jsou smyšlená.",
    },
  });

  const cols = [
    { title: t.product, links: [t.demo, t.pricing, "API", "Changelog"] },
    { title: t.company, links: [t.about, t.careers, "Blog", "Press"] },
    { title: t.legal, links: [t.privacy, t.terms, "GDPR", "Security"] },
  ];

  return (
    <footer className="border-t border-hairline bg-ink-900 text-white">
      <div className="section grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">{t.tag}</p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-lime">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <Link href="/app" className="text-sm text-white/60 transition-colors hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="section flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {brand.name} · {t.rights}</span>
          <span>{t.note}</span>
        </div>
      </div>
    </footer>
  );
}
