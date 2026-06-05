"use client";

import { useLang } from "@/lib/i18n";
import { money } from "@/lib/format";
import type { CategorySlice } from "@/lib/mock";

export function BreakdownBars({ items }: { items: CategorySlice[] }) {
  const { lang } = useLang();
  const total = items.reduce((s, i) => s + i.value, 0);
  return (
    <ul className="space-y-3">
      {items.map((it) => {
        const w = (it.value / total) * 100;
        return (
          <li key={it.key}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-ink/75">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: it.color }} />
                {it.label[lang]}
              </span>
              <span className="readout text-[0.82rem] text-ink">{money(it.value)}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-ink/6">
              <div className="h-full rounded-full" style={{ width: `${w}%`, background: it.color }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
