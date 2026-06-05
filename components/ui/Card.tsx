import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}) {
  return <Tag className={cn("surface p-5", className)}>{children}</Tag>;
}

export function CardTitle({
  children,
  className,
  right,
}: {
  children: React.ReactNode;
  className?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h3 className={cn("font-display text-sm font-semibold tracking-tight text-ink", className)}>
        {children}
      </h3>
      {right}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest-400", className)}>
      {children}
    </span>
  );
}
