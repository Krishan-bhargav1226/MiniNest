import { cn } from "@/lib/utils";

export function Card({ className, padded = true, ...props }) {
  return (
    <div
      className={cn("rounded-xl border border-line bg-surface shadow-card", padded && "p-5 sm:p-6", className)}
      {...props}
    />
  );
}

export function CardTitle({ icon, title, description, action }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        {icon ? (
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-brand-soft text-brand">{icon}</span>
        ) : null}
        <div>
          <h2 className="text-lg font-semibold text-ink">{title}</h2>
          {description ? <p className="text-[13px] text-ink-muted">{description}</p> : null}
        </div>
      </div>
      {action}
    </div>
  );
}
