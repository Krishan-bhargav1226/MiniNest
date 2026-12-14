import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Bag", "Address", "Payment"] as const;

/** Bag → Address → Payment progress used on checkout and payment pages. */
export function CheckoutSteps({ current }: { current: (typeof steps)[number] }) {
  const active = steps.indexOf(current);
  return (
    <ol className="mx-auto flex max-w-md items-center" aria-label="Checkout progress">
      {steps.map((step, index) => {
        const done = index < active;
        const isCurrent = index === active;
        return (
          <li key={step} className={cn("flex items-center", index < steps.length - 1 && "flex-1")}>
            <div className="flex flex-col items-center gap-1.5">
              <span
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full text-sm font-extrabold transition-colors",
                  done && "bg-success text-white",
                  isCurrent && "bg-brand text-white shadow-brand",
                  !done && !isCurrent && "bg-surface text-ink-faint ring-2 ring-line-strong",
                )}
              >
                {done ? <Check className="h-4 w-4" strokeWidth={3} /> : index + 1}
              </span>
              <span className={cn("text-xs font-extrabold", isCurrent ? "text-ink" : "text-ink-muted")}>{step}</span>
            </div>
            {index < steps.length - 1 ? (
              <span className={cn("mx-2 mb-5 h-1 flex-1 rounded-full", done ? "bg-success" : "bg-line-strong")} />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
