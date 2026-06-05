import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { pct } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Directional change chip. `higherIsBetter` decides the color:
 * a rising burn is bad (red), rising revenue is good (green).
 */
export function DeltaChip({
  value,
  higherIsBetter = true,
  className,
}: {
  value: number;
  higherIsBetter?: boolean;
  className?: string;
}) {
  const positive = value >= 0;
  const good = positive === higherIsBetter;
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "chip tnum",
        good ? "bg-up/10 text-up" : "bg-down/10 text-down",
        className
      )}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} />
      {pct(value)}
    </span>
  );
}
