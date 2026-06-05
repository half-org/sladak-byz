"use client";

import { cn } from "@/lib/utils";

export type SegOption<T extends string> = { value: T; label: string };

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  size = "md",
  tone = "light",
  className,
}: {
  options: SegOption<T>[];
  value: T;
  onChange: (v: T) => void;
  size?: "sm" | "md";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full p-0.5",
        tone === "dark" ? "bg-white/10" : "border border-hairline bg-sand",
        className
      )}
      role="tablist"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-full font-semibold transition-all",
              size === "sm" ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
              active
                ? tone === "dark"
                  ? "bg-lime text-ink shadow-sm"
                  : "bg-paper text-ink shadow-sm"
                : tone === "dark"
                  ? "text-white/60 hover:text-white"
                  : "text-ink/55 hover:text-ink"
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
