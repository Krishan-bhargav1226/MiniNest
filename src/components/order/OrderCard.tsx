import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ImageWithSkeleton } from "@/components/ui/ImageWithSkeleton";
import { inr } from "@/lib/money";
import { formatDate, orderProgress } from "@/lib/orders";
import type { Order } from "@/types";
import { OrderStatusBadge } from "./OrderStatusBadge";

/** Compact order row linking to the order detail / tracking page. */
export function OrderCard({ order }: { order: Order }) {
  const progress = orderProgress(order);
  const preview = order.items.slice(0, 3);
  const first = order.items[0];

  return (
    <Link
      to={`/orders/${order.id}`}
      className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 shadow-card transition-shadow duration-base hover:shadow-lift sm:p-5"
    >
      <div className="flex shrink-0 -space-x-6">
        {preview.map((line) => (
          <div key={line.key} className="h-16 w-16 overflow-hidden rounded-lg border-2 border-surface bg-page shadow-card sm:h-[72px] sm:w-[72px]">
            <ImageWithSkeleton src={line.image} alt="" />
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <OrderStatusBadge order={order} />
          <span className="text-xs font-bold text-ink-faint">#{order.id}</span>
        </div>
        <p className="mt-1.5 line-clamp-1 font-extrabold text-ink">
          {first?.name}
          {order.items.length > 1 ? (
            <span className="font-bold text-ink-muted"> + {order.items.length - 1} more</span>
          ) : null}
        </p>
        <p className="mt-0.5 text-[13px] text-ink-muted">
          {formatDate(order.createdAt)} · {inr(order.totals.total)}
          {!progress.cancelled && !progress.delivered ? ` · Arrives by ${formatDate(progress.expectedBy)}` : ""}
        </p>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
    </Link>
  );
}
