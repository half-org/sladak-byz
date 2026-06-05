"use client";

import { cn } from "@/lib/utils";

/** Styled range input with a lime fill, used by configurator + runway predictor. */
export function Slider({
  value,
  min,
  max,
  step = 1,
  onChange,
  className,
  ariaLabel,
}: {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  className?: string;
  ariaLabel?: string;
}) {
  const fillPct = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-label={ariaLabel}
      onChange={(e) => onChange(Number(e.target.value))}
      className={cn("fin-slider", className)}
      style={
        {
          background: `linear-gradient(to right, #0B5D4E 0%, #0B5D4E ${fillPct}%, #E7E2D6 ${fillPct}%, #E7E2D6 100%)`,
        } as React.CSSProperties
      }
    />
  );
}
