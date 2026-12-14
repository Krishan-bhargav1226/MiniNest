import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
};

export function QtyStepper({ value, onChange, min = 1, max = 99, size = "md", label = "Quantity" }: Props) {
  const compact = size === "sm";
  const btn = cn(
    "grid cursor-pointer place-items-center rounded-full transition-colors duration-fast disabled:cursor-not-allowed disabled:opacity-40",
    compact ? "h-8 w-8" : "h-10 w-10",
  );
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex items-center rounded-full border-2 border-line bg-surface", compact ? "p-0.5" : "p-1")}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        className={cn(btn, "text-ink hover:bg-ink/5")}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </button>
      <span
        aria-live="polite"
        className={cn("text-center font-extrabold tabular-nums", compact ? "w-6 text-sm" : "w-9 text-base")}
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        className={cn(btn, "bg-brand text-white hover:bg-brand-dark")}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </button>
    </div>
  );
}
