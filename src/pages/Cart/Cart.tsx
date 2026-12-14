import { useState, type FormEvent } from "react";
import { Heart, LockKeyhole, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { LineThumb, OrderSummary } from "@/components/order/OrderSummary";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { COUPONS, FREE_SHIPPING_THRESHOLD } from "@/constants/store";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useWishlist } from "@/context/WishlistContext";
import { getProductById, products } from "@/data/products";
import { inr } from "@/lib/money";
import { freeShippingGap } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export default function Cart() {
  const { lines, totals, couponCode, updateQuantity, removeLine, applyCoupon, removeCoupon } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [couponError, setCouponError] = useState("");

  if (!lines.length) {
    return (
      <div className="container-app py-10">
        <EmptyState
          icon={ShoppingBag}
          title="Your bag is feeling light"
          description="Fill it with plush keychains, cute clips and dreamy stationery."
          action={
            <>
              <Button to="/shop">Start shopping</Button>
              <Button to="/wishlist" variant="outline">
                <Heart className="h-4 w-4" /> View wishlist
              </Button>
            </>
          }
        />
      </div>
    );
  }

  const gap = freeShippingGap(totals.subtotal);
  const progress = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const inBag = new Set(lines.map((line) => line.productId));
  const addOns = products
    .filter((p) => !inBag.has(p.id) && p.price <= Math.max(149, gap + 50))
    .sort((a, b) => a.price - b.price)
    .slice(0, 4);

  const submitCoupon = (event: FormEvent, value = code) => {
    event.preventDefault();
    const result = applyCoupon(value);
    if (result.ok) {
      setCouponError("");
      setCode("");
      showToast(`${value.toUpperCase()} applied – yay, savings!`);
    } else setCouponError(result.error);
  };

  const moveToWishlist = (key: string, productId: number) => {
    const product = getProductById(productId);
    if (product && !isWishlisted(productId)) toggleWishlist(product);
    removeLine(key);
    showToast("Moved to wishlist", "info");
  };

  const checkout = () => {
    if (isAuthenticated) navigate("/checkout");
    else navigate("/login", { state: { from: "/checkout" } });
  };

  return (
    <div className="pb-28 lg:pb-0">
      <PageHeader
        title="Your bag"
        description={`${totals.itemCount} item${totals.itemCount === 1 ? "" : "s"} ready to make someone smile`}
        crumbs={[{ label: "Bag" }]}
      />

      <div className="container-app grid gap-8 py-8 lg:grid-cols-[1fr_380px]">
        <div className="min-w-0 space-y-5">
          <div className="rounded-xl border border-line bg-surface p-4 shadow-card">
            <p className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <Truck className="h-[18px] w-[18px] text-mint" />
              {gap > 0 ? (
                <span>
                  Add <span className="text-brand">{inr(gap)}</span> more for <span className="text-success">FREE delivery</span>
                </span>
              ) : (
                <span className="text-success">Woohoo! You've unlocked FREE standard delivery</span>
              )}
            </p>
            <div
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-ink/10"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progress to free delivery"
            >
              <div
                className={cn("h-full rounded-full transition-all duration-500", gap > 0 ? "bg-brand" : "bg-success")}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface shadow-card">
            {lines.map((line) => {
              const product = getProductById(line.productId);
              const max = Math.min(10, product?.stock ?? 10);
              return (
                <li key={line.key} className="flex gap-4 p-4 sm:p-5">
                  <Link to={`/product/${line.productId}`} aria-label={line.name}>
                    <LineThumb line={line} />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-bold uppercase tracking-wide text-ink-faint">{line.category}</p>
                        <Link
                          to={`/product/${line.productId}`}
                          className="line-clamp-2 font-extrabold leading-snug text-ink hover:text-brand"
                        >
                          {line.name}
                        </Link>
                        {line.option ? <p className="mt-0.5 text-[13px] font-bold text-ink-muted">{line.option}</p> : null}
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-ink">{inr(line.price * line.quantity)}</p>
                        {line.quantity > 1 ? <p className="text-xs text-ink-faint">{inr(line.price)} each</p> : null}
                      </div>
                    </div>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                      <QtyStepper
                        size="sm"
                        value={line.quantity}
                        max={max}
                        onChange={(qty) => updateQuantity(line.key, qty)}
                        label={`Quantity of ${line.name}`}
                      />
                      <div className="flex items-center">
                        <button
                          type="button"
                          onClick={() => moveToWishlist(line.key, line.productId)}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-extrabold text-ink-muted hover:bg-ink/5 hover:text-ink"
                        >
                          <Heart className="h-4 w-4" /> <span className="hidden sm:inline">Save for later</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            removeLine(line.key);
                            showToast(`${line.name} removed`, "info");
                          }}
                          aria-label={`Remove ${line.name}`}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-extrabold text-danger hover:bg-danger/10"
                        >
                          <Trash2 className="h-4 w-4" /> <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {addOns.length ? (
            <section>
              <h2 className="text-xl font-semibold text-ink">Little add-ons under ₹150</h2>
              <p className="mt-1 text-sm text-ink-muted">Perfect to top up your bag or tuck into a gift.</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                {addOns.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <div className="space-y-5 lg:sticky lg:top-36 lg:self-start">
          <section className="rounded-xl border border-line bg-surface p-5 shadow-card">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <Tag className="h-5 w-5 text-brand" /> Coupons
            </h2>
            {couponCode ? (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border-2 border-dashed border-success/40 bg-success/5 px-4 py-3">
                <div>
                  <p className="font-extrabold text-success">{couponCode} applied</p>
                  <p className="text-[13px] text-ink-muted">You save {inr(totals.discount)}</p>
                </div>
                <button
                  type="button"
                  onClick={removeCoupon}
                  aria-label="Remove coupon"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-ink-muted hover:bg-ink/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <form onSubmit={submitCoupon} className="mt-4 flex gap-2">
                  <label htmlFor="coupon" className="sr-only">
                    Coupon code
                  </label>
                  <input
                    id="coupon"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value.toUpperCase());
                      setCouponError("");
                    }}
                    placeholder="Enter coupon code"
                    className="field min-w-0 flex-1 uppercase placeholder:normal-case"
                    aria-invalid={Boolean(couponError)}
                    aria-describedby={couponError ? "coupon-error" : undefined}
                  />
                  <Button type="submit" variant="dark" disabled={!code.trim()}>
                    Apply
                  </Button>
                </form>
                {couponError ? (
                  <p id="coupon-error" className="mt-1.5 text-[13px] font-semibold text-danger">
                    {couponError}
                  </p>
                ) : null}
                <ul className="mt-4 space-y-2">
                  {COUPONS.map((coupon) => (
                    <li key={coupon.code}>
                      <button
                        type="button"
                        onClick={(e) => submitCoupon(e, coupon.code)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5 text-left transition-colors hover:border-brand-ring hover:bg-brand-soft/50"
                      >
                        <span>
                          <span className="block text-sm font-extrabold tracking-wide text-ink">{coupon.code}</span>
                          <span className="block text-xs text-ink-muted">{coupon.label}</span>
                        </span>
                        <span className="text-[13px] font-extrabold text-brand">Apply</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <OrderSummary totals={totals} couponCode={couponCode}>
            <Button size="lg" block onClick={checkout} className="hidden lg:inline-flex">
              <LockKeyhole className="h-4 w-4" /> Checkout securely
            </Button>
            <Link to="/shop" className="mt-3 block text-center text-sm font-extrabold text-brand hover:underline">
              Continue shopping
            </Link>
          </OrderSummary>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-[88px] z-30 px-3 lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-surface p-2 pl-4 shadow-lift ring-1 ring-line">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-ink-muted">Total</p>
            <p className="text-lg font-extrabold text-ink">{inr(totals.total)}</p>
          </div>
          <Button onClick={checkout}>
            <LockKeyhole className="h-4 w-4" /> Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
