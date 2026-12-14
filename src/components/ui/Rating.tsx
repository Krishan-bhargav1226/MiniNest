import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { value: number; reviews?: number; size?: "sm" | "md"; className?: string };

export function Rating({ value, reviews, size = "sm", className }: Props) {
  const icon = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(icon, i < Math.round(value) ? "fill-sun-soft text-sun" : "text-ink/15")}
            strokeWidth={2}
          />
        ))}
      </div>
      <span className={cn("font-extrabold text-ink", size === "sm" ? "text-xs" : "text-sm")}>
        {value.toFixed(1)}
      </span>
      {reviews !== undefined ? (
        <span className={cn("text-ink-faint", size === "sm" ? "text-xs" : "text-sm")}>({reviews})</span>
      ) : null}
      <span className="sr-only">
        Rated {value} out of 5{reviews !== undefined ? ` from ${reviews} reviews` : ""}
      </span>
    </div>
  );
}
