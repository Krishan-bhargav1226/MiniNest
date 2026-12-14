import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { inr } from "@/lib/money";
import { cn } from "@/lib/utils";
import type { CartLine, Totals } from "@/types";

type Props = {
  title?: string;
  lines?: CartLine[];
  totals: Totals;
  couponCode?: string;
  children?: ReactNode;
  className?: string;
};

export function LineThumb({ line, size = "md" }: { line: CartLine; size?: "sm" | "md" }) {
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-md bg-page",
        size === "sm" ? "h-14 w-14" : "h-20 w-20 sm:h-24 sm:w-24",
      )}
    >
      <ImageWithSkeleton src={line.image} alt={line.name} />
    </div>
  );
}

export function SummaryRow({
  label,
  value,
  tone,
  strong,
}: {
  label: ReactNode;
  value: ReactNode;
  tone?: "success";
  strong?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3",
        strong ? "text-lg font-extrabold text-ink" : "text-[15px] text-ink-muted",
        tone === "success" && "font-bold text-success",
      )}
    >
      <span>{label}</span>
      <span className={cn(!strong && !tone && "font-bold text-ink")}>{value}</span>
    </div>
  );
}

/** Price breakdown card shared by cart, checkout, payment and order pages. */
export function OrderSummary({ title = "Order summary", lines, totals, couponCode, children, className }: Props) {
  return (
    <aside className={cn("rounded-xl border border-line bg-surface p-5 shadow-card sm:p-6", className)}>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>

      {lines?.length ? (
        <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
          {lines.map((line) => (
            <li key={line.key} className="flex items-center gap-3">
              <LineThumb line={line} size="sm" />
              <div className="min-w-0 flex-1">
                <Link
                  to={`/product/${line.productId}`}
                  className="line-clamp-1 text-sm font-extrabold text-ink hover:text-brand"
                >
                  {line.name}
                </Link>
                <p className="text-[13px] text-ink-faint">
                  {line.option ? `${line.option} · ` : ""}Qty {line.quantity}
                </p>
              </div>
              <span className="text-sm font-extrabold text-ink">{inr(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className={cn("space-y-3", lines?.length ? "mt-5 border-t border-dashed border-line-strong pt-5" : "mt-5")}>
        <SummaryRow label={`Subtotal (${totals.itemCount} item${totals.itemCount === 1 ? "" : "s"})`} value={inr(totals.subtotal)} />
        {totals.discount > 0 ? (
          <SummaryRow
            label={couponCode ? `Coupon ${couponCode}` : "Discount"}
            value={`− ${inr(totals.discount)}`}
            tone="success"
          />
        ) : null}
        <SummaryRow
          label="Delivery"
          value={totals.delivery === 0 ? <span className="font-bold text-success">FREE</span> : inr(totals.delivery)}
        />
        {totals.giftWrap > 0 ? <SummaryRow label="Gift wrap" value={inr(totals.giftWrap)} /> : null}
        <div className="border-t border-line pt-4">
          <SummaryRow label="Total" value={inr(totals.total)} strong />
          <p className="mt-1 text-xs text-ink-faint">Inclusive of all taxes</p>
        </div>
      </div>

      {children ? <div className="mt-5">{children}</div> : null}
    </aside>
  );
}
