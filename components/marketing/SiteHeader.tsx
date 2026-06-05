"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LangToggle } from "@/components/ui/LangToggle";
import { useDict } from "@/lib/i18n";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const t = useDict({
    en: { product: "Product", pricing: "Pricing", story: "Why Finora", login: "Log in", demo: "Live demo" },
    cs: { product: "Produkt", pricing: "Ceník", story: "Proč Finora", login: "Přihlásit", demo: "Živé demo" },
  });

  const links = [
    { href: "/#product", label: t.product },
    { href: "/#why", label: t.story },
    { href: "/pricing", label: t.pricing },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/70 bg-canvas/80 backdrop-blur-md">
      <div className="section flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Finora home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/65 transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LangToggle />
          <Link href="/app" className="text-sm font-semibold text-ink/70 hover:text-ink">
            {t.login}
          </Link>
          <Link href="/app" className="btn-primary px-4 py-2">
            {t.demo}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-hairline bg-paper md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-hairline bg-canvas md:hidden">
          <div className="section flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink/75 hover:bg-sand"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center justify-between">
              <LangToggle />
              <Link href="/app" onClick={() => setOpen(false)} className="btn-primary px-4 py-2">
                {t.demo}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
