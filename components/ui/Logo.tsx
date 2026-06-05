import { cn } from "@/lib/utils";
import { brand } from "@/lib/brand";

/** Finora wordmark: a "cockpit aperture" glyph + tabular wordmark. */
export function Logo({
  className,
  variant = "ink",
  showWord = true,
}: {
  className?: string;
  variant?: "ink" | "light";
  showWord?: boolean;
}) {
  const word = variant === "light" ? "text-white" : "text-ink";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-8 w-8 place-items-center rounded-[10px] bg-forest shadow-[0_4px_14px_-4px_rgba(11,93,78,0.6)]">
        <span className="absolute inset-[6px] rounded-[6px] border-2 border-lime/90" />
        <span className="h-1.5 w-1.5 rounded-full bg-lime" />
      </span>
      {showWord && (
        <span className={cn("font-display text-[1.35rem] font-bold tracking-tight", word)}>
          {brand.name}
        </span>
      )}
    </span>
  );
}
