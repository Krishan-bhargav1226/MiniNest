import { Badge } from "@/components/ui/Badge";
import { orderProgress } from "@/lib/orders";

const tones = {
  placed: "sun",
  packed: "lilac",
  shipped: "sky",
  out: "peach",
  delivered: "mint",
};

export function OrderStatusBadge({ order, className }) {
  const progress = orderProgress(order);
  if (progress.cancelled) {
    return (
      <Badge tone="danger" className={className}>
        Cancelled
      </Badge>
    );
  }
  return (
    <Badge tone={tones[progress.current.id]} className={className}>
      {progress.current.label}
    </Badge>
  );
}
