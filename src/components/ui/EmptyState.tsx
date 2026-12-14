import type { LucideIcon } from "lucide-react";
import { PackageOpen } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ icon: Icon = PackageOpen, title, description, action, className }: Props) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-2xl border-2 border-dashed border-line-strong bg-surface px-6 py-16 text-center",
        className,
      )}
    >
      <div className="sticker grid h-20 w-20 place-items-center rounded-xl bg-brand-soft text-brand shadow-clay [--tilt:-6deg]">
        <Icon className="h-9 w-9" strokeWidth={1.8} />
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-ink">{title}</h3>
      {description ? <p className="mt-2 max-w-sm text-[15px] text-ink-muted">{description}</p> : null}
      {action ? <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div> : null}
    </div>
  );
}
