import { cn } from "@/lib/utils";

const palette = [
  "bg-forest text-white",
  "bg-ink-700 text-white",
  "bg-lime text-ink",
  "bg-forest-300 text-ink",
  "bg-info/90 text-white",
];

function hashIndex(s: string, mod: number) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % mod;
}

export function Avatar({
  mark,
  size = "md",
  color,
  className,
}: {
  mark: string;
  size?: "xs" | "sm" | "md" | "lg";
  color?: string;
  className?: string;
}) {
  const sizeMap = {
    xs: "h-6 w-6 text-[0.6rem]",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };
  const tone = palette[hashIndex(mark, palette.length)];
  return (
    <span
      className={cn(
        "inline-grid place-items-center rounded-full font-display font-semibold tracking-tight ring-2 ring-paper",
        sizeMap[size],
        !color && tone,
        className
      )}
      style={color ? { background: color, color: "#fff" } : undefined}
    >
      {mark}
    </span>
  );
}
