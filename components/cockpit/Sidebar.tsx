"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useLang } from "@/lib/i18n";
import { inboxStats } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { cockpitNav } from "./nav";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { lang } = useLang();

  return (
    <div className="flex h-full flex-col bg-ink-900 text-white">
      <div className="px-5 pb-4 pt-5">
        <Link href="/" aria-label="Finora home" onClick={onNavigate}>
          <Logo variant="light" />
        </Link>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {cockpitNav.map((item) => {
          const active =
            item.href === "/app"
              ? pathname === "/app"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-white/10 text-white"
                  : "text-white/55 hover:bg-white/5 hover:text-white"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-lime" />
              )}
              <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 2} />
              <span className="flex-1">{item.label[lang]}</span>
              {item.badge === "inbox" && inboxStats.awaitingCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1.5 text-[0.7rem] font-bold text-ink">
                  {inboxStats.awaitingCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <button className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-left transition-colors hover:bg-white/[0.08]">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-lime/15 text-lime">
            <Plus className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-xs">
            <span className="block font-semibold text-white">
              {lang === "cs" ? "Pozvat účetní" : "Invite accountant"}
            </span>
            <span className="text-white/45">
              {lang === "cs" ? "Sdílejte přístup" : "Share access"}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
