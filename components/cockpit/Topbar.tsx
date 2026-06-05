"use client";

import { useState } from "react";
import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { LangToggle } from "@/components/ui/LangToggle";
import { useLang } from "@/lib/i18n";
import { activeCompany, companies } from "@/lib/mock";
import { cn } from "@/lib/utils";

export function Topbar({ onOpenNav }: { onOpenNav: () => void }) {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(activeCompany);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-hairline bg-canvas/85 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onOpenNav}
        className="grid h-9 w-9 place-items-center rounded-lg border border-hairline bg-paper lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-4 w-4" />
      </button>

      {/* Company switcher */}
      <div className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2.5 rounded-xl border border-hairline bg-paper py-1.5 pl-1.5 pr-3 transition-colors hover:bg-sand"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest font-display text-xs font-bold text-white">
            {current.mark}
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold leading-tight text-ink">{current.name}</span>
            <span className="block text-[0.7rem] leading-tight text-ink/45">{current.industry[lang]}</span>
          </span>
          <ChevronDown className="h-4 w-4 text-ink/40" />
        </button>

        {open && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
            <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded-2xl border border-hairline bg-paper p-1.5 shadow-pop">
              {companies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setCurrent(c);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors hover:bg-sand",
                    c.id === current.id && "bg-sand"
                  )}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-800 font-display text-xs font-bold text-white">
                    {c.mark}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold leading-tight text-ink">{c.name}</span>
                    <span className="block text-[0.7rem] leading-tight text-ink/45">{c.industry[lang]}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-xl border border-hairline bg-paper px-3 py-2 text-sm text-ink/45 md:flex">
          <Search className="h-4 w-4" />
          <span className="pr-8">{lang === "cs" ? "Hledat…" : "Search…"}</span>
        </div>

        {/* Live sync indicator */}
        <span className="hidden items-center gap-2 rounded-full border border-hairline bg-paper px-3 py-2 text-xs font-medium text-ink/60 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-up" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-up" />
          </span>
          {lang === "cs" ? "Synchronizováno" : "Live"}
        </span>

        <LangToggle />

        <button
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-hairline bg-paper text-ink/60 hover:bg-sand"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-down" />
        </button>

        <Avatar mark="EH" size="sm" />
      </div>
    </header>
  );
}
