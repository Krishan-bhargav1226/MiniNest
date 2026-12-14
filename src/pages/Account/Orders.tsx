import { useMemo, useState } from "react";
import { Package, Search } from "lucide-react";
import { OrderCard } from "@/components/order/OrderCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { getOrders, orderProgress } from "@/lib/orders";
import { cn } from "@/lib/utils";
import type { Order } from "@/types";
import { AccountHeading } from "./components/AccountHeading";

const FILTERS = ["All", "On the way", "Delivered", "Cancelled"] as const;
type Filter = (typeof FILTERS)[number];

const matches = (order: Order, filter: Filter) => {
  if (filter === "All") return true;
  const progress = orderProgress(order);
  if (filter === "Cancelled") return progress.cancelled;
  if (filter === "Delivered") return progress.delivered;
  return !progress.cancelled && !progress.delivered;
};

export default function Orders() {
  const [orders] = useState(getOrders);
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter(
      (order) =>
        matches(order, filter) &&
        (!q || order.id.toLowerCase().includes(q) || order.items.some((line) => line.name.toLowerCase().includes(q))),
    );
  }, [orders, filter, query]);

  if (!orders.length) {
    return (
      <>
        <AccountHeading title="My orders" />
        <EmptyState
          icon={Package}
          title="No orders yet"
          description="When you place an order, you can track it right here."
          action={<Button to="/shop">Start shopping</Button>}
        />
      </>
    );
  }

  return (
    <>
      <AccountHeading title="My orders" description={`${orders.length} order${orders.length === 1 ? "" : "s"} placed`} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter orders" className="no-scrollbar flex gap-2 overflow-x-auto">
          {FILTERS.map((item) => {
            const count = orders.filter((order) => matches(order, item)).length;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-extrabold transition-colors",
                  filter === item ? "bg-ink text-white" : "bg-surface text-ink-muted ring-1 ring-line hover:text-ink",
                )}
              >
                {item}
                <span className={cn("text-xs", filter === item ? "text-white/70" : "text-ink-faint")}>{count}</span>
              </button>
            );
          })}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search orders</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Order ID or product"
            className="field pl-11"
          />
        </label>
      </div>

      {visible.length ? (
        <div className="space-y-3">
          {visible.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border-2 border-dashed border-line-strong bg-surface p-10 text-center text-ink-muted">
          No orders match this filter.
        </p>
      )}
    </>
  );
}
