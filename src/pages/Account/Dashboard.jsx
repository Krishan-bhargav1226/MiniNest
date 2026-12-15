import { useState } from "react";
import { ArrowRight, Heart, MapPin, Package, ShoppingBag, Sparkles, Ticket, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { OrderCard } from "@/components/order/OrderCard";
import { ProductGrid } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById, products } from "@/data/products";
import { getAddresses } from "@/lib/addresses";
import { inr } from "@/lib/money";
import { getOrders, orderProgress } from "@/lib/orders";

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function Dashboard() {
  const { user } = useAuth();
  const { count: bagCount } = useCart();
  const { count: wishlistCount, recentIds } = useWishlist();
  const { showToast } = useToast();
  const [orders] = useState(getOrders);
  const [addressCount] = useState(() => (user ? getAddresses(user.email).length : 0));

  const active = orders.filter((order) => {
    const progress = orderProgress(order);
    return !progress.cancelled && !progress.delivered;
  });
  const spent = orders.filter((order) => !order.cancelledAt).reduce((sum, order) => sum + order.totals.total, 0);
  const firstName = user?.name.split(" ")[0] ?? "there";

  const recent = recentIds
    .map((id) => getProductById(id))
    .filter((p) => p !== undefined)
    .slice(0, 4);
  const picks = recent.length ? recent : products.filter((p) => p.badge === "Bestseller").slice(0, 4);

  const stats = [
    { label: "Orders", value: orders.length, icon: Package, to: "/orders", tone: "bg-sky-soft text-sky" },
    { label: "Total spent", value: inr(spent), icon: Wallet, to: "/orders", tone: "bg-mint-soft text-mint" },
    { label: "Wishlist", value: wishlistCount, icon: Heart, to: "/wishlist", tone: "bg-brand-soft text-brand" },
    { label: "In your bag", value: bagCount, icon: ShoppingBag, to: "/cart", tone: "bg-sun-soft text-sun" },
  ];

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(orders.length ? "MINI10" : "FIRST20");
      showToast("Coupon copied – apply it in your bag");
    } catch {
      showToast("Couldn't copy the code", "error");
    }
  };

  return (
    <div className="space-y-8">
      <section className="dotted-bg relative overflow-hidden rounded-2xl bg-lilac-soft p-6 sm:p-8">
        <p className="eyebrow">{greeting()}</p>
        <h1 className="mt-1 text-3xl font-semibold text-ink sm:text-4xl">Hey {firstName}, welcome back!</h1>
        <p className="mt-2 max-w-lg text-[15px] text-ink-muted">
          {active.length
            ? `You have ${active.length} order${active.length === 1 ? "" : "s"} on the way. We'll keep you posted.`
            : "Ready for your next little treat? New keychains and stationery just dropped."}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button to="/shop">
            <Sparkles className="h-4 w-4" /> Shop new arrivals
          </Button>
          {active.length ? (
            <Button to={`/orders/${active[0].id}`} variant="outline">
              Track latest order
            </Button>
          ) : null}
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, to, tone }) => (
          <li key={label}>
            <Link
              to={to}
              className="flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition-shadow hover:shadow-lift"
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-display text-xl font-semibold text-ink">{value}</span>
                <span className="block text-[13px] font-bold text-ink-muted">{label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-ink">Recent orders</h2>
          {orders.length ? (
            <Link to="/orders" className="inline-flex items-center gap-1 text-sm font-extrabold text-brand hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
        {orders.length ? (
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border-2 border-dashed border-line-strong bg-surface p-8 text-center">
            <Package className="mx-auto h-8 w-8 text-ink-faint" />
            <p className="mt-3 font-extrabold text-ink">No orders yet</p>
            <p className="mt-1 text-sm text-ink-muted">Your first haul is just a few taps away.</p>
            <Button to="/shop" size="sm" className="mt-4">
              Start shopping
            </Button>
          </div>
        )}
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={copyCoupon}
          className="flex cursor-pointer items-center gap-4 rounded-xl bg-ink p-5 text-left text-white transition-transform hover:-translate-y-0.5"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10 text-sun">
            <Ticket className="h-6 w-6" />
          </span>
          <span>
            <span className="block font-extrabold">
              {orders.length ? "MINI10 – 10% off everything" : "FIRST20 – 20% off your first order"}
            </span>
            <span className="block text-sm text-white/70">Tap to copy and use at checkout</span>
          </span>
        </button>
        <Link
          to="/address"
          className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-lift"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-peach-soft text-peach">
            <MapPin className="h-6 w-6" />
          </span>
          <span>
            <span className="block font-extrabold text-ink">
              {addressCount ? `${addressCount} saved address${addressCount === 1 ? "" : "es"}` : "Add a delivery address"}
            </span>
            <span className="block text-sm text-ink-muted">Checkout in seconds next time</span>
          </span>
        </Link>
      </div>

      <section>
        <SectionHeader
          eyebrow={recent.length ? "Pick up where you left off" : "Loved by the nest"}
          title={recent.length ? "Recently viewed" : "Bestsellers for you"}
          linkTo="/shop"
        />
        <ProductGrid products={picks} />
      </section>
    </div>
  );
}
