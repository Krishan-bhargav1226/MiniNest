import { cn } from "@/lib/utils";

const tones = {
  brand: "bg-brand-soft text-brand-dark",
  lilac: "bg-lilac-soft text-lilac",
  sun: "bg-sun-soft text-sun",
  mint: "bg-mint-soft text-mint",
  sky: "bg-sky-soft text-sky",
  peach: "bg-peach-soft text-peach",
  ink: "bg-ink text-white",
  danger: "bg-danger/10 text-danger",
};

export function Badge({ children, tone = "brand", className, icon }) {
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
