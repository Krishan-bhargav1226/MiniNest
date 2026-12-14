import { useEffect, useState } from "react";
import { CalendarHeart, Check, Copy, Gift, MapPin, PackageSearch, ShoppingBag, Wallet } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { OrderSummary } from "@/components/order/OrderSummary";
import { Button } from "@/components/ui/Button";
import { PAYMENT_OPTIONS, STORAGE_KEYS } from "@/constants/store";
import { useToast } from "@/context/ToastContext";
import { formatAddress } from "@/lib/addresses";
import { findOrder, formatDate, orderProgress } from "@/lib/orders";
import { readJson } from "@/lib/storage";

const confetti = [
  "left-[8%] top-6 bg-brand h-3 w-3 rounded-full",
  "left-[22%] top-16 bg-sun h-2.5 w-5 rounded-full rotate-12",
  "right-[12%] top-8 bg-mint h-3 w-3 rounded-sm rotate-45",
  "right-[26%] top-20 bg-lilac h-2 w-2 rounded-full",
  "left-[14%] bottom-10 bg-sky h-2.5 w-2.5 rounded-sm rotate-12",
  "right-[8%] bottom-14 bg-peach h-3 w-6 rounded-full -rotate-12",
];

export default function OrderSuccess() {
  const location = useLocation();
  const { showToast } = useToast();
  const [order] = useState(() => {
    const id = (location.state as { orderId?: string } | null)?.orderId ?? readJson<string | null>(STORAGE_KEYS.lastOrder, null, "session");
    return findOrder(id ?? undefined);
  });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  if (!order) return <Navigate to="/orders" replace />;

  const { expectedBy } = orderProgress(order);
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      showToast("Order ID copied");
    } catch {
      showToast("Couldn't copy – please note it down", "error");
    }
  };

  return (
    <div className="container-app py-8">
      <section className="dotted-bg relative overflow-hidden rounded-2xl bg-mint-soft px-6 py-12 text-center sm:py-16">
        {confetti.map((cls) => (
          <span key={cls} aria-hidden className={`absolute animate-float ${cls}`} />
        ))}
        <div className="relative mx-auto grid h-20 w-20 animate-fade-in place-items-center rounded-full bg-success text-white shadow-lift">
          <Check className="h-10 w-10" strokeWidth={3} />
        </div>
        <p className="eyebrow relative mt-6">Order confirmed</p>
        <h1 className="relative mx-auto mt-2 max-w-xl text-3xl font-semibold text-ink sm:text-[44px] sm:leading-tight">
          Yay! Your little joys are on their way
        </h1>
        <p className="relative mx-auto mt-3 max-w-lg text-[15px] text-ink-muted">
          We've emailed the details to {order.address.email || "you"}. We'll keep you posted at every step.
        </p>
        <button
          type="button"
          onClick={copyId}
          className="relative mt-5 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-surface px-5 text-sm font-extrabold text-ink shadow-card hover:shadow-lift"
        >
          Order #{order.id} <Copy className="h-4 w-4 text-ink-faint" />
        </button>
        <div className="relative mt-6 flex flex-wrap justify-center gap-3">
          <Button to={`/orders/${order.id}`} size="lg">
            <PackageSearch className="h-5 w-5" /> Track order
          </Button>
          <Button to="/shop" size="lg" variant="outline">
            <ShoppingBag className="h-5 w-5" /> Continue shopping
          </Button>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="grid content-start gap-4 sm:grid-cols-2">
          {[
            {
              icon: CalendarHeart,
              tone: "bg-brand-soft text-brand",
              title: "Expected delivery",
              text: `By ${formatDate(expectedBy)}`,
            },
            {
              icon: Wallet,
              tone: "bg-sun-soft text-sun",
              title: PAYMENT_OPTIONS[order.paymentMethod].label,
              text: order.paymentStatus === "Paid" ? "Payment received" : "Pay on delivery",
            },
            {
              icon: MapPin,
              tone: "bg-sky-soft text-sky",
              title: `Shipping to ${order.address.name}`,
              text: formatAddress(order.address),
              wide: true,
            },
            ...(order.giftWrap
              ? [
                  {
                    icon: Gift,
                    tone: "bg-peach-soft text-peach",
                    title: "Gift wrapped",
                    text: order.giftMessage ? `“${order.giftMessage}”` : "With a cute ribbon on top",
                    wide: true,
                  },
                ]
              : []),
          ].map(({ icon: Icon, tone, title, text, wide }) => (
            <div key={title} className={`flex gap-3 rounded-xl border border-line bg-surface p-5 shadow-card ${wide ? "sm:col-span-2" : ""}`}>
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-extrabold text-ink">{title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <OrderSummary title="What you ordered" lines={order.items} totals={order.totals} couponCode={order.couponCode} />
      </div>
    </div>
  );
}
