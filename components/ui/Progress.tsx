import { cn } from "@/lib/utils";

export function Progress({
  value,
  tone = "forest",
  className,
}: {
  value: number; // 0..100
  tone?: "forest" | "lime" | "down" | "warn";
  className?: string;
}) {
  const fill = {
    forest: "bg-forest",
    lime: "bg-lime",
    down: "bg-down",
    warn: "bg-warn",
  }[tone];
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-ink/8", className)}>
      <div
        className={cn("h-full rounded-full transition-[width] duration-500", fill)}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
