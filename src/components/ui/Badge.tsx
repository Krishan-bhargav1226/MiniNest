import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeTone = "brand" | "lilac" | "sun" | "mint" | "sky" | "peach" | "ink" | "danger";

const tones: Record<BadgeTone, string> = {
  brand: "bg-brand-soft text-brand-dark",
  lilac: "bg-lilac-soft text-lilac",
  sun: "bg-sun-soft text-sun",
  mint: "bg-mint-soft text-mint",
  sky: "bg-sky-soft text-sky",
  peach: "bg-peach-soft text-peach",
  ink: "bg-ink text-white",
  danger: "bg-danger/10 text-danger",
};

type Props = { children: ReactNode; tone?: BadgeTone; className?: string; icon?: ReactNode };

export function Badge({ children, tone = "brand", className, icon }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
