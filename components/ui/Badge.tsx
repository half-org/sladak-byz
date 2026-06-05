import { cn } from "@/lib/utils";

type Tone = "forest" | "lime" | "neutral" | "up" | "down" | "warn" | "info";

const toneMap: Record<Tone, string> = {
  forest: "bg-forest/10 text-forest",
  lime: "bg-lime/25 text-ink",
  neutral: "bg-ink/6 text-ink/70",
  up: "bg-up/12 text-up",
  down: "bg-down/12 text-down",
  warn: "bg-warn/15 text-warn",
  info: "bg-info/12 text-info",
};

export function Badge({
  children,
  tone = "neutral",
  className,
  dot = false,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span className={cn("chip", toneMap[tone], className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
