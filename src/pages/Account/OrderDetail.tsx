import { useState } from "react";
import {
  ArrowLeft,
  Check,
  CircleHelp,
  Gift,
  MapPin,
  PackageX,
  RotateCcw,
  Wallet,
  XCircle,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { LineThumb, OrderSummary } from "@/components/order/OrderSummary";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS } from "@/constants/store";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { getProductById } from "@/data/products";
import { formatAddress } from "@/lib/addresses";
import { inr } from "@/lib/money";
import { canCancel, cancelOrder, findOrder, formatDate, orderProgress } from "@/lib/orders";
import { cn } from "@/lib/utils";
import type { CartLine } from "@/types";

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(() => findOrder(id));
  const [confirming, setConfirming] = useState(false);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (!order) {
    return (
      <EmptyState
        icon={PackageX}
        title="Order not found"
        description="We couldn't find this order on this device. Check the order ID or view all your orders."
        action={<Button to="/orders">View my orders</Button>}
      />
    );
  }

  const progress = orderProgress(order);
  const cancellable = canCancel(order);

  const buyAgain = (line: CartLine) => {
    const product = getProductById(line.productId);
    if (!product) {
      showToast("This item is no longer available", "error");
      return;
    }
    addToCart(product, line.quantity, line.option);
    showToast(`${product.name} added to bag`);
  };

  const confirmCancel = () => {
    const updated = cancelOrder(order.id);
    if (updated) setOrder(updated);
    setConfirming(false);
    showToast(
      order.paymentStatus === "Paid" ? "Order cancelled. Refund will reach you in 5–7 business days." : "Order cancelled.",
      "info",
    );
  };

  return (
    <div className="space-y-6">
      <Link
        to="/orders"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> All orders
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold text-ink">Order #{order.id}</h1>
            <OrderStatusBadge order={order} />
          </div>
          <p className="mt-1 text-[15px] text-ink-muted">Placed on {formatDate(order.createdAt, true)}</p>
        </div>
        {cancellable && !confirming ? (
          <Button variant="danger" onClick={() => setConfirming(true)}>
            <XCircle className="h-4 w-4" /> Cancel order
          </Button>
        ) : null}
      </div>

      {confirming ? (
        <div role="alertdialog" aria-labelledby="cancel-title" className="rounded-xl border-2 border-danger/30 bg-danger/5 p-5">
          <p id="cancel-title" className="font-extrabold text-ink">
            Cancel this order?
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            {order.paymentStatus === "Paid"
              ? `${inr(order.totals.total)} will be refunded to your original payment method within 5–7 business days.`
              : "Nothing has been charged since you chose cash on delivery."}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="danger" onClick={confirmCancel}>
              Yes, cancel it
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Keep my order
            </Button>
          </div>
        </div>
      ) : null}

      <Card>
        {progress.cancelled ? (
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-danger/10 text-danger">
              <XCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="font-extrabold text-ink">Cancelled on {formatDate(order.cancelledAt ?? order.createdAt, true)}</p>
              <p className="mt-0.5 text-sm text-ink-muted">
                {order.paymentStatus === "Paid"
                  ? "Your refund has been initiated to the original payment method."
                  : "No payment was collected for this order."}
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="eyebrow">{progress.delivered ? "Delivered" : "Arriving by"}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-ink">
                  {formatDate(progress.delivered ? progress.steps[progress.steps.length - 1].at : progress.expectedBy)}
                </p>
              </div>
              <p className="text-sm font-bold text-ink-muted">{DELIVERY_OPTIONS[order.deliveryMethod].label}</p>
            </div>

            <ol className="mt-6 grid gap-0 sm:grid-cols-5" aria-label="Order progress">
              {progress.steps.map((step, index) => {
                const current = index === progress.stepIndex;
                const last = index === progress.steps.length - 1;
                return (
                  <li key={step.id} className="relative flex gap-3 pb-6 sm:flex-col sm:items-center sm:pb-0 sm:text-center">
                    {!last ? (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute left-[15px] top-8 h-[calc(100%-2rem)] w-1 rounded-full sm:left-[calc(50%+20px)] sm:top-[14px] sm:h-1 sm:w-[calc(100%-40px)]",
                          index < progress.stepIndex ? "bg-success" : "bg-line-strong",
                        )}
                      />
                    ) : null}
                    <span
                      aria-current={current ? "step" : undefined}
                      className={cn(
                        "relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-white",
                        step.done ? "bg-success" : "bg-surface ring-2 ring-line-strong",
                        current && !progress.delivered && "ring-4 ring-success/25",
                      )}
                    >
                      {step.done ? <Check className="h-4 w-4" strokeWidth={3} /> : null}
                    </span>
                    <span className="sm:mt-2">
                      <span className={cn("block text-sm font-extrabold", step.done ? "text-ink" : "text-ink-faint")}>{step.label}</span>
                      <span className="block text-xs text-ink-muted">
                        {step.done ? formatDate(step.at, true) : current ? step.detail : `Expected ${formatDate(step.at)}`}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6">
          <Card padded={false}>
            <h2 className="border-b border-line px-5 py-4 text-lg font-semibold text-ink sm:px-6">
              Items ({order.totals.itemCount})
            </h2>
            <ul className="divide-y divide-line">
              {order.items.map((line) => (
                <li key={line.key} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                  <Link to={`/product/${line.productId}`} aria-label={line.name}>
                    <LineThumb line={line} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/product/${line.productId}`} className="line-clamp-2 font-extrabold text-ink hover:text-brand">
                      {line.name}
                    </Link>
                    <p className="mt-0.5 text-[13px] text-ink-muted">
                      {line.option ? `${line.option} · ` : ""}Qty {line.quantity} · {inr(line.price * line.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => buyAgain(line)}
                      className="mt-2 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full bg-brand-soft px-3 text-[13px] font-extrabold text-brand-dark hover:bg-brand-ring/60"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Buy again
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-sky-soft text-sky">
                <MapPin className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-extrabold text-ink">{order.address.name}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{formatAddress(order.address)}</p>
                <p className="mt-1 text-sm font-bold text-ink">+91 {order.address.phone}</p>
              </div>
            </Card>
            <Card className="flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-sun-soft text-sun">
                <Wallet className="h-5 w-5" />
              </span>
              <div>
                <p className="font-extrabold text-ink">{PAYMENT_OPTIONS[order.paymentMethod].label}</p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {progress.cancelled
                    ? order.paymentStatus === "Paid"
                      ? "Refund initiated"
                      : "Not charged"
                    : order.paymentStatus === "Paid"
                      ? "Paid online"
                      : `Pay ${inr(order.totals.total)} on delivery`}
                </p>
              </div>
            </Card>
            {order.giftWrap ? (
              <Card className="flex gap-3 sm:col-span-2">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-peach-soft text-peach">
                  <Gift className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-extrabold text-ink">Gift wrapped</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{order.giftMessage ? `“${order.giftMessage}”` : "No note added"}</p>
                </div>
              </Card>
            ) : null}
          </div>
        </div>

        <div className="space-y-4 lg:sticky lg:top-36 lg:self-start">
          <OrderSummary title="Payment summary" totals={order.totals} couponCode={order.couponCode} />
          <Link
            to="/contact"
            className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4 text-sm shadow-card hover:shadow-lift"
          >
            <CircleHelp className="h-5 w-5 shrink-0 text-brand" />
            <span>
              <span className="block font-extrabold text-ink">Need help with this order?</span>
              <span className="block text-ink-muted">We usually reply within a few hours</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
