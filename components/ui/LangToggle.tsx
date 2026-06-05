"use client";

import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang } = useLang();
  const langs: ("en" | "cs")[] = ["en", "cs"];
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-xs font-semibold",
        tone === "dark" ? "bg-white/10" : "border border-hairline bg-sand"
      )}
      role="group"
      aria-label="Language"
    >
      {langs.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors",
            lang === l
              ? tone === "dark"
                ? "bg-lime text-ink"
                : "bg-forest text-white"
              : tone === "dark"
                ? "text-white/60 hover:text-white"
                : "text-ink/50 hover:text-ink"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
